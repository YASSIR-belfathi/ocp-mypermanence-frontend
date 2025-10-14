"use client";

import Image from "next/image";
import BackGround from "../../public/assets/Login/image.png";
import LogoOcp from "../../public/assets/Login/logo_ocp.png";
import { useEffect, useState } from "react";
import axios from "axios";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

interface keycloakToken {
  resource_access: {
    ["api-microservices-test"]: {
      roles: string[];
    };
  };
}

export default function Home() {
  const [data, setData] = useState({
    userName: "",
    ID: "",
    password: "",
    grant_type: process.env.NEXT_PUBLIC_GRANT_TYPE,
    client_id: process.env.NEXT_PUBLIC_API_CLIENT,
  });

  const [send, setSend] = useState<boolean>(false);
  const [displayList, setDisplayList] = useState<boolean>(false);
  const [displayOption, setDisplayOption] = useState<boolean>(false);
  const [choice, setChoice] = useState<string>("");

  useEffect(() => {
    if (localStorage.getItem("access_item")) {
      localStorage.removeItem("access_item");
    }
  }, []);

  async function handleLogin() {
    if (!send) {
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
        const decode: keycloakToken = jwtDecode(response.data.access_token);
        const role: string =
          decode.resource_access["api-microservices-test"].roles[0];
        if (role === "permanencier") {
          redirect("/Content");
        } else if (role === "admin") {
          setSend(true);
          setDisplayOption(true);
        }
      }
    } else if (send) {
      setSend(false);
      sessionStorage.setItem("choice", choice);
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
          <div className="w-full h-max flex flex-col gap-[20px] justify-center items-center">
            <p className="w-max h-max text-[2em] text-white">Bienvenue!</p>
            <p className="w-max h-max flex flex-row gap-3.5 text-white text-[2em]">
              Dans <span className="font-bold italic">My Permanence</span>
            </p>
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
            <div
              className={`${
                displayOption ? "flex" : "hidden"
              } relative w-[375px] h-max bg-transparent flex-col`}
            >
              <input
                type="text"
                className="w-full h-[40px] bg-white/50 rounded-xl border-none px-4 py-2"
                readOnly
                placeholder="Page"
                value={choice}
              />
              <div className="absolute w-full h-full top-[0px] left-[0px] flex flex-row justify-end items-center px-4 py-2">
                <MdOutlineKeyboardArrowDown
                  size={30}
                  className="hover:text-white text-black cursor-pointer"
                  onClick={() => {
                    setDisplayList(!displayList);
                  }}
                />
              </div>
              <div
                className={`${
                  displayList ? "flex" : "hidden"
                } absolute z-1 top-[100%] left-[15%] w-[70%] h-max px-2 py-0 flex-col bg-white`}
              >
                <li
                  className="w-full h-max text-black text-[1rem] font-semibold text-start list-none border-b-[1px] border-black/50 cursor-pointer hover:opacity-75 py-2"
                  onClick={() => {
                    setChoice("permanence");
                    setDisplayList(false);
                  }}
                >
                  Permanence
                </li>
                <li
                  className="w-full h-max text-black text-[1rem] font-semibold text-start list-none border-b-[1px] border-black/50 cursor-pointer hover:opacity-75 py-2"
                  onClick={() => {
                    setChoice("analyse");
                    setDisplayList(false);
                  }}
                >
                  Analyse
                </li>
              </div>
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
