import { useEffect, useState } from "react";
import "./pages.css";

const API = "http://127.0.0.1:8000/api/rendez-vous";
const jours = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

export default function Calendrier() {
  const [rendezVous, setRendezVous] = useState([]);
  const [erreur, setErreur] = useState("");
  const [mois, setMois] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  useEffect(() => {
    fetch(API, { headers: { Accept: "application/json" } })
      .then((reponse) => {
        if (!reponse.ok) throw new Error("Erreur " + reponse.status);
        return reponse.json();
      })
      .then((data) =>
        setRendezVous(
          data
            .filter((r) => r.statut !== "annulé")
            .map((r) => ({
              id: r.id_rendez_vous,
              date: r.date_rendez_vous.slice(0, 10),
              texte: `${r.heure.slice(0, 5)} ${r.patient?.nom ?? ""} ${r.patient?.prenom ?? ""}`,
            }))
        )
      )
      .catch((e) => setErreur(e.message));
  }, []);

  const annee = mois.getFullYear();
  const m = mois.getMonth();
  const vides = (mois.getDay() + 6) % 7; // semaine commence lundi
  const nbJours = new Date(annee, m + 1, 0).getDate();
  const changer = (n) => setMois(new Date(annee, m + n, 1));

  return (
    <div className="page">
      <h1>Calendrier</h1>
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}
      <div className="barre">
        <button className="btn" onClick={() => changer(-1)}>Précédent</button>
        <h2>{mois.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</h2>
        <button className="btn" onClick={() => changer(1)}>Suivant</button>
      </div>
      <div className="calendrier">
        {jours.map((j) => <div key={j} className="jour-titre">{j}</div>)}
        {Array.from({ length: vides }, (_, i) => <div key={"v" + i} />)}
        {Array.from({ length: nbJours }, (_, i) => {
          const date = `${annee}-${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
          return (
            <div key={date} className="jour">
              <strong>{i + 1}</strong>
              {rendezVous.filter((r) => r.date === date).map((r) => (
                <span key={r.id}>{r.texte}</span>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}