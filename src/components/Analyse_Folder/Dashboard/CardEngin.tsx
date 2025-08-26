import React from "react";

interface CardPropstype {
  name: string;
  disponibility: number;
  arret: number;
}

const CardEngin = ({ name, disponibility, arret }: CardPropstype) => {
  return (
    <div className="col-span-1 w-full h-max bg-[#CFE5E3] text-black flex flex-col gap-[10px] px-8 py-4 rounded-2xl">
      <div className="w-full h-max flex flex-row justify-center items-center">
        <p className="w-max h-max font-semibold text-[1.5rem]">{name}</p>
      </div>
      <div className="w-full h-max flex flex-row gap-[50px] justify-center">
        <div className="w-max h-max text-[1.1rem] font-normal text-green-500 flex flex-row items-center">
          <div className="w-[10px] h-[10px] rounded-[50%] bg-green-500 mr-3"></div>
          active {disponibility}
        </div>
        <div className="w-max h-max text-[1.1rem] font-normal text-red-500 flex flex-row items-center">
          <div className="w-[10px] h-[10px] rounded-[50%] bg-red-500 mr-3"></div>
          arrêt {arret}
        </div>
      </div>
    </div>
  );
};

export default CardEngin;
