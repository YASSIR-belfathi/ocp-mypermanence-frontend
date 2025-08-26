import Image from "next/image";
import React, { useEffect, useState } from "react";
import LogoOcp from "../../../../public/assets/Login/logo_ocp.png";
import Connected from "../../../../public/assets/Permanence_Folder/internet.png";
import Disconnected from "../../../../public/assets/Permanence_Folder/no-wifi.png";
import { BsQuestionCircle } from "react-icons/bs";

interface HeaderPropsType {
  title: string;
}

const Header = ({ title }: HeaderPropsType) => {
  const [online, setSetOnline] = useState<boolean>(false);

  useEffect(() => {
    async function fetchOnline() {
      if (navigator.onLine) {
        setSetOnline(true);
      } else {
        setSetOnline(false);
      }
    }
    fetchOnline();
  }, []);

  window.addEventListener("online", () => {
    setSetOnline(true);
  });
  window.addEventListener("offline", () => {
    setSetOnline(false);
  });

  return (
    <div className="w-full h-max flex flex-row justify-between items-center overflow-hidden bg-[#006752] px-6 py-2 border-b-[1px] border-white/50">
      <div className="w-max h-max px-2 flex flex-row">
        <Image src={LogoOcp} alt="en-cours" className="w-[150px] h-[50px]" />
      </div>
      <div className="w-max h-max text-white text-[1.5em] flex flex-row">
        <p className="w-full h-max">{title}</p>
      </div>
      <div className="w-max h-max gap-[10px] flex flex-row items-center">
        <div className="flex flex-row items-center w-max h-max gap-[10px] bg-[blue] text-white text-[1rem] rounded-4xl px-4 py-2 outline-none border-none cursor-pointer hover:opacity-75">
          {online ? (
            <>
              <Image
                src={Connected}
                alt="en-cours"
                className="w-[20px] h-[20px]"
              />
              <p className="w-max h-max">Connected</p>
            </>
          ) : (
            <>
              <Image
                src={Disconnected}
                alt="en-cours"
                className="w-[20px] h-[20px]"
              />
              <p className="w-max h-max">Disconnected</p>
            </>
          )}
        </div>
        <div className="w-[2px] h-[30px] rounded-xl bg-white/75"></div>
        <div className="w-max h-max">
          <BsQuestionCircle
            size={20}
            className="hover:text-blue-500 text-white cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
