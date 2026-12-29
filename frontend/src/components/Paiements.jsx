import { useEffect, useState } from "react";
import "./pages.css";

const API = "http://127.0.0.1:8000/api/paiements";

export default function Paiements({ paiements = [], setPaiements }) {
  const [erreur, setErreur] = useState("");

  async function charger() {
    try {
      const reponse = await fetch(API, { headers: { Accept: "application/json" } });
      if (!reponse.ok) throw new Error("Erreur " + reponse.status);
      const data = await reponse.json();

      setPaiements(
        data.map((p) => {
          const c = p.consultations[0];
          const patient = c?.rendez_vous?.patient;
          return {
            id: p.id_paiement,
            patient: patient ? `${patient.nom} ${patient.prenom}` : "-",
            motif: c?.motif ?? "-",
            montant: p.montant,
            date: p.date_paiement.slice(0, 10),
            statut: p.statut,
          };
        })
      );
    } catch (e) {
      setErreur(e.message);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  async function changerStatut(id, statut) {
    setErreur("");
    const reponse = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ statut }),
    });
    if (reponse.ok) charger();
    else setErreur("Erreur " + reponse.status);
  }

  const total = (statut) =>
    paiements
      .filter((p) => p.statut === statut)
      .reduce((somme, p) => somme + Number(p.montant), 0);

  return (
    <div className="page">
      <h1>Gestion des Paiements</h1>
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <div className="stats">
        <div className="stat-card"><h3>Total payé</h3><h2>{total("Payé")} DH</h2></div>
        <div className="stat-card"><h3>Total non payé</h3><h2>{total("Non payé")} DH</h2></div>
        <div className="stat-card"><h3>Nombre de paiements</h3><h2>{paiements.length}</h2></div>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr><th>Patient</th><th>Motif</th><th>Montant</th><th>Date</th><th>Statut</th></tr>
          </thead>
          <tbody>
            {paiements.map((p) => (
              <tr key={p.id}>
                <td>{p.patient}</td>
                <td>{p.motif}</td>
                <td>{p.montant} DH</td>
                <td>{p.date}</td>
                <td>
                  <select value={p.statut} onChange={(e) => changerStatut(p.id, e.target.value)}>
                    <option>Payé</option>
                    <option>Non payé</option>
                  </select>
                </td>
              </tr>
            ))}
            {paiements.length === 0 && (
              <tr><td colSpan="5">Aucun paiement pour le moment</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}