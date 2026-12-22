
import { useState } from "react";
import "./RendezVous.css";

function RendezVous() {

  // DONNEES DES PATIENTS
  const [patients] = useState([
    { id: 1, nom: "Sara Ahmed", telephone: "0612345678" },
    { id: 2, nom: "Youssef Amrani", telephone: "0623456789" },
    { id: 3, nom: "Salma Benali", telephone: "0634567890" }
  ]);

  // DONNEES DES DENTISTES
  const [dentistes] = useState([
    { id: 1, nom: "Dr. Amine" },
    { id: 2, nom: "Dr. Nadia" }
  ]);

  // LISTE DES RENDEZ-VOUS
  const [rendezVous, setRendezVous] = useState([
    {
      id: 1,
      patient: "Sara Ahmed",
      telephone: "0612345678",
      dentiste: "Dr. Amine",
      date: "2026-12-25",
      heure: "10:30",
      duree: "30 min",
      motif: "Douleur dentaire",
      description: "Douleur au niveau de la molaire",
      statut: "Confirmé",
      typeVisite: "Première visite",
      priorite: "Urgente"
    },
    {
      id: 2,
      patient: "Youssef Amrani",
      telephone: "0623456789",
      dentiste: "Dr. Nadia",
      date: "2026-12-26",
      heure: "11:00",
      duree: "45 min",
      motif: "Détartrage",
      description: "Nettoyage des dents",
      statut: "En attente",
      typeVisite: "Suivi",
      priorite: "Normale"
    }
  ]);

  const [recherche, setRecherche] = useState("");

  // AJOUT: Afficher le formulaire
  const [afficherForm, setAfficherForm] = useState(false);

  // AJOUT: Patient à modifier
  const [rdvModifie, setRdvModifie] = useState(null);

  // AJOUT: Consulter les détails
  const [rdvSelectionne, setRdvSelectionne] = useState(null);

  // AJOUT: Filtre par statut
  const [filtreStatut, setFiltreStatut] = useState("Tous");

  // AJOUT: Formulaire nouveau rendez-vous
  const [nouveauRdv, setNouveauRdv] = useState({
    patient: "",
    telephone: "",
    dentiste: "",
    date: "",
    heure: "",
    duree: "30 min",
    motif: "",
    description: "",
    statut: "En attente",
    typeVisite: "Première visite",
    priorite: "Normale"
  });

  // AJOUTER RENDEZ-VOUS
  function ajouterRdv(e) {
    e.preventDefault();

    const rdv = {
      id: Date.now(),
      ...nouveauRdv
    };

    setRendezVous([...rendezVous, rdv]);

    setNouveauRdv({
      patient: "",
      telephone: "",
      dentiste: "",
      date: "",
      heure: "",
      duree: "30 min",
      motif: "",
      description: "",
      statut: "En attente",
      typeVisite: "Première visite",
      priorite: "Normale"
    });

    setAfficherForm(false);
  }

  // SUPPRIMER RENDEZ-VOUS
  function supprimerRdv(id) {
    setRendezVous(
      rendezVous.filter((rdv) => rdv.id !== id)
    );
  }

  // OUVRIR MODIFICATION
  function ouvrirModification(rdv) {
    setRdvModifie({ ...rdv });
  }

  // ENREGISTRER MODIFICATION
  function modifierRdv(e) {
    e.preventDefault();

    setRendezVous(
      rendezVous.map((rdv) =>
        rdv.id === rdvModifie.id ? rdvModifie : rdv
      )
    );

    setRdvModifie(null);
  }

  // RECHERCHE ET FILTRE
  const rdvFiltres = rendezVous.filter((rdv) => {

    const rechercheOK =
      rdv.patient.toLowerCase().includes(recherche.toLowerCase()) ||
      rdv.dentiste.toLowerCase().includes(recherche.toLowerCase()) ||
      rdv.motif.toLowerCase().includes(recherche.toLowerCase());

    const statutOK =
      filtreStatut === "Tous" || rdv.statut === filtreStatut;

    return rechercheOK && statutOK;
  });

  // COMPTEURS
  const total = rendezVous.length;

  const confirmes = rendezVous.filter(
    (rdv) => rdv.statut === "Confirmé"
  ).length;

  const attente = rendezVous.filter(
    (rdv) => rdv.statut === "En attente"
  ).length;

  const annules = rendezVous.filter(
    (rdv) => rdv.statut === "Annulé"
  ).length;

  // CHOISIR UN PATIENT
  function choisirPatient(nom, formulaire) {
    const patient = patients.find((p) => p.nom === nom);

    formulaire({
      ...formulaire === setNouveauRdv ? nouveauRdv : rdvModifie,
      patient: nom,
      telephone: patient ? patient.telephone : ""
    });
  }

  // FORMULAIRE COMMUN AJOUT / MODIFICATION
  function formulaireRdv(data, setData, fonction, bouton) {
    return (
      <form onSubmit={fonction} className="rdv-form">

        <h2>Informations du rendez-vous</h2>

        <label>Patient</label>
        <select
          value={data.patient}
          onChange={(e) => {
            const patient = patients.find(
              (p) => p.nom === e.target.value
            );

            setData({
              ...data,
              patient: e.target.value,
              telephone: patient ? patient.telephone : ""
            });
          }}
          required
        >
          <option value="">Choisir un patient</option>
          {patients.map((patient) => (
            <option key={patient.id} value={patient.nom}>
              {patient.nom}
            </option>
          ))}
        </select>

        <label>Téléphone</label>
        <input
          type="tel"
          value={data.telephone}
          readOnly
          placeholder="Téléphone du patient"
        />

        <label>Dentiste</label>
        <select
          value={data.dentiste}
          onChange={(e) =>
            setData({ ...data, dentiste: e.target.value })
          }
          required
        >
          <option value="">Choisir un dentiste</option>
          {dentistes.map((dentiste) => (
            <option key={dentiste.id} value={dentiste.nom}>
              {dentiste.nom}
            </option>
          ))}
        </select>

        <label>Date</label>
        <input
          type="date"
          value={data.date}
          onChange={(e) =>
            setData({ ...data, date: e.target.value })
          }
          required
        />

        <label>Heure d'entrée</label>
        <input
          type="time"
          value={data.heure}
          onChange={(e) =>
            setData({ ...data, heure: e.target.value })
          }
          required
        />

        <label>Durée</label>
        <select
          value={data.duree}
          onChange={(e) =>
            setData({ ...data, duree: e.target.value })
          }
        >
          <option>15 min</option>
          <option>30 min</option>
          <option>45 min</option>
          <option>1 heure</option>
          <option>1h 30 min</option>
        </select>

        <label>Motif du rendez-vous</label>
        <select
          value={data.motif}
          onChange={(e) =>
            setData({ ...data, motif: e.target.value })
          }
          required
        >
          <option value="">Choisir le motif</option>
          <option>Consultation</option>
          <option>Douleur dentaire</option>
          <option>Détartrage</option>
          <option>Extraction</option>
          <option>Contrôle</option>
          <option>Autre</option>
        </select>

        <label>Description</label>
        <textarea
          placeholder="Détails du rendez-vous..."
          value={data.description}
          onChange={(e) =>
            setData({ ...data, description: e.target.value })
          }
        />

        <label>Type de visite</label>
        <select
          value={data.typeVisite}
          onChange={(e) =>
            setData({ ...data, typeVisite: e.target.value })
          }
        >
          <option>Première visite</option>
          <option>Suivi</option>
        </select>

        <label>Priorité</label>
        <select
          value={data.priorite}
          onChange={(e) =>
            setData({ ...data, priorite: e.target.value })
          }
        >
          <option>Normale</option>
          <option>Urgente</option>
        </select>

        <label>Statut</label>
        <select
          value={data.statut}
          onChange={(e) =>
            setData({ ...data, statut: e.target.value })
          }
        >
          <option>En attente</option>
          <option>Confirmé</option>
          <option>En cours</option>
          <option>Terminé</option>
          <option>Annulé</option>
        </select>

        <button type="submit">{bouton}</button>

        <button
          type="button"
          onClick={() => {
            setAfficherForm(false);
            setRdvModifie(null);
          }}
        >
          Annuler
        </button>

      </form>
    );
  }

  return (
    <div className="rendez-vous">

      <h1>Gestion des Rendez-vous</h1>

      {/* STATISTIQUES */}
      <div className="rdv-stats">

        <div className="rdv-card">
          <h3>Total</h3>
          <p>{total}</p>
        </div>

        <div className="rdv-card">
          <h3>Confirmés</h3>
          <p>{confirmes}</p>
        </div>

        <div className="rdv-card">
          <h3>En attente</h3>
          <p>{attente}</p>
        </div>

        <div className="rdv-card">
          <h3>Annulés</h3>
          <p>{annules}</p>
        </div>

      </div>

      {/* AJOUT */}
      <button onClick={() => setAfficherForm(true)}>
        + Ajouter Rendez-vous
      </button>

      {afficherForm &&
        formulaireRdv(
          nouveauRdv,
          setNouveauRdv,
          ajouterRdv,
          "Enregistrer"
        )
      }

      {/* RECHERCHE */}
      <div className="rdv-filtres">

        <input
          type="text"
          placeholder="Rechercher patient, dentiste ou motif..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <select
          value={filtreStatut}
          onChange={(e) => setFiltreStatut(e.target.value)}
        >
          <option>Tous</option>
          <option>En attente</option>
          <option>Confirmé</option>
          <option>En cours</option>
          <option>Terminé</option>
          <option>Annulé</option>
        </select>

      </div>

      {/* TABLEAU */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Dentiste</th>
            <th>Date</th>
            <th>Heure</th>
            <th>Motif</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {rdvFiltres.map((rdv) => (
            <tr key={rdv.id}>

              <td>{rdv.id}</td>
              <td>{rdv.patient}</td>
              <td>{rdv.dentiste}</td>
              <td>{rdv.date}</td>
              <td>{rdv.heure}</td>
              <td>{rdv.motif}</td>
              <td>{rdv.statut}</td>

              <td>
                <button
                  onClick={() => setRdvSelectionne(rdv)}
                >
                  Consulter
                </button>

                <button
                  onClick={() => ouvrirModification(rdv)}
                >
                  Modifier
                </button>

                <button
                  onClick={() => supprimerRdv(rdv.id)}
                >
                  Supprimer
                </button>
              </td>

            </tr>
          ))}

          {rdvFiltres.length === 0 && (
            <tr>
              <td colSpan="8">Aucun rendez-vous trouvé</td>
            </tr>
          )}

        </tbody>
      </table>

      {/* MODIFICATION */}
      {rdvModifie &&
        formulaireRdv(
          rdvModifie,
          setRdvModifie,
          modifierRdv,
          "Enregistrer les modifications"
        )
      }

      {/* CONSULTER */}
      {rdvSelectionne && (
        <div className="rdv-details">

          <h2>Détails du rendez-vous</h2>

          <p><strong>Patient :</strong> {rdvSelectionne.patient}</p>
          <p><strong>Téléphone :</strong> {rdvSelectionne.telephone}</p>
          <p><strong>Dentiste :</strong> {rdvSelectionne.dentiste}</p>
          <p><strong>Date :</strong> {rdvSelectionne.date}</p>
          <p><strong>Heure :</strong> {rdvSelectionne.heure}</p>
          <p><strong>Durée :</strong> {rdvSelectionne.duree}</p>
          <p><strong>Motif :</strong> {rdvSelectionne.motif}</p>
          <p><strong>Description :</strong> {rdvSelectionne.description}</p>
          <p><strong>Type :</strong> {rdvSelectionne.typeVisite}</p>
          <p><strong>Priorité :</strong> {rdvSelectionne.priorite}</p>
          <p><strong>Statut :</strong> {rdvSelectionne.statut}</p>

          <button onClick={() => setRdvSelectionne(null)}>
            Fermer
          </button>

        </div>
      )}

    </div>
  );
}

export default RendezVous;
