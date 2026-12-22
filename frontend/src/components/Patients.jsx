
import { useState } from "react";

function Patients() {

  const [patients, setPatients] = useState([
    { id: 1, nom: "Sara", prenom: "Ahmed", telephone: "0612345678" },
    { id: 2, nom: "Amrani", prenom: "Youssef", telephone: "0623456789" },
    { id: 3, nom: "Benali", prenom: "Salma", telephone: "0634567890" }
  ]);

  const [recherche, setRecherche] = useState("");

  // 🆕 AJOUT: التحكم في إظهار وإخفاء Form
  const [afficherForm, setAfficherForm] = useState(false);

  // 🆕 AJOUT: تخزين معلومات المريض الجديد
  const [nouveauPatient, setNouveauPatient] = useState({
    nom: "",
    prenom: "",
    telephone: ""
  });

  // 🆕 AJOUT: تخزين معلومات المريض المراد تعديله
  const [patientModifie, setPatientModifie] = useState(null);

  // 🆕 AJOUT: تخزين معلومات المريض المراد الاطلاع على تفاصيله
  const [patientSelectionne, setPatientSelectionne] = useState(null);

  // 🆕 AJOUT: Fonction pour ajouter un patient
  function ajouterPatient(e) {
    e.preventDefault();

    const patient = {
      id: Date.now(),
      ...nouveauPatient
    };

    setPatients([...patients, patient]);

    // 🆕 AJOUT: Vider les champs après l'ajout
    setNouveauPatient({
      nom: "",
      prenom: "",
      telephone: ""
    });

    setAfficherForm(false);
  }

  function supprimerPatient(id) {
    setPatients(patients.filter((patient) => patient.id !== id));
  }

  // 🆕 AJOUT: Ouvrir formulaire de modification
  function ouvrirModification(patient) {
    setPatientModifie({ ...patient });
  }

  // 🆕 AJOUT: Fonction pour enregistrer les modifications
  function modifierPatient(e) {
    e.preventDefault();

    setPatients(
      patients.map((patient) =>
        patient.id === patientModifie.id
          ? patientModifie
          : patient
      )
    );

    setPatientModifie(null);
  }

  // 🆕 AJOUT: Recherche par nom, prénom et téléphone
  const patientsFiltres = patients.filter((patient) =>
    `${patient.nom} ${patient.prenom} ${patient.telephone}`
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div className="patients">

      <h1>Gestion des Patients</h1>

      {/* 🆕 AJOUT: Bouton pour afficher le formulaire */}
      <button onClick={() => setAfficherForm(!afficherForm)}>
        {afficherForm ? "Fermer" : "+ Ajouter Patient"}
      </button>

      {/* 🆕 AJOUT: Formulaire d'ajout */}
      {afficherForm && (
        <form onSubmit={ajouterPatient}>

          <input
            type="text"
            placeholder="Nom"
            value={nouveauPatient.nom}
            onChange={(e) =>
              setNouveauPatient({
                ...nouveauPatient,
                nom: e.target.value
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Prénom"
            value={nouveauPatient.prenom}
            onChange={(e) =>
              setNouveauPatient({
                ...nouveauPatient,
                prenom: e.target.value
              })
            }
            required
          />

          <input
            type="tel"
            placeholder="Téléphone"
            value={nouveauPatient.telephone}
            onChange={(e) =>
              setNouveauPatient({
                ...nouveauPatient,
                telephone: e.target.value
              })
            }
            required
          />

          <button type="submit">
            Enregistrer
          </button>

        </form>
      )}

      {/* RECHERCHE */}
      <input
        type="text"
        placeholder="Rechercher un patient..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {/* TABLEAU */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Téléphone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patientsFiltres.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>{patient.nom}</td>
              <td>{patient.prenom}</td>
              <td>{patient.telephone}</td>

              <td>
                {/* 🆕 AJOUT: Bouton pour consulter les détails */}
                <button onClick={() => setPatientSelectionne(patient)}>
                  Consulter
                </button>

                {/* 🆕 AJOUT: Bouton pour modifier un patient */}
                <button onClick={() => ouvrirModification(patient)}>
                  Modifier
                </button>

                <button onClick={() => supprimerPatient(patient.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🆕 AJOUT: Formulaire de modification */}
      {patientModifie && (
        <div className="modal">

          <h2>Modifier Patient</h2>

          <form onSubmit={modifierPatient}>

            <input
              type="text"
              placeholder="Nom"
              value={patientModifie.nom}
              onChange={(e) =>
                setPatientModifie({
                  ...patientModifie,
                  nom: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Prénom"
              value={patientModifie.prenom}
              onChange={(e) =>
                setPatientModifie({
                  ...patientModifie,
                  prenom: e.target.value
                })
              }
              required
            />

            <input
              type="tel"
              placeholder="Téléphone"
              value={patientModifie.telephone}
              onChange={(e) =>
                setPatientModifie({
                  ...patientModifie,
                  telephone: e.target.value
                })
              }
              required
            />

            <button type="submit">
              Enregistrer les modifications
            </button>

            <button
              type="button"
              onClick={() => setPatientModifie(null)}
            >
              Annuler
            </button>

          </form>

        </div>
      )}

      {/* 🆕 AJOUT: Afficher les détails du patient */}
      {patientSelectionne && (
        <div className="modal">

          <h2>Détails du Patient</h2>

          <p><strong>ID :</strong> {patientSelectionne.id}</p>
          <p><strong>Nom :</strong> {patientSelectionne.nom}</p>
          <p><strong>Prénom :</strong> {patientSelectionne.prenom}</p>
          <p><strong>Téléphone :</strong> {patientSelectionne.telephone}</p>

          <button onClick={() => setPatientSelectionne(null)}>
            Fermer
          </button>

        </div>
      )}

    </div>
  );
}

export default Patients;
