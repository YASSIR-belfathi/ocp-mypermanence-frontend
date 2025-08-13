import { ObjectType } from "@/constants/CardType";
import React from "react";

interface typeData {
  listHistoryCards: ObjectType;
}

const HistoryCard = ({ listHistoryCards }: typeData) => {
  return (
    <div className="grid grid-cols-16 w-max h-max">
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.engin}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.position}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.poste}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.demandeur}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.nom_panne}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.date_arret}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.heure_arret}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.systeme}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.type}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.duree_arret}
        />
      </div>
      <div className="w-[250px] px-4 py-2 h-max bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <textarea
          className="w-full h-max text-black border-none outline-none resize-none"
          readOnly
          value={listHistoryCards.description_pannes}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.permanencier}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.retour_avise}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.date_sortie}
          onClick={(e) => {
            console.log(e.currentTarget.value);
          }}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.heure_sortie}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={listHistoryCards.retour_sortie}
        />
      </div>
    </div>
  );
};

export default HistoryCard;
