import { useEffect, useState } from "react";
import { PRIX } from "../prix";
import "./pages.css";

const API = "http://127.0.0.1:8000/api";

async function appeler(chemin, method = "GET", body) {
  const reponse = await fetch(API + chemin, {
    method,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await reponse.json();
  if (!reponse.ok) throw new Error(data.message || "Erreur " + reponse.status);
  return data;
}

export default function Dentiste() {
  const [dentistes, setDentistes] = useState([]);
  const [choix, setChoix] = useState("");
  const [rdvs, setRdvs] = useState([]);
  const [erreur, setErreur] = useState("");
  const [enCours, setEnCours] = useState(false);

  async function charger() {
    try {
      const d = await appeler("/dentistes");
      const r = await appeler("/rendez-vous");
      setDentistes(d);
      setRdvs(r);
      setChoix((c) => c || String(d[0]?.id_dentiste ?? ""));
    } catch (e) {
      setErreur(e.message);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  const attente = rdvs
    .filter(
      (r) =>
        String(r.id_dentiste) === choix &&
        r.statut !== "terminé" &&
        r.statut !== "annulé"
    )
    .sort((a, b) =>
      (a.date_rendez_vous + a.heure).localeCompare(b.date_rendez_vous + b.heure)
    );

  async function confirmer(r) {
    setErreur("");
    setEnCours(true);
    try {
      // 1. la consultation (créée seulement si elle n'existe pas)
      const consultations = await appeler("/consultations");
      let c = consultations.find((x) => x.id_rendez_vous === r.id_rendez_vous);
      if (!c) {
        c = await appeler("/consultations", "POST", {
          date_consultation: r.date_rendez_vous.slice(0, 10),
          heure: r.heure.slice(0, 5),
          motif: r.motif,
          id_rendez_vous: r.id_rendez_vous,
        });
      }

      // 2. le paiement, lié à la consultation
      if (!c.id_paiement) {
        const p = await appeler("/paiements", "POST", {
          montant: PRIX[r.motif] ?? 0,
          date_paiement: new Date().toLocaleDateString("en-CA"),
          statut: "Payé",
        });
        await appeler(`/consultations/${c.id_consultation}`, "PUT", {
          id_paiement: p.id_paiement,
        });
      }

      // 3. le rendez-vous est terminé
      await appeler(`/rendez-vous/${r.id_rendez_vous}`, "PUT", { statut: "terminé" });
      await charger();
    } catch (e) {
      setErreur(e.message);
    }
    setEnCours(false);
  }

  return (
    <div className="page">
      <h1>Espace Dentiste</h1>
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <div className="barre">
        <select value={choix} onChange={(e) => setChoix(e.target.value)}>
          {dentistes.map((d) => (
            <option key={d.id_dentiste} value={d.id_dentiste}>
              Dr. {d.nom} {d.prenom}
            </option>
          ))}
        </select>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Ordre</th><th>Patient</th><th>Date</th><th>Heure</th>
              <th>Situation</th><th>Prix</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {attente.map((r, i) => (
              <tr key={r.id_rendez_vous}>
                <td>{i === 0 ? "Suivant" : i + 1}</td>
                <td>{r.patient?.nom} {r.patient?.prenom}</td>
                <td>{r.date_rendez_vous.slice(0, 10)}</td>
                <td>{r.heure.slice(0, 5)}</td>
                <td>{r.motif}</td>
                <td>{PRIX[r.motif] ?? 0} DH</td>
                <td>
                  <button className="btn" disabled={enCours} onClick={() => confirmer(r)}>
                    Confirmer
                  </button>
                </td>
              </tr>
            ))}
            {attente.length === 0 && (
              <tr><td colSpan="7">Aucun patient en attente</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}