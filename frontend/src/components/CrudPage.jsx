import { useEffect, useState } from "react";
import "./pages.css";

export default function CrudPage({ titre, nom, champs, donnees, cle }) {
  const [liste, setListe] = useState(() => {
    const saved = localStorage.getItem(cle);
    return saved ? JSON.parse(saved) : donnees;
  });
  const [recherche, setRecherche] = useState("");
  const [form, setForm] = useState(null); // formulaire Ajouter / Modifier
  const [detail, setDetail] = useState(null); // Consulter

  useEffect(() => {
    localStorage.setItem(cle, JSON.stringify(liste));
  }, [cle, liste]);

  const enregistrer = (e) => {
    e.preventDefault();
    if (form.id) {
      setListe(liste.map((x) => (x.id === form.id ? form : x)));
    } else {
      const id = Math.max(0, ...liste.map((x) => x.id)) + 1;
      setListe([...liste, { ...form, id }]);
    }
    setForm(null);
  };

  const supprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ?")) {
      setListe(liste.filter((x) => x.id !== id));
    }
  };

  const resultats = liste.filter((x) =>
    Object.values(x).join(" ").toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="page">
      <h1>{titre}</h1>

      <div className="barre">
        <button className="btn" onClick={() => { setForm({}); setDetail(null); }}>
          + Ajouter {nom}
        </button>
        <input
          placeholder="Rechercher..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {form && (
        <form className="carte" onSubmit={enregistrer}>
          {champs.map((c) => (
            <label key={c.name}>
              {c.label}
              <input
                type={c.type || "text"}
                required
                value={form[c.name] || ""}
                onChange={(e) => setForm({ ...form, [c.name]: e.target.value })}
              />
            </label>
          ))}
          <div className="actions">
            <button className="btn" type="submit">Enregistrer</button>
            <button className="btn" type="button" onClick={() => setForm(null)}>Annuler</button>
          </div>
        </form>
      )}

      {detail && (
        <div className="carte">
          {champs.map((c) => (
            <p key={c.name}><strong>{c.label} :</strong> {detail[c.name]}</p>
          ))}
          <button className="btn" onClick={() => setDetail(null)}>Fermer</button>
        </div>
      )}

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              {champs.map((c) => <th key={c.name}>{c.label}</th>)}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {resultats.map((x) => (
              <tr key={x.id}>
                <td>{x.id}</td>
                {champs.map((c) => <td key={c.name}>{x[c.name]}</td>)}
                <td>
                  <div className="actions">
                    <button className="btn" onClick={() => { setDetail(x); setForm(null); }}>Consulter</button>
                    <button className="btn" onClick={() => { setForm(x); setDetail(null); }}>Modifier</button>
                    <button className="btn" onClick={() => supprimer(x.id)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
            {resultats.length === 0 && (
              <tr><td colSpan={champs.length + 2}>Aucun résultat</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
