import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api";

async function lire(chemin) {
  const reponse = await fetch(API + chemin, { headers: { Accept: "application/json" } });
  if (!reponse.ok) throw new Error("Erreur " + reponse.status);
  const data = await reponse.json();
  return data.data ?? data;
}

function Dashboard() {
  const [chiffres, setChiffres] = useState({ patients: 0, rdv: 0, urgences: 0, total: 0 });
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    async function charger() {
      try {
        const [patients, rdv, urgences, paiements] = await Promise.all(
          ["/patients", "/rendez-vous", "/urgences", "/paiements"].map(lire)
        );
        const aujourdhui = new Date().toLocaleDateString("en-CA");
        setChiffres({
          patients: patients.length,
          rdv: rdv.filter((r) => r.date_rendez_vous.slice(0, 10) === aujourdhui).length,
          urgences: urgences.length,
          total: paiements
            .filter((p) => p.statut === "Payé")
            .reduce((somme, p) => somme + Number(p.montant), 0),
        });
      } catch (e) {
        setErreur(e.message);
      }
    }
    charger();
  }, []);

  const statistiques = [
    ["Total Patients", chiffres.patients, "Patients enregistrés"],
    ["Rendez-vous", chiffres.rdv, "Rendez-vous aujourd'hui"],
    ["Urgences", chiffres.urgences, "Urgences enregistrées"],
    ["Paiements", chiffres.total, "Total des paiements (DH)"],
  ];

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Bienvenue dans votre cabinet dentaire</p>
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <div className="stats-container">
        {statistiques.map(([titre, nombre, description]) => (
          <div className="stat-card" key={titre}>
            <h3>{titre}</h3>
            <h2>{nombre}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;