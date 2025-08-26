import React from "react";
import EnginCard from "./EnginCard";
import CamionIcon from "../../../../public/assets/Analyse_Folder/camions_komatsu.png";
import NiveleuseIcon from "../../../../public/assets/Analyse_Folder/niveleuses.png";
import BullDozer11Icon from "../../../../public/assets/Analyse_Folder/D11T.png";
import BullDozer9Icon from "../../../../public/assets/Analyse_Folder/D9.png";
import SondeuseIcon from "../../../../public/assets/Analyse_Folder/Sondeuse.png";
import ChargeuseIcon from "../../../../public/assets/Analyse_Folder/Chargeuses_hydraulique.png";
import { typeEngin } from "@/constants/EnginTypeInfo";

interface EnginsPropsType {
  setContenEnginInfo: React.Dispatch<React.SetStateAction<string>>;
  setTypeEngin: React.Dispatch<React.SetStateAction<typeEngin>>;
}

const Engins = ({ setContenEnginInfo, setTypeEngin }: EnginsPropsType) => {
  return (
    <div className="w-full h-full overflow-auto flex flex-col gap-[30px]">
      <div className="w-full h-max px-8 py-4 flex flex-row justify-start text-black text-[2rem]">
        <p className="w-max h-max font-bold">Engins</p>
      </div>
      <div className="w-full h-max grid md:grid-cols-3 grid-cols-1 gap-[30px] px-8 py-4">
        <EnginCard
          name="Camions"
          image={CamionIcon}
          numberEngin={12}
          setContentEnginInfo={setContenEnginInfo}
          setTypeEngin={setTypeEngin}
        />
        <EnginCard
          name="Niveleuse"
          image={NiveleuseIcon}
          numberEngin={12}
          setContentEnginInfo={setContenEnginInfo}
          setTypeEngin={setTypeEngin}
        />
        <EnginCard
          name="D11"
          image={BullDozer11Icon}
          numberEngin={12}
          setContentEnginInfo={setContenEnginInfo}
          setTypeEngin={setTypeEngin}
        />
        <EnginCard
          name="D9"
          image={BullDozer9Icon}
          numberEngin={12}
          setContentEnginInfo={setContenEnginInfo}
          setTypeEngin={setTypeEngin}
        />
        <EnginCard
          name="Sondeuse"
          image={SondeuseIcon}
          numberEngin={12}
          setContentEnginInfo={setContenEnginInfo}
          setTypeEngin={setTypeEngin}
        />
        <EnginCard
          name="Chargeuse"
          image={ChargeuseIcon}
          numberEngin={12}
          setContentEnginInfo={setContenEnginInfo}
          setTypeEngin={setTypeEngin}
        />
      </div>
    </div>
  );
};

export default Engins;
