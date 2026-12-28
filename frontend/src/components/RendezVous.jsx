import { useState } from "react";
import "./RendezVous.css";

const vide = {
  patient: "", telephone: "", dentiste: "", date: "", heure: "", duree: "30 min",
  motif: "", description: "", statut: "En attente",
  typeVisite: "Première visite", priorite: "Normale",
};

const dentistes = ["Dr. Amine", "Dr. Nadia"];
const durees = ["15 min", "30 min", "45 min", "1 heure", "1h 30 min"];
const motifs = ["Consultation", "Douleur dentaire", "Détartrage", "Extraction", "Contrôle", "Autre"];
const statuts = ["En attente", "Confirmé", "En cours", "Terminé", "Annulé"];

function RendezVous({ patients, rendezVous, setRendezVous }) {
  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("Tous");
  const [afficherForm, setAfficherForm] = useState(false);
  const [nouveauRdv, setNouveauRdv] = useState(vide);
  const [rdvModifie, setRdvModifie] = useState(null);
  const [rdvSelectionne, setRdvSelectionne] = useState(null);

  function ajouterRdv(e) {
    e.preventDefault();
    setRendezVous([...rendezVous, { id: Date.now(), ...nouveauRdv }]);
    setNouveauRdv(vide);
    setAfficherForm(false);
  }

  function modifierRdv(e) {
    e.preventDefault();
    setRendezVous(rendezVous.map((r) => (r.id === rdvModifie.id ? rdvModifie : r)));
    setRdvModifie(null);
  }

  function supprimerRdv(id) {
    setRendezVous(rendezVous.filter((r) => r.id !== id));
  }

  const rdvFiltres = rendezVous.filter((r) => {
    const texte = `${r.patient} ${r.dentiste} ${r.motif}`.toLowerCase();
    return (
      texte.includes(recherche.toLowerCase()) &&
      (filtreStatut === "Tous" || r.statut === filtreStatut)
    );
  });

  const compter = (statut) => rendezVous.filter((r) => r.statut === statut).length;

  function formulaireRdv(data, setData, fonction, bouton) {
    const changer = (champ) => (e) => setData({ ...data, [champ]: e.target.value });
    const options = (liste) => liste.map((x) => <option key={x}>{x}</option>);

    return (
      <form onSubmit={fonction} className="rdv-form">
        <h2>Informations du rendez-vous</h2>

        <label>Patient</label>
        <select
          value={data.patient}
          onChange={(e) => {
            const patient = patients.find((p) => `${p.nom} ${p.prenom}` === e.target.value);
            setData({
              ...data,
              patient: e.target.value,
              telephone: patient ? patient.telephone : "",
            });
          }}
          required
        >
          <option value="">Choisir un patient</option>
          {patients.map((p) => (
            <option key={p.id} value={`${p.nom} ${p.prenom}`}>
              {p.nom} {p.prenom}
            </option>
          ))}
        </select>

        <label>Téléphone</label>
        <input type="tel" value={data.telephone} readOnly placeholder="Téléphone du patient" />

        <label>Dentiste</label>
        <select value={data.dentiste} onChange={changer("dentiste")} required>
          <option value="">Choisir un dentiste</option>
          {options(dentistes)}
        </select>

        <label>Date</label>
        <input type="date" value={data.date} onChange={changer("date")} required />

        <label>Heure d'entrée</label>
        <input type="time" value={data.heure} onChange={changer("heure")} required />

        <label>Durée</label>
        <select value={data.duree} onChange={changer("duree")}>{options(durees)}</select>

        <label>Motif du rendez-vous</label>
        <select value={data.motif} onChange={changer("motif")} required>
          <option value="">Choisir le motif</option>
          {options(motifs)}
        </select>

        <label>Description</label>
        <textarea
          placeholder="Détails du rendez-vous..."
          value={data.description}
          onChange={changer("description")}
        />

        <label>Type de visite</label>
        <select value={data.typeVisite} onChange={changer("typeVisite")}>
          {options(["Première visite", "Suivi"])}
        </select>

        <label>Priorité</label>
        <select value={data.priorite} onChange={changer("priorite")}>
          {options(["Normale", "Urgente"])}
        </select>

        <label>Statut</label>
        <select value={data.statut} onChange={changer("statut")}>{options(statuts)}</select>

        <button type="submit">{bouton}</button>
        <button type="button" onClick={() => { setAfficherForm(false); setRdvModifie(null); }}>
          Annuler
        </button>
      </form>
    );
  }

  const cartes = [
    ["Total", rendezVous.length],
    ["Confirmés", compter("Confirmé")],
    ["En attente", compter("En attente")],
    ["Annulés", compter("Annulé")],
  ];

  const details = [
    ["Patient", "patient"], ["Téléphone", "telephone"], ["Dentiste", "dentiste"],
    ["Date", "date"], ["Heure", "heure"], ["Durée", "duree"], ["Motif", "motif"],
    ["Description", "description"], ["Type", "typeVisite"], ["Priorité", "priorite"],
    ["Statut", "statut"],
  ];

  return (
    <div className="rendez-vous">
      <h1>Gestion des Rendez-vous</h1>

      <div className="rdv-stats">
        {cartes.map(([titre, nombre]) => (
          <div className="rdv-card" key={titre}>
            <h3>{titre}</h3>
            <p>{nombre}</p>
          </div>
        ))}
      </div>

      <button onClick={() => setAfficherForm(true)}>+ Ajouter Rendez-vous</button>

      {afficherForm && formulaireRdv(nouveauRdv, setNouveauRdv, ajouterRdv, "Enregistrer")}

      <div className="rdv-filtres">
        <input
          type="text"
          placeholder="Rechercher patient, dentiste ou motif..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
          <option>Tous</option>
          {statuts.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Patient</th><th>Dentiste</th><th>Date</th>
            <th>Heure</th><th>Motif</th><th>Statut</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rdvFiltres.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.patient}</td>
              <td>{r.dentiste}</td>
              <td>{r.date}</td>
              <td>{r.heure}</td>
              <td>{r.motif}</td>
              <td>{r.statut}</td>
              <td>
                <button onClick={() => setRdvSelectionne(r)}>Consulter</button>
                <button onClick={() => setRdvModifie({ ...r })}>Modifier</button>
                <button onClick={() => supprimerRdv(r.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {rdvFiltres.length === 0 && (
            <tr><td colSpan="8">Aucun rendez-vous trouvé</td></tr>
          )}
        </tbody>
      </table>

      {rdvModifie &&
        formulaireRdv(rdvModifie, setRdvModifie, modifierRdv, "Enregistrer les modifications")}

      {rdvSelectionne && (
        <div className="rdv-details">
          <h2>Détails du rendez-vous</h2>
          {details.map(([label, champ]) => (
            <p key={champ}><strong>{label} :</strong> {rdvSelectionne[champ]}</p>
          ))}
          <button onClick={() => setRdvSelectionne(null)}>Fermer</button>
        </div>
      )}
    </div>
  );
}

export default RendezVous;
