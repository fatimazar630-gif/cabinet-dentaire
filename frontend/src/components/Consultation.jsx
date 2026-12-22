
import { useState } from "react";
import "./Consultation.css";

function Consultation() {

  const [consultations, setConsultations] = useState([
    {
      id: 1,
      patient: "Sara Ahmed",
      dentiste: "Dr. Amine",
      date: "2026-12-21",
      situation: "Carie dentaire",
      diagnostic: "Carie profonde au niveau de la molaire.",
      observation: "Le patient ressent une douleur.",
      compteRendu: "Un traitement est nécessaire.",
      photo: ""
    },
    {
      id: 2,
      patient: "Youssef Amrani",
      dentiste: "Dr. Salma",
      date: "2026-12-20",
      situation: "Inflammation gingivale",
      diagnostic: "Inflammation des gencives.",
      observation: "Gencives sensibles.",
      compteRendu: "Un contrôle est recommandé.",
      photo: ""
    }
  ]);

  const [recherche, setRecherche] = useState("");

  // 🆕 AJOUT: التحكم في إظهار وإخفاء Form
  const [afficherForm, setAfficherForm] = useState(false);

  // 🆕 AJOUT: تخزين معلومات Consultation الجديدة
  const [nouvelleConsultation, setNouvelleConsultation] = useState({
    patient: "",
    dentiste: "",
    date: "",
    situation: "",
    diagnostic: "",
    observation: "",
    compteRendu: "",
    photo: ""
  });

  // 🆕 AJOUT: تخزين Consultation المراد تعديلها
  const [consultationModifiee, setConsultationModifiee] = useState(null);

  // 🆕 AJOUT: تخزين Consultation المراد الاطلاع على تفاصيلها
  const [consultationSelectionnee, setConsultationSelectionnee] = useState(null);

  // 🆕 AJOUT: Fonction pour ajouter une consultation
  function ajouterConsultation(e) {
    e.preventDefault();

    const consultation = {
      id: Date.now(),
      ...nouvelleConsultation
    };

    setConsultations([...consultations, consultation]);

    // 🆕 AJOUT: Vider les champs après l'ajout
    setNouvelleConsultation({
      patient: "",
      dentiste: "",
      date: "",
      situation: "",
      diagnostic: "",
      observation: "",
      compteRendu: "",
      photo: ""
    });

    setAfficherForm(false);
  }

  // 🆕 AJOUT: Fonction pour supprimer une consultation
  function supprimerConsultation(id) {
    setConsultations(
      consultations.filter((consultation) => consultation.id !== id)
    );
  }

  // 🆕 AJOUT: Ouvrir formulaire de modification
  function ouvrirModification(consultation) {
    setConsultationModifiee({ ...consultation });
  }

  // 🆕 AJOUT: Enregistrer les modifications
  function modifierConsultation(e) {
    e.preventDefault();

    setConsultations(
      consultations.map((consultation) =>
        consultation.id === consultationModifiee.id
          ? consultationModifiee
          : consultation
      )
    );

    setConsultationModifiee(null);
  }

  // 🆕 AJOUT: Recherche par patient, diagnostic et situation
  const consultationsFiltrees = consultations.filter((consultation) =>
    `${consultation.patient} ${consultation.diagnostic} ${consultation.situation}`
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  // 🆕 AJOUT: Fonction pour choisir une photo
  function choisirPhoto(e, mode) {
    const fichier = e.target.files[0];

    if (fichier) {
      if (!fichier.type.startsWith("image/")) {
        alert("Veuillez choisir une image.");
        return;
      }

      const lecteur = new FileReader();

      lecteur.onloadend = () => {
        if (mode === "ajout") {
          setNouvelleConsultation({
            ...nouvelleConsultation,
            photo: lecteur.result
          });
        } else {
          setConsultationModifiee({
            ...consultationModifiee,
            photo: lecteur.result
          });
        }
      };

      lecteur.readAsDataURL(fichier);
    }
  }

  return (
    <div className="consultations">

      <h1>Gestion des Consultations</h1>

      {/* 🆕 AJOUT: Bouton pour afficher le formulaire */}
      <button onClick={() => setAfficherForm(!afficherForm)}>
        {afficherForm ? "Fermer" : "+ Ajouter Consultation"}
      </button>

      {/* 🆕 AJOUT: Formulaire d'ajout */}
      {afficherForm && (
        <form className="consultation-form" onSubmit={ajouterConsultation}>

          <h2>Nouvelle Consultation</h2>

          <select
            value={nouvelleConsultation.patient}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                patient: e.target.value
              })
            }
            required
          >
            <option value="">Choisir un patient</option>
            <option value="Sara Ahmed">Sara Ahmed</option>
            <option value="Youssef Amrani">Youssef Amrani</option>
            <option value="Salma Benali">Salma Benali</option>
          </select>

          <input
            type="text"
            placeholder="Nom du dentiste"
            value={nouvelleConsultation.dentiste}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                dentiste: e.target.value
              })
            }
            required
          />

          <label>Date de consultation</label>
          <input
            type="date"
            value={nouvelleConsultation.date}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                date: e.target.value
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Situation (Ex: Carie dentaire)"
            value={nouvelleConsultation.situation}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                situation: e.target.value
              })
            }
            required
          />

          <textarea
            placeholder="Diagnostic"
            value={nouvelleConsultation.diagnostic}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                diagnostic: e.target.value
              })
            }
            required
          />

          <textarea
            placeholder="Observation"
            value={nouvelleConsultation.observation}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                observation: e.target.value
              })
            }
          />

          <textarea
            placeholder="Compte rendu"
            value={nouvelleConsultation.compteRendu}
            onChange={(e) =>
              setNouvelleConsultation({
                ...nouvelleConsultation,
                compteRendu: e.target.value
              })
            }
          />

          {/* 🆕 AJOUT: Upload photo */}
          <label>Photo de la situation</label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => choisirPhoto(e, "ajout")}
          />

          {nouvelleConsultation.photo && (
            <img
              src={nouvelleConsultation.photo}
              alt="Situation dentaire"
              className="consultation-photo"
            />
          )}

          <button type="submit">Enregistrer</button>

        </form>
      )}

      {/* RECHERCHE */}
      <input
        type="text"
        placeholder="Rechercher une consultation..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {/* TABLEAU */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Dentiste</th>
            <th>Date</th>
            <th>Situation</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {consultationsFiltrees.map((consultation) => (
            <tr key={consultation.id}>
              <td>{consultation.id}</td>
              <td>{consultation.patient}</td>
              <td>{consultation.dentiste}</td>
              <td>{consultation.date}</td>
              <td>{consultation.situation}</td>

              <td>
                {/* 🆕 AJOUT: Bouton Consulter */}
                <button
                  onClick={() => setConsultationSelectionnee(consultation)}
                >
                  Consulter
                </button>

                {/* 🆕 AJOUT: Bouton Modifier */}
                <button
                  onClick={() => ouvrirModification(consultation)}
                >
                  Modifier
                </button>

                {/* 🆕 AJOUT: Bouton Supprimer */}
                <button
                  onClick={() => supprimerConsultation(consultation.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}

          {consultationsFiltrees.length === 0 && (
            <tr>
              <td colSpan="6">Aucune consultation trouvée.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🆕 AJOUT: Formulaire de modification */}
      {consultationModifiee && (
        <div className="consultation-modal">

          <h2>Modifier Consultation</h2>

          <form onSubmit={modifierConsultation}>

            <input
              type="text"
              placeholder="Patient"
              value={consultationModifiee.patient}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  patient: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Dentiste"
              value={consultationModifiee.dentiste}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  dentiste: e.target.value
                })
              }
              required
            />

            <input
              type="date"
              value={consultationModifiee.date}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  date: e.target.value
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Situation"
              value={consultationModifiee.situation}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  situation: e.target.value
                })
              }
              required
            />

            <textarea
              placeholder="Diagnostic"
              value={consultationModifiee.diagnostic}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  diagnostic: e.target.value
                })
              }
              required
            />

            <textarea
              placeholder="Observation"
              value={consultationModifiee.observation}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  observation: e.target.value
                })
              }
            />

            <textarea
              placeholder="Compte rendu"
              value={consultationModifiee.compteRendu}
              onChange={(e) =>
                setConsultationModifiee({
                  ...consultationModifiee,
                  compteRendu: e.target.value
                })
              }
            />

            <label>Modifier la photo</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => choisirPhoto(e, "modification")}
            />

            {consultationModifiee.photo && (
              <img
                src={consultationModifiee.photo}
                alt="Situation dentaire"
                className="consultation-photo"
              />
            )}

            <button type="submit">Enregistrer les modifications</button>

            <button
              type="button"
              onClick={() => setConsultationModifiee(null)}
            >
              Annuler
            </button>

          </form>
        </div>
      )}

      {/* 🆕 AJOUT: Afficher les détails de consultation */}
      {consultationSelectionnee && (
        <div className="consultation-modal">

          <h2>Détails de Consultation</h2>

          <p><strong>Patient :</strong> {consultationSelectionnee.patient}</p>
          <p><strong>Dentiste :</strong> {consultationSelectionnee.dentiste}</p>
          <p><strong>Date :</strong> {consultationSelectionnee.date}</p>
          <p><strong>Situation :</strong> {consultationSelectionnee.situation}</p>
          <p><strong>Diagnostic :</strong> {consultationSelectionnee.diagnostic}</p>
          <p><strong>Observation :</strong> {consultationSelectionnee.observation}</p>
          <p><strong>Compte rendu :</strong> {consultationSelectionnee.compteRendu}</p>

          {consultationSelectionnee.photo && (
            <img
              src={consultationSelectionnee.photo}
              alt="Situation dentaire"
              className="consultation-photo"
            />
          )}

          <button onClick={() => setConsultationSelectionnee(null)}>
            Fermer
          </button>

        </div>
      )}

    </div>
  );
}

export default Consultation;
