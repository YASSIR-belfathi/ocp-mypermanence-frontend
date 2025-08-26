import { typeEngin } from "@/constants/EnginTypeInfo";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface EnginCardPropsType {
  name: typeEngin;
  image: StaticImageData;
  numberEngin: number;
  setContentEnginInfo: React.Dispatch<React.SetStateAction<string>>;
  setTypeEngin: React.Dispatch<React.SetStateAction<typeEngin>>;
}

const EnginCard = ({
  name,
  image,
  numberEngin,
  setContentEnginInfo,
  setTypeEngin,
}: EnginCardPropsType) => {
  return (
    <div
      className="col-span-1 w-full h-[400px] flex flex-col justify-between px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:opacity-50 cursor-pointer"
      onClick={() => {
        setContentEnginInfo("EnginInfo");
        setTypeEngin(name);
      }}
    >
      <div className="w-full h-max text-[1.3rem] flex flex-row justify-center">
        <p className="w-max h-max">{name}</p>
      </div>
      <div className="w-full h-[75%] flex flex-row justify-center bg-transparent">
        <Image
          src={image}
          alt="en-cours"
          className="w-full h-full object-fill"
        />
      </div>
      <div className="w-full h-max flex flex-row justify-center items-center">
        <p className="w-max h-max text-[1.1rem]">Nombre : {numberEngin}</p>
      </div>
    </div>
  );
};

export default EnginCard;
