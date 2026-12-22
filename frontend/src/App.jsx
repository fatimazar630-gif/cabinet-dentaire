import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Patients from "./components/Patients";
import RendezVous from "./components/RendezVous";

import Consultation from "./components/Consultation";

import "./App.css";

function App() {

  const [page, setPage] = useState("Dashboard");

  return (
    <div className="app">

      <Sidebar page={page} setPage={setPage} />

      <main className="content">



        {page === "Dashboard" && <Dashboard />}

        {page === "Patients" && <Patients />}
        {page === "Rendez-vous" && <h1>Gestion des Rendez-vous</h1>}

{page === "Consultations" && <Consultation />}
  {page === "Traitements" && <h1>Gestion des Traitements</h1>}

  {page === "Paiements" && <h1>Gestion des Paiements</h1>}

  {page === "Calendrier" && <h1>Calendrier</h1>}
      </main>

    </div>
  );
}

export default App;
