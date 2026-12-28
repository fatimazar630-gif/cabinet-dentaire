
import { useState } from "react";
import { PRIX } from "../prix";
import "./pages.css";

export default function Dentiste({
  rendezVous,
  setRendezVous,
  paiements,
  setPaiements
}) {
  const [dentiste, setDentiste] = useState("Dr. Amine");

  // Patients en attente, triés par date et heure
  const attente = rendezVous
    .filter(
      (r) =>
        r.dentiste === dentiste &&
        r.statut !== "Terminé" &&
        r.statut !== "Annulé"
    )
    .sort((a, b) =>
      (a.date + a.heure).localeCompare(b.date + b.heure)
    );

  // MODIFICATION : Confirmer le rendez-vous et créer le paiement
  const confirmer = (rdv) => {

    // Vérifier si le paiement existe déjà
    if (paiements.some((p) => p.rdvId === rdv.id)) {
      setRendezVous(
        rendezVous.map((r) =>
          r.id === rdv.id ? { ...r, statut: "Terminé" } : r
        )
      );
      return;
    }

    setRendezVous(
      rendezVous.map((r) =>
        r.id === rdv.id ? { ...r, statut: "Terminé" } : r
      )
    );

    setPaiements([
      ...paiements,
      {
        id: Date.now(),
        rdvId: rdv.id,
        patient: rdv.patient,
        motif: rdv.motif,
        montant: PRIX[rdv.motif] ?? 0,
        date: new Date().toLocaleDateString("en-CA"),
        statut: "Payé",
      },
    ]);
  };

  return (
    <div className="page">
      <h1>Espace Dentiste</h1>

      <div className="barre">
        <select
          value={dentiste}
          onChange={(e) => setDentiste(e.target.value)}
        >
          <option>Dr. Amine</option>
          <option>Dr. Nadia</option>
        </select>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Ordre</th>
              <th>Patient</th>
              <th>Date</th>
              <th>Heure</th>
              <th>Situation</th>
              <th>Priorité</th>
              <th>Prix</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {attente.map((r, i) => (
              <tr key={r.id}>
                <td>{i === 0 ? "Suivant" : i + 1}</td>
                <td>{r.patient}</td>
                <td>{r.date}</td>
                <td>{r.heure}</td>
                <td>
                  {r.motif}
                  <br />
                  <small>{r.description}</small>
                </td>
                <td>{r.priorite}</td>
                <td>{PRIX[r.motif] ?? 0} DH</td>
                <td>
                  <button
                    className="btn"
                    onClick={() => confirmer(r)}
                  >
                    Confirmer
                  </button>
                </td>
              </tr>
            ))}

            {attente.length === 0 && (
              <tr>
                <td colSpan="8">Aucun patient en attente</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
