
import "./pages.css";

// MODIFICATION : Paiements liés aux rendez-vous du dentiste
export default function Paiements({ paiements = [], setPaiements }) {

  // AJOUT : Modifier le statut du paiement
  const changerStatut = (id, statut) => {
    setPaiements(
      paiements.map((p) =>
        p.id === id ? { ...p, statut } : p
      )
    );
  };

  // AJOUT : Calculer le total payé
  const totalPaye = paiements
    .filter((p) => p.statut === "Payé")
    .reduce((somme, p) => somme + Number(p.montant), 0);

  // AJOUT : Calculer le total non payé
  const totalNonPaye = paiements
    .filter((p) => p.statut === "Non payé")
    .reduce((somme, p) => somme + Number(p.montant), 0);

  return (
    <div className="page">

      <h1>Gestion des Paiements</h1>

      {/* AJOUT : Résumé financier */}
      <div className="stats">
        <div className="stat-card">
          <h3>Total payé</h3>
          <h2>{totalPaye} DH</h2>
        </div>

        <div className="stat-card">
          <h3>Total non payé</h3>
          <h2>{totalNonPaye} DH</h2>
        </div>

        <div className="stat-card">
          <h3>Nombre de paiements</h3>
          <h2>{paiements.length}</h2>
        </div>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Motif</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Statut</th>
            </tr>
          </thead>

          <tbody>
            {paiements.map((p) => (
              <tr key={p.id}>
                <td>{p.patient}</td>
                <td>{p.motif}</td>
                <td>{p.montant} DH</td>
                <td>{p.date}</td>

                <td>
                  <select
                    value={p.statut}
                    onChange={(e) =>
                      changerStatut(p.id, e.target.value)
                    }
                  >
                    <option value="Payé">Payé</option>
                    <option value="Non payé">Non payé</option>
                  </select>
                </td>
              </tr>
            ))}

            {paiements.length === 0 && (
              <tr>
                <td colSpan="5">
                  Aucun paiement pour le moment
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
