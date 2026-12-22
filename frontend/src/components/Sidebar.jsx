
function Sidebar({ page, setPage }) {

    return (
        <div className="sidebar">

            <h2>Cabinet Dentaire</h2>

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

                {/* 🆕 AJOUT: Navigation Consultations */}
                <li
                    onClick={() => setPage("Consultations")}
                    className={page === "Consultations" ? "active" : ""}
                >
                    Consultations
                </li>

                {/* 🆕 AJOUT: Navigation Traitements */}
                <li
                    onClick={() => setPage("Traitements")}
                    className={page === "Traitements" ? "active" : ""}
                >
                    Traitements
                </li>

                <li>urgence</li>

                {/* 🆕 AJOUT: Navigation Paiements */}
                <li
                    onClick={() => setPage("Paiements")}
                    className={page === "Paiements" ? "active" : ""}
                >
                    Paiements
                </li>

                <li>Paramètres</li>

                {/* 🆕 AJOUT: Navigation Calendrier */}
                <li
                    onClick={() => setPage("Calendrier")}
                    className={page === "Calendrier" ? "active" : ""}
                >
                    Calendrier
                </li>

            </ul>

        </div>
    );
}

export default Sidebar;
