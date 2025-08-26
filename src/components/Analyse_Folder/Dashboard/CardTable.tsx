import React from "react";

interface CardTablePropsType {
  Engin: string;
  Etat: string;
  date_arret: string;
  heure_arret: string;
}

const CardTable = ({
  Engin,
  Etat,
  date_arret,
  heure_arret,
}: CardTablePropsType) => {
  return (
    <div className="w-full min-h-[40px] max-h-max grid grid-cols-4 gap-[0px] text-black text-[1.1rem] font-normal bg-transparent">
      <div className="w-full h-full px-4 py-2 border-x-[1px] border-b-[1px] border-black">
        <p className="w-full h-max flex flex-row text-start">{Engin}</p>
      </div>
      <div className="w-full h-full px-4 py-2 border-r-[1px] border-b-[1px] border-black">
        <p className="w-full h-max flex flex-row text-start">{Etat}</p>
      </div>
      <div className="w-full h-full px-4 py-2 border-r-[1px] border-b-[1px] border-black">
        <p className="w-full h-max flex flex-row text-start">{date_arret}</p>
      </div>
      <div className="w-full h-full px-4 py-2 border-r-[1px] border-b-[1px] border-black">
        <p className="w-full h-max flex flex-row text-start">{heure_arret}</p>
      </div>
    </div>
  );
};

export default CardTable;
