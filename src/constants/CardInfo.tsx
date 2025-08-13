import { ObjectType } from "./CardType";

export const CardInfo: ObjectType = {
  engin: "",
  position: "",
  poste: "",
  demandeur: "",
  nom_panne: "",
  date_arret: `${new Date().toISOString().split("T")[0]}`,
  heure_arret: `${new Date().getHours().toString()}h${new Date()
    .getMinutes()
    .toString()
    .padStart(2, "0")}`,
  systeme: "",
  type: "",
  duree_arret: "en-cours",
  description_pannes: "",
  permanencier: "",
  retour_avise: "",
  date_sortie: "",
  heure_sortie: "",
  retour_sortie: "",
  statut: false,
};
