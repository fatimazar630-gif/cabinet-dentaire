
// IMPORTS
import { useState, useEffect } from "react";
import Login from "./Login";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Patients from "./components/Patients";
import RendezVous from "./components/RendezVous";
import Dentiste from "./components/Dentiste";
import Urgence from "./components/Urgence";
import Paiements from "./components/Paiements";
import Calendrier from "./components/Calendrier";

import "./App.css";

// DONNEES DE DEPART
const patientsDepart = [
  { id: 1, nom: "Sara", prenom: "Ahmed", telephone: "0612345678" },
  { id: 2, nom: "Youssef", prenom: "Amrani", telephone: "0623456789" },
  { id: 3, nom: "Salma", prenom: "Benali", telephone: "0634567890" },
];

const rdvDepart = [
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
  },
];

// FONCTION POUR SAUVEGARDER LES DONNEES
function useSauvegarde(cle, depart) {
  const [valeur, setValeur] = useState(
    () => JSON.parse(localStorage.getItem(cle)) || depart
  );

  useEffect(() => {
    localStorage.setItem(cle, JSON.stringify(valeur));
  }, [cle, valeur]);

  return [valeur, setValeur];
}

// COMPONENT PRINCIPAL
function App() {

  // AJOUT : GESTION LOGIN / LOGOUT
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [page, setPage] = useState("Dashboard");

  // SAUVEGARDE DES DONNEES
  const [patients, setPatients] = useSauvegarde(
    "patientsCabinet",
    patientsDepart
  );

  const [rendezVous, setRendezVous] = useSauvegarde(
    "rdvCabinet",
    rdvDepart
  );

  const [paiements, setPaiements] = useSauvegarde(
    "paiementsCabinet",
    []
  );

  // AJOUT : AFFICHER LOGIN SI L'UTILISATEUR N'EST PAS CONNECTE
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app">

      <Sidebar
        page={page}
        setPage={setPage}
        onLogout={() => setIsLoggedIn(false)}
      />

      <main className="content">

        {page === "Dashboard" && <Dashboard />}

        {page === "Patients" && (
          <Patients
            patients={patients}
            setPatients={setPatients}
          />
        )}

        {page === "Rendez-vous" && (
          <RendezVous
            patients={patients}
            rendezVous={rendezVous}
            setRendezVous={setRendezVous}
          />
        )}

        {page === "Dentiste" && (
          <Dentiste
            rendezVous={rendezVous}
            setRendezVous={setRendezVous}
            paiements={paiements}
            setPaiements={setPaiements}
          />
        )}

        {page === "Urgence" && <Urgence />}

        {page === "Paiements" && (
          <Paiements
            paiements={paiements}
            setPaiements={setPaiements}
          />
        )}


        {page === "Calendrier" && <Calendrier />}

      </main>
    </div>
  );
}

export default App;
