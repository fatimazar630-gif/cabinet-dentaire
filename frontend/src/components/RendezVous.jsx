import { useState, useEffect } from "react";
import "./RendezVous.css";

const API = "http://127.0.0.1:8000/api";

const vide = {
  id_patient: "", id_dentiste: "", id_secretaire: "",
  date: "", heure: "", motif: "", statut: "En attente",
};

const motifs = ["Consultation", "Douleur dentaire", "Détartrage", "Extraction", "Contrôle", "Autre"];
const statuts = ["En attente", "Confirmé", "Terminé", "Annulé"];
const majuscule = (t) => t.charAt(0).toUpperCase() + t.slice(1);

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

// transforme les données Laravel au format de ton tableau
function convertir(r) {
  return {
    id: r.id_rendez_vous,
    id_patient: r.id_patient,
    id_dentiste: r.id_dentiste,
    id_secretaire: r.id_secretaire,
    patient: `${r.patient?.nom ?? ""} ${r.patient?.prenom ?? ""}`,
    telephone: r.patient?.telephone ?? "",
    dentiste: `Dr. ${r.dentiste?.nom ?? ""}`,
    date: r.date_rendez_vous.slice(0, 10),
    heure: r.heure.slice(0, 5),
    motif: r.motif ?? "",
    statut: majuscule(r.statut),
  };
}

function RendezVous({ rendezVous, setRendezVous }) {
  const [patients, setPatients] = useState([]);
  const [dentistes, setDentistes] = useState([]);
  const [secretaires, setSecretaires] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("Tous");
  const [form, setForm] = useState(null);
  const [selection, setSelection] = useState(null);
  const [erreur, setErreur] = useState("");

  async function charger() {
    try {
      const [rdv, p, d, s] = await Promise.all(
        ["/rendez-vous", "/patients", "/dentistes", "/secretaires"].map((c) => appeler(c))
      );
      setRendezVous(rdv.map(convertir));
      setPatients(p.data ?? p);
      setDentistes(d);
      setSecretaires(s);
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
    const donnees = {
      id_patient: form.id_patient,
      id_dentiste: form.id_dentiste,
      id_secretaire: form.id_secretaire,
      date_rendez_vous: form.date,
      heure: form.heure,
      motif: form.motif,
      statut: form.statut.toLowerCase(),
    };
    try {
      if (form.id) await appeler(`/rendez-vous/${form.id}`, "PUT", donnees);
      else await appeler("/rendez-vous", "POST", donnees);
      setForm(null);
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  async function supprimer(id) {
    if (!window.confirm("Supprimer ce rendez-vous ?")) return;
    try {
      await appeler(`/rendez-vous/${id}`, "DELETE");
      charger();
    } catch (e) {
      setErreur(e.message);
    }
  }

  const champ = (nom) => ({
    value: form[nom],
    onChange: (e) => setForm({ ...form, [nom]: e.target.value }),
    required: true,
  });

  const liste = (nom, label, elements, cle) => (
    <>
      <label>{label}</label>
      <select {...champ(nom)}>
        <option value="">Choisir</option>
        {elements.map((x) => (
          <option key={x[cle]} value={x[cle]}>{x.nom} {x.prenom}</option>
        ))}
      </select>
    </>
  );

  const rdvFiltres = rendezVous.filter(
    (r) =>
      `${r.patient} ${r.dentiste} ${r.motif}`.toLowerCase().includes(recherche.toLowerCase()) &&
      (filtreStatut === "Tous" || r.statut === filtreStatut)
  );

  const compter = (s) => rendezVous.filter((r) => r.statut === s).length;

  const cartes = [
    ["Total", rendezVous.length],
    ["Confirmés", compter("Confirmé")],
    ["En attente", compter("En attente")],
    ["Annulés", compter("Annulé")],
  ];

  return (
    <div className="rendez-vous">
      <h1>Gestion des Rendez-vous</h1>
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <div className="rdv-stats">
        {cartes.map(([titre, nombre]) => (
          <div className="rdv-card" key={titre}>
            <h3>{titre}</h3>
            <p>{nombre}</p>
          </div>
        ))}
      </div>

      <button onClick={() => setForm(vide)}>+ Ajouter Rendez-vous</button>

      {form && (
        <form onSubmit={enregistrer} className="rdv-form">
          <h2>Informations du rendez-vous</h2>
          {liste("id_patient", "Patient", patients, "id_patient")}
          {liste("id_dentiste", "Dentiste", dentistes, "id_dentiste")}
          {liste("id_secretaire", "Secrétaire", secretaires, "id_secretaire")}
          <label>Date</label>
          <input type="date" {...champ("date")} />
          <label>Heure</label>
          <input type="time" {...champ("heure")} />
          <label>Motif</label>
          <input list="motifs" {...champ("motif")} />
          <datalist id="motifs">
            {motifs.map((m) => <option key={m} value={m} />)}
          </datalist>
          <label>Statut</label>
          <select {...champ("statut")}>
            {statuts.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button type="submit">Enregistrer</button>
          <button type="button" onClick={() => setForm(null)}>Annuler</button>
        </form>
      )}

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
              <td>{r.id}</td><td>{r.patient}</td><td>{r.dentiste}</td><td>{r.date}</td>
              <td>{r.heure}</td><td>{r.motif}</td><td>{r.statut}</td>
              <td>
                <button onClick={() => setSelection(r)}>Consulter</button>
                <button onClick={() => setForm(r)}>Modifier</button>
                <button onClick={() => supprimer(r.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {rdvFiltres.length === 0 && (
            <tr><td colSpan="8">Aucun rendez-vous trouvé</td></tr>
          )}
        </tbody>
      </table>

      {selection && (
        <div className="rdv-details">
          <h2>Détails du rendez-vous</h2>
          {["patient", "telephone", "dentiste", "date", "heure", "motif", "statut"].map((c) => (
            <p key={c}><strong>{majuscule(c)} :</strong> {selection[c]}</p>
          ))}
          <button onClick={() => setSelection(null)}>Fermer</button>
        </div>
      )}
    </div>
  );
}

export default RendezVous;