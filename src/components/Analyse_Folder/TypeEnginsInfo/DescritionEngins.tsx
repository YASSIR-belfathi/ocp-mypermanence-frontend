import Image from "next/image";
import React, { useEffect, useState } from "react";
import CamionsIcon from "../../../../public/assets/Analyse_Folder/camions_komatsu.png";
import NiveleuseIcon from "../../../../public/assets/Analyse_Folder/niveleuses.png";
import ChargeuseIcon from "../../../../public/assets/Analyse_Folder/Chargeuses_hydraulique.png";
import D9 from "../../../../public/assets/Analyse_Folder/D9.png";
import D11 from "../../../../public/assets/Analyse_Folder/D11T.png";
import Sondeuse from "../../../../public/assets/Analyse_Folder/Sondeuse.png";
import ColonneDescriptionTypeEngin from "./ColonneDescriptionTypeEngin";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

interface typeDescritionEngins {
  typeEngin: string;
}

const DescritionEngins = ({ typeEngin }: typeDescritionEngins) => {
  const [imageEngin, setImageEngin] = useState<string | StaticImport>(
    CamionsIcon
  );
  useEffect(() => {
    switch (typeEngin) {
      case "Camions":
        setImageEngin(CamionsIcon);
        break;
      case "Niveleuse":
        setImageEngin(NiveleuseIcon);
        break;
      case "D9":
        setImageEngin(D9);
        break;
      case "D11":
        setImageEngin(D11);
        break;
      case "Sondeuse":
        setImageEngin(Sondeuse);
        break;
      case "Chargeuse":
        setImageEngin(ChargeuseIcon);
        break;
      default:
        setImageEngin(CamionsIcon);
        break;
    }
  }, []);

  return (
    <div className="w-full h-max flex flex-row gap-[50px]">
      <div className="w-max h-max px-4 py-4 rounded-2xl bg-white flex flex-col gap-[10px]">
        <Image
          src={imageEngin}
          alt="en-cours"
          className="w-[300px] h-[150px]"
        />
        <p className="w-full h-max text-center text-black font-bold text-[1.3rem]">
          {typeEngin}
        </p>
      </div>
      <div className="w-full h-max flex flex-col gap-[30px]">
        <p className="text-black text-[1.5rem] font-bold">Caractéristiques</p>
        <div className="w-[600px] h-max flex flex-col gap-0">
          <div className="bg-[#19AF43] grid grid-cols-3 w-full h-max text-white text-[1.2rem] font-semibold">
            <div className="w-full col-span-1 h-full flex flex-row justify-center items-center border-[1px] border-[black] px-4 py-2">
              <p className="w-max h-max">Marque</p>
            </div>
            <div className="w-full col-span-1 h-full flex flex-row justify-center items-center border-y-[1px] border-r-[1px] border-black px-4 py-2">
              <p className="w-max h-max">Moteur</p>
            </div>
            <div className="w-full col-span-1 h-full flex flex-row justify-center items-center border-y-[1px] border-r-[1px] border-black px-4 py-2">
              <p className="w-max h-max">Nombre</p>
            </div>
          </div>
          <ColonneDescriptionTypeEngin />
        </div>
      </div>
    </div>
  );
};

export default DescritionEngins;
