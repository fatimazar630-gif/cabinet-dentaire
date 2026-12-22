
function Dashboard() {

  const statistiques = [
    {
      titre: "Total Patients",
      nombre: 120,
      description: "Patients enregistrés"
    },
    {
      titre: "Rendez-vous",
      nombre: 15,
      description: "Rendez-vous aujourd'hui"
    },
    {
      titre: "Consultations",
      nombre: 85,
      description: "Consultations effectuées"
    },
    {
      titre: "Paiements",
      nombre: 12000,
      description: "Total des paiements (DH)"
    }
  ];

  return (
    <div className="dashboard">

      <h1>Dashboard</h1>
      <p>Bienvenue dans votre cabinet dentaire</p>

      <div className="stats-container">

        {statistiques.map((stat, index) => (
          <div className="stat-card" key={index}>

            <h3>{stat.titre}</h3>

            <h2>{stat.nombre}</h2>

            <p>{stat.description}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Dashboard; 

