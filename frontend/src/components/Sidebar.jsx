function Sidebar({ page, setPage, onLogout }) {

    return (
       <div className="sidebar">

    {/* LOGO CABINET DENTAIRE */}
    <div className="logo">
        <div className="logo-icon">🦷</div>
        <h2>Cabinet Dentaire</h2>
        <p>Votre sourire, notre priorité</p>
        <button onClick={onLogout} className="logout-btn">
    Déconnexion
</button>
    </div>

            <ul>

                <li
                    onClick={() => setPage("Dashboard")}
                    className={page === "Dashboard" ? "active" : ""}
                >
                    Dashboard
                </li>

                <li
                    onClick={() => setPage("Patients")}
                    className={page === "Patients" ? "active" : ""}
                >
                    Patients
                </li>

                {/* 🆕 AJOUT: Navigation Rendez-vous */}
                <li
                    onClick={() => setPage("Rendez-vous")}
                    className={page === "Rendez-vous" ? "active" : ""}
                >
                    Rendez-vous
                </li>

             <li
  onClick={() => setPage("Dentiste")}
  className={page === "Dentiste" ? "active" : ""}
>
  Dentiste
</li>

               

<li onClick={() => setPage("Urgence")} className={page === "Urgence" ? "active" : ""}>
  Urgence
</li>
                {/* 🆕 AJOUT: Navigation Paiements */}
                <li
                    onClick={() => setPage("Paiements")}
                    className={page === "Paiements" ? "active" : ""}
                >
                    Paiements
                </li>


                {/* 🆕 AJOUT: Navigation Calendrier */}
                <li
                    onClick={() => setPage("Calendrier")}
                    className={page === "Calendrier" ? "active" : ""}
                >
                    Calendrier
                </li>

            </ul>
            <button onClick={onLogout} className="logout-btn">
    Déconnexion
</button>

        </div>
    );
}

export default Sidebar;
