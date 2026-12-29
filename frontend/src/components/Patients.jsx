import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api/patients";

const vide = {
  nom: "", prenom: "", date_naissance: "", sexe: "Homme", CIN: "",
  telephone: "", email: "", adresse: "", antecedents: ""
};

const champs = [
  ["nom", "Nom", "text"],
  ["prenom", "Prénom", "text"],
  ["date_naissance", "Date de naissance", "date"],
  ["CIN", "CIN", "text"],
  ["telephone", "Téléphone", "tel"],
  ["email", "Email", "email"],
  ["adresse", "Adresse", "text"],
  ["antecedents", "Antécédents", "text"]
];

// envoie une demande à Laravel
async function appeler(url, method = "GET", body) {
  const reponse = await fetch(url, {
    method,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await reponse.json();
  if (!reponse.ok) throw new Error(data.message || "Erreur " + reponse.status);
  return data;
}

function Patients({ patients, setPatients }) {
  const [recherche, setRecherche] = useState("");
  const [form, setForm] = useState(null); // formulaire ajouter / modifier
  const [selection, setSelection] = useState(null);
  const [erreur, setErreur] = useState("");

  async function charger() {
    try {
      const data = await appeler(API);
      const liste = data.data ?? data;
      setPatients(liste.map((p) => ({ ...p, id: p.id_patient })));
    } catch (e) {
      setErreur(e.message);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  async function enregistrer(e) {
    e.preventDefault();
    setErreur("");
    const { id, id_patient, ...donnees } = form;
    try {
      if (id_patient) {
        await appeler(`${API}/${id_patient}`, "PUT", donnees);
      } else {
        const date_creation = new Date().toISOString().slice(0, 10);
        await appeler(API, "POST", { ...donnees, date_creation });
      }
      setForm(null);
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  async function supprimer(id) {
    if (!window.confirm("Supprimer ce patient ?")) return;
    try {
      await appeler(`${API}/${id}`, "DELETE");
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  const patientsFiltres = patients.filter((p) =>
    `${p.nom} ${p.prenom} ${p.telephone}`
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div className="patients">
      <h1>Gestion des Patients</h1>

      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <button onClick={() => setForm(form ? null : vide)}>
        {form ? "Fermer" : "+ Ajouter Patient"}
      </button>

      {form && (
        <form onSubmit={enregistrer}>
          {champs.map(([nom, texte, type]) => (
            <label key={nom}>
              {texte}
              <input
                type={type}
                value={(form[nom] ?? "").slice(0, type === "date" ? 10 : undefined)}
                onChange={(e) => setForm({ ...form, [nom]: e.target.value })}
                required={["nom", "prenom", "telephone"].includes(nom)}
              />
            </label>
          ))}

          <select
            value={form.sexe ?? "Homme"}
            onChange={(e) => setForm({ ...form, sexe: e.target.value })}
          >
            <option>Homme</option>
            <option>Femme</option>
          </select>

          <button type="submit">Enregistrer</button>
        </form>
      )}

      <input
        type="text"
        placeholder="Rechercher un patient..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Nom</th><th>Prénom</th><th>Téléphone</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patientsFiltres.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nom}</td>
              <td>{p.prenom}</td>
              <td>{p.telephone}</td>
              <td>
                <button onClick={() => setSelection(p)}>Consulter</button>
                <button onClick={() => setForm(p)}>Modifier</button>
                <button onClick={() => supprimer(p.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selection && (
        <div className="modal">
          <h2>Détails du Patient</h2>
          {champs.map(([nom, texte]) => (
            <p key={nom}><strong>{texte} :</strong> {selection[nom]}</p>
          ))}
          <p><strong>Sexe :</strong> {selection.sexe}</p>
          <button onClick={() => setSelection(null)}>Fermer</button>
        </div>
      )}
    </div>
  );
}

export default Patients;