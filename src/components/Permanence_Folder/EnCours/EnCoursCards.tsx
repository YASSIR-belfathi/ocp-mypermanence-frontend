import React from "react";
import { CardInfoDB } from "@/constants/CardInfoDB";
import { ObjectType } from "@/constants/CardType";

interface CardsType {
  InProgressInfo: CardInfoDB;
  displayAlert: TypeDisplay;
  setDisplayAlert: React.Dispatch<React.SetStateAction<TypeDisplay>>;
}

interface TypeDisplay {
  value: boolean;
  dataCard: ObjectType;
  index: string;
}

const EnCoursCards = ({
  InProgressInfo,
  displayAlert,
  setDisplayAlert,
}: CardsType) => {
  return (
    <div className="grid grid-cols-16 w-max h-max">
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.engin}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.position}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.poste}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.demandeur}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.nom_panne}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.date_arret}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.heure_arret}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.systeme}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.type}
        />
      </div>
      <div
        className=" cursor-pointer relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black"
        onClick={() => {
          setDisplayAlert({
            ...displayAlert,
            value: true,
            dataCard: InProgressInfo,
            index: InProgressInfo.id_alert,
          });
        }}
      >
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.duree_arret}
        />
      </div>
      <div className="w-[250px] px-4 py-2 h-max bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <textarea
          className="w-full h-max text-black border-none outline-none resize-none"
          readOnly
          value={InProgressInfo.description_pannes}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.permanencier}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.retour_avise}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.date_sortie}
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
          value={InProgressInfo.heure_sortie}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InProgressInfo.retour_sortie}
        />
      </div>
    </div>
  );
};

export default EnCoursCards;
