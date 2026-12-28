
import { useState } from "react";

function Patients({ patients, setPatients }) {
 

  const [recherche, setRecherche] = useState("");

  const [afficherForm, setAfficherForm] = useState(false);


  const [nouveauPatient, setNouveauPatient] = useState({
    nom: "",
    prenom: "",
    telephone: ""
  });

  const [patientModifie, setPatientModifie] = useState(null);

  const [patientSelectionne, setPatientSelectionne] = useState(null);

  function ajouterPatient(e) {
    e.preventDefault();

    const patient = {
      id: Date.now(),
      ...nouveauPatient
    };

    setPatients([...patients, patient]);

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

  function ouvrirModification(patient) {
    setPatientModifie({ ...patient });
  }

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

      {}
      <button onClick={() => setAfficherForm(!afficherForm)}>
        {afficherForm ? "Fermer" : "+ Ajouter Patient"}
      </button>

      {}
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

      {}
      <input
        type="text"
        placeholder="Rechercher un patient..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {}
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
                {}
                <button onClick={() => setPatientSelectionne(patient)}>
                  Consulter
                </button>

                {}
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

      {}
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

      {}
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
