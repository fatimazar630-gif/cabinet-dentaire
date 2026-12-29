import { useEffect, useState } from "react";
import "./pages.css";

const API = "http://127.0.0.1:8000/api";
const vide = { id_patient: "", id_dentiste: "", date_urgence: "", description: "" };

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

export default function Urgence() {
  const [urgences, setUrgences] = useState([]);
  const [patients, setPatients] = useState([]);
  const [dentistes, setDentistes] = useState([]);
  const [form, setForm] = useState(vide);
  const [erreur, setErreur] = useState("");

  async function charger() {
    try {
      setUrgences(await appeler("/urgences"));
      const p = await appeler("/patients");
      setPatients(p.data ?? p);
      setDentistes(await appeler("/dentistes"));
    } catch (e) {
      setErreur(e.message);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  async function ajouter(e) {
    e.preventDefault();
    setErreur("");
    try {
      await appeler("/urgences", "POST", form);
      setForm(vide);
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  async function supprimer(id) {
    if (!window.confirm("Supprimer cette urgence ?")) return;
    try {
      await appeler(`/urgences/${id}`, "DELETE");
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  const champ = (nom) => ({
    value: form[nom],
    onChange: (e) => setForm({ ...form, [nom]: e.target.value }),
  });

  return (
    <div className="page">
      <h1>Gestion des Urgences</h1>
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <form className="barre" onSubmit={ajouter}>
        <select {...champ("id_patient")} required>
          <option value="">Choisir un patient</option>
          {patients.map((p) => (
            <option key={p.id_patient} value={p.id_patient}>{p.nom} {p.prenom}</option>
          ))}
        </select>
        <select {...champ("id_dentiste")} required>
          <option value="">Choisir un dentiste</option>
          {dentistes.map((d) => (
            <option key={d.id_dentiste} value={d.id_dentiste}>Dr. {d.nom}</option>
          ))}
        </select>
        <input type="datetime-local" {...champ("date_urgence")} required />
        <input type="text" placeholder="Description" {...champ("description")} />
        <button className="btn" type="submit">Ajouter</button>
      </form>

      <div className="table-box">
        <table>
          <thead>
            <tr><th>Patient</th><th>Dentiste</th><th>Date</th><th>Description</th><th>Action</th></tr>
          </thead>
          <tbody>
            {urgences.map((u) => (
              <tr key={u.id_urgence}>
                <td>{u.patient?.nom} {u.patient?.prenom}</td>
                <td>Dr. {u.dentiste?.nom}</td>
                <td>{u.date_urgence.slice(0, 16).replace("T", " ")}</td>
                <td>{u.description}</td>
                <td>
                  <button className="btn" onClick={() => supprimer(u.id_urgence)}>Supprimer</button>
                </td>
              </tr>
            ))}
            {urgences.length === 0 && (
              <tr><td colSpan="5">Aucune urgence</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}