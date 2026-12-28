import CrudPage from "./CrudPage";

const champs = [
  { name: "patient", label: "Patient" },
  { name: "acte", label: "Traitement" },
  { name: "date", label: "Date", type: "date" },
  { name: "prix", label: "Prix (DH)", type: "number" },
];

const donnees = [
  { id: 1, patient: "Sara Ahmed", acte: "Plombage", date: "2026-12-21", prix: "400" },
  { id: 2, patient: "Youssef Amrani", acte: "Détartrage", date: "2026-12-20", prix: "300" },
];

export default function Traitements() {
  return <CrudPage titre="Gestion des Traitements" nom="Traitement" champs={champs} donnees={donnees} cle="traitements" />;
}
