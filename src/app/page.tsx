"use client";

import Image from "next/image";
import BackGround from "@/assets/Login/image.png";
import LogoOcp from "@/assets/Login/logo_ocp.png";
import { useEffect, useState } from "react";
import axios from "axios";
import { redirect } from "next/navigation";

export default function Home() {
  const [data, setData] = useState({
    userName: "",
    ID: "",
    password: "",
    grant_type: process.env.NEXT_PUBLIC_GRANT_TYPE,
    client_id: process.env.NEXT_PUBLIC_API_CLIENT,
  });

  useEffect(() => {
    if (localStorage.getItem("access_item")) {
      localStorage.removeItem("access_item");
    }
  }, []);

  async function handleLogin() {
    const dataUser = new URLSearchParams();

    dataUser.append("grant_type", data.grant_type);
    dataUser.append("client_id", data.client_id);
    dataUser.append("username", data.userName);
    dataUser.append("password", data.password);

    const response = await axios.post(
      process.env.NEXT_PUBLIC_API_KEYCLOACK,
      dataUser,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    if (response.status) {
      localStorage.setItem("access_item", response.data.access_token);
      redirect("/Content");
    }
  }

  return (
    <div className="w-full h-full flex relative">
      <div className="relative w-full h-full">
        <Image src={BackGround} alt="en-cours" className="w-full h-full" />
        <div className="absolute w-full h-full top-0 left-0 bg-black/35"></div>
      </div>
      <div className="absolute w-full h-full top-0 left-0 flex flex-col justify-start items-center p-[75px]">
        <div className="w-full h-max flex flex-col justify-center items-center mb-7 gap-[20px]">
          <Image src={LogoOcp} alt="en-cours" className="w-[300px] h-[100px]" />
          <div className="w-full h-max flex flex-row justify-center items-center">
            <p className="w-max h-max text-[2em] text-white">Bienvenue!</p>
          </div>
        </div>
        <div className="w-full h-max flex flex-col items-center my-[35px] gap-[40px]">
          <div className="w-full h-max flex flex-col items-center gap-[30px] text-black text-[1.2rem]">
            <div className="w-[375px] h-max bg-transparent flex-row">
              <input
                type="text"
                className="w-full h-[40px] bg-white/50 rounded-xl border-none outline-none px-4 py-2"
                placeholder="ID"
                onChange={(e) => {
                  setData({ ...data, ID: e.currentTarget.value });
                }}
              />
            </div>
            <div className="w-[375px] h-max bg-transparent flex-row">
              <input
                type="text"
                className="w-full h-[40px] bg-white/50 rounded-xl border-none outline-none px-4 py-2"
                placeholder="Nom complet"
                onChange={(e) => {
                  setData({ ...data, userName: e.currentTarget.value });
                }}
              />
            </div>
            <div className="w-[375px] h-max bg-transparent flex-row">
              <input
                type="password"
                className="w-full h-[40px] bg-white/50 rounded-xl border-none outline-none px-4 py-2"
                placeholder="Password"
                onChange={(e) => {
                  setData({ ...data, password: e.currentTarget.value });
                }}
              />
            </div>
          </div>
          <div className="w-full h-max flex flex-col items-center">
            <button
              onClick={() => {
                handleLogin();
              }}
              className="w-[250px] h-[40px] flex flex-col justify-center items-center rounded-lg text-white text-[1.3rem] font-normal bg-[#007C04] cursor-pointer"
            >
              Se Connecter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
