"use client";

import Image from "next/image";
import React, { useState } from "react";
import LogoutIcon from "../../../../public/assets/Permanence_Folder/on-off-button.png";
import MenuIcon from "../../../../public/assets/Permanence_Folder/menu.png";
import DashboardIcon from "../../../../public/assets/Permanence_Folder/dashboard (1).png";
import HistoryIcon from "../../../../public/assets/Permanence_Folder/history.png";
import EnginIcon from "../../../../public/assets/Analyse_Folder/engine.png";
import CalculIcon from "../../../../public/assets/Analyse_Folder/calculatrice.png";
import { redirect } from "next/navigation";

interface MenuPropsType {
  setContent: React.Dispatch<React.SetStateAction<string>>;
}

const Menu = ({ setContent }: MenuPropsType) => {
  const [toggle, setToggle] = useState<boolean>(false);

  return (
    <>
      {!toggle ? (
        <div className="w-[230px] h-full flex flex-col justify-between py-4 text-white text-[1.2rem] bg-[#006752]">
          <div className="w-full h-max gap-[10px] flex flex-col">
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] items-center cursor-pointer"
              onClick={() => {
                setContent("Dashboard");
              }}
            >
              <Image
                src={DashboardIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
              <p>Dashboard</p>
            </div>
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] items-center cursor-pointer"
              onClick={() => {
                setContent("History");
              }}
            >
              <Image
                src={HistoryIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
              <p>History</p>
            </div>
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] items-center cursor-pointer"
              onClick={() => {
                setContent("Engins");
              }}
            >
              <Image
                src={EnginIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
              <p>Engins</p>
            </div>
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] items-center cursor-pointer"
              onClick={() => {
                setContent("Calcul");
              }}
            >
              <Image
                src={CalculIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
              <p>Calcul</p>
            </div>
          </div>
          <div className="w-full h-max px-4 flex flex-row justify-between items-center text-[0.95rem]">
            <div
              className="cursor-pointer flex flex-row gap-[10px] w-max h-max px-4 py-1 rounded-2xl items-center bg-[#00CC4B]"
              onClick={() => {
                sessionStorage.removeItem("choice");
                localStorage.removeItem("access_item");
                redirect("/");
              }}
            >
              <Image
                src={LogoutIcon}
                alt="en-cours"
                className="w-[15px] h-[15px]"
              />
              <p>Quitter</p>
            </div>
            <div
              className="w-max h-max cursor-pointer"
              onClick={() => {
                setToggle(true);
              }}
            >
              <Image
                src={MenuIcon}
                alt="en-cours"
                className="w-[20px] h-[20px]"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="w-max h-full flex flex-col justify-between py-4 text-white text-[1.2rem] bg-[#006752]">
          <div className="w-full h-max gap-[10px] flex flex-col">
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] justify-center cursor-pointer"
              onClick={() => {
                setContent("Dashboard");
              }}
            >
              <Image
                src={DashboardIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
            </div>
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] justify-center cursor-pointer"
              onClick={() => {
                setContent("History");
              }}
            >
              <Image
                src={HistoryIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
            </div>
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] justify-center cursor-pointer"
              onClick={() => {
                setContent("Engins");
              }}
            >
              <Image
                src={EnginIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
            </div>
            <div
              className="w-full h-max px-4 py-2 hover:bg-white/35 flex flex-row gap-[10px] justify-center cursor-pointer"
              onClick={() => {
                setContent("Calcul");
              }}
            >
              <Image
                src={CalculIcon}
                alt="en-cours"
                className="w-[25px] h-[25px]"
              />
            </div>
          </div>
          <div className="w-full h-max px-4 flex flex-col items-center gap-[20px] text-[0.95rem]">
            <div
              className="cursor-pointer flex flex-row gap-[10px] w-max h-max px-4 py-2 rounded-2xl items-center bg-[#00CC4B]"
              onClick={() => {
                sessionStorage.removeItem("choice");
                localStorage.removeItem("access_item");
                redirect("/");
              }}
            >
              <Image
                src={LogoutIcon}
                alt="en-cours"
                className="w-[15px] h-[15px]"
              />
            </div>
            <div
              className="w-max h-max cursor-pointer"
              onClick={() => {
                setToggle(false);
              }}
            >
              <Image
                src={MenuIcon}
                alt="en-cours"
                className="w-[20px] h-[20px]"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Menu;
