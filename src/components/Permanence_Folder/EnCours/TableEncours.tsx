"use client";

import React from "react";
import EnCoursCards from "./EnCoursCards";
import { CardInfoDB } from "@/constants/CardInfoDB";
import { ObjectType } from "@/constants/CardType";

interface TableType {
  listInProgressCards: CardInfoDB[];
  displayAlert: TypeDisplay;
  setDisplayAlert: React.Dispatch<React.SetStateAction<TypeDisplay>>;
  setDisplayAlertRetourSortie: React.Dispatch<React.SetStateAction<boolean>>;
}

interface TypeDisplay {
  value: boolean;
  dataCard: ObjectType;
  index: string;
  retourSortie: string;
}

const TableEncours = ({
  listInProgressCards,
  displayAlert,
  setDisplayAlert,
  setDisplayAlertRetourSortie,
}: TableType) => {
  return (
    <div className="w-max h-max">
      <div className="grid grid-cols-16 w-max h-max">
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Engins
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Position
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Poste
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Demandeur
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          N/De panne
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          D/D&apos;arrêt
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          H/D&apos;arrêt
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Système
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Type
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Durée(H-Ar)
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Description des pannes
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Permanencier
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          R/Avise
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          D/sortie
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          H/Sortie
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          R/De sortie
        </div>
      </div>
      {listInProgressCards.map((card_info, index) => {
        return (
          <EnCoursCards
            key={index}
            InProgressInfo={card_info}
            displayAlert={displayAlert}
            setDisplayAlert={setDisplayAlert}
            setDisplayAlertRetourSortie={setDisplayAlertRetourSortie}
          />
        );
      })}
    </div>
  );
};

export default TableEncours;
