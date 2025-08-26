import React, { useEffect, useState } from "react";
import { Filter } from "@deemlol/next-icons";
import TableEncours from "./TableEncours";
import axios from "axios";
import Image from "next/image";
import AttentionIcon from "../../../../public/assets/Permanence_Folder/image.png";
import { CardInfoDB } from "@/constants/CardInfoDB";
import { ObjectType } from "@/constants/CardType";
import { CardInfo } from "@/constants/CardInfo";
import AlertIcon from "../../../../public/assets/Permanence_Folder/image.png";
import { X } from "@deemlol/next-icons";

interface TypeDisplay {
  value: boolean;
  dataCard: ObjectType;
  index: string;
  retourSortie: string;
}

interface EncoursPropsType {
  sendData: () => void;
  sendEnginInfo: () => void;
}

const EnCours = ({ sendData, sendEnginInfo }: EncoursPropsType) => {
  const [listInProgressCards, setListInProgressCards] = useState<CardInfoDB[]>(
    []
  );
  const [displayAlert, setDisplayAlert] = useState<TypeDisplay>({
    value: false,
    dataCard: CardInfo,
    index: "",
    retourSortie: "",
  });
  const [displayAlertRetourSortie, setDisplayAlertRetourSortie] =
    useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem("access_item");
    async function getInProgressCards() {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/getInProgressCards`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      console.log("response", response);

      if (response.status === 200) {
        setListInProgressCards(response.data);
      }
    }

    getInProgressCards();
  }, []);

  async function finishTask() {
    let time_finish: number = 0;
    let number_days: number = 0;
    let number_month: number = 0;
    let number_years: number = 0;
    if (displayAlert.dataCard !== CardInfo) {
      //take the actual date and split it
      const now: string = new Date().toISOString().split("T")[0];
      const now_day = Number(now.split("-")[2]);
      const now_month = Number(now.split("-")[1]);
      const now_year = Number(now.split("-")[0]);
      const actual_hour_string: string = new Date().getHours().toString();
      const actual_minute_string: string = new Date().getMinutes().toString();
      const actual_hour = Number(new Date().getHours());
      const actual_minute = Number(new Date().getMinutes()) / 60;
      const actual_time = actual_hour + actual_minute;

      //take and split the date when the card is created
      const card_date = displayAlert.dataCard.date_arret;
      const card_day = Number(card_date.split("-")[2]);
      const card_month = Number(card_date.split("-")[1]);
      const card_year = Number(card_date.split("-")[0]);
      const card_time_string = displayAlert.dataCard.heure_arret;
      const card_hour = Number(card_time_string.split("h")[0]);
      const card_minutes = Number(card_time_string.split("h")[1]) / 60;
      const card_time_number = card_hour + card_minutes;

      if (now_year === card_year) {
        if (now_month === card_month) {
          if (now_day === card_day) {
            time_finish = actual_time - card_time_number;
          } else if (now_day !== card_day) {
            number_days = now_day - card_day;
            if (number_days > 1) {
              time_finish =
                (number_days - 1) * 24 + actual_time + (24 - card_time_number);
              console.log(time_finish);
            } else {
              time_finish = actual_time + (24 - card_time_number);
            }
          }
        } else if (now_month !== card_month) {
          number_month = now_month - card_month;

          if (number_month > 1) {
            time_finish =
              (number_month - 1) * 30 * 24 +
              (now_day - 1) * 24 +
              actual_time +
              (30 - card_day - 1) * 24 +
              (24 - card_time_number);
          } else {
            time_finish =
              (now_day - 1) * 24 +
              actual_time +
              (30 - card_day - 1) * 24 +
              (24 - card_time_number);
          }
        }
      } else if (now_year !== card_year) {
        number_years = now_year - card_year;

        if (number_years > 1) {
          time_finish =
            (number_years - 1) * 12 * 30 * 24 +
            (now_month - 1) * 30 * 24 +
            (now_month - 1) * 24 +
            actual_time +
            (12 - card_month - 1) * 30 * 24 +
            (30 - card_day - 1) * 24 +
            card_time_number;
        } else {
          time_finish =
            (now_month - 1) * 30 * 24 +
            (now_month - 1) * 24 +
            actual_time +
            (12 - card_month - 1) * 30 * 24 +
            (30 - card_day - 1) * 24 +
            card_time_number;
        }
      }
      //this two lines helps to get a number which is multiple of 0.25 like used in work
      const factor: number = Math.trunc(time_finish / 0.25);
      time_finish = factor * 0.25;

      const dataSend: ObjectType = {
        engin: displayAlert.dataCard.engin,
        position: displayAlert.dataCard.position,
        poste: displayAlert.dataCard.poste,
        demandeur: displayAlert.dataCard.demandeur,
        nom_panne: displayAlert.dataCard.nom_panne,
        date_arret: displayAlert.dataCard.date_arret,
        heure_arret: displayAlert.dataCard.heure_arret,
        systeme: displayAlert.dataCard.systeme,
        type: displayAlert.dataCard.type,
        duree_arret: `${time_finish}h`,
        description_pannes: displayAlert.dataCard.description_pannes,
        permanencier: displayAlert.dataCard.permanencier,
        retour_avise: displayAlert.dataCard.retour_avise,
        date_sortie: now,
        heure_sortie: `${actual_hour_string}h${actual_minute_string}`,
        retour_sortie: displayAlert.retourSortie,
        statut: displayAlert.dataCard.statut,
      };
      const token = localStorage.getItem("access_item");

      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/updateAlert/${displayAlert.index}`,
        dataSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        console.log("good!!!");
        const id = displayAlert.index;
        setListInProgressCards((prev) =>
          prev.filter((card) => card.id_alert !== id)
        );
        setDisplayAlert({
          ...displayAlert,
          value: false,
          dataCard: CardInfo,
          index: "",
          retourSortie: "",
        });
        sendData();
        sendEnginInfo();
      }
    }
  }

  return (
    <div className="w-full h-full overflow-hidden flex flex-col relative">
      <div
        className={`${
          displayAlert.value ? "block" : "hidden"
        } flex flex-row justify-center items-center w-full h-full bg-black/50 absolute top-0 left-0 z-1`}
      >
        <div className="flex flex-col gap-[20px] w-[400px] h-max px-6 py-2 rounded-xl bg-[#D9D9D9] text-black">
          <div className="w-full h-max flex flex-row justify-center items-center gap-[10px] text-red-500">
            <Image
              src={AttentionIcon}
              alt="en-cours"
              className="w-[40px] h-[40px]"
            />
            <p className="w-max h-max text-[1.4rem] font-bold">Attention</p>
          </div>
          <div className="w-full h-max text-black font-medium">
            <p className="w-full h-max text-center text-[1rem]">
              Attention! Vous êtes entrain de mettre une carte dans l&apos;état
              de fin, est ce que vous êtes sûr!
            </p>
          </div>
          <div className="w-full h-max flex flex-row gap-[50px] justify-center items-center">
            <button
              className="w-max h-max px-4 py-1 rounded-xl cursor-pointer bg-blue-500 text-white text-[1rem]"
              onClick={() => {
                finishTask();
              }}
            >
              Continuer
            </button>
            <button
              className="w-max h-max px-4 py-1 rounded-xl cursor-pointer bg-green-500 text-white text-[1rem]"
              onClick={() => {
                setDisplayAlert({ ...displayAlert, value: false });
              }}
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
      <div
        className={`${
          displayAlertRetourSortie ? "block" : "hidden"
        } z-1 w-full h-full absolute top-0 left-0 bg-black/50 flex flex-row justify-center items-center`}
      >
        <div className="px-4 py-4 rounded-2xl w-[400px] h-max flex flex-col gap-[20px] bg-[#D9D9D9]">
          <div className="relative w-full h-max flex flex-row gap-[10px] justify-center items-center">
            <div className="w-max h-max">
              <Image
                src={AlertIcon}
                alt="en-cours"
                className="w-[40px] h-[40px]"
              />
            </div>
            <div className="w-max h-max">
              <p className="w-max h-max text-[1.5rem] font-medium text-red-500">
                Attention
              </p>
            </div>
            <div className="w-full h-full absolute top-0 left-0 flex flex-row justify-end items-center">
              <X
                size={25}
                className="hover:text-red-500 cursor-pointer text-black"
                onClick={() => {
                  setDisplayAlertRetourSortie(false);
                }}
              />
            </div>
          </div>
          <div className="w-full h-max">
            <p className="w-full h-max text-center text-black font-semibold text-[1rem]">
              Vous ne pouvez pas mettre l&apos;alerte en fin tant que le retour
              sortie n&apos;est pas remplie
            </p>
          </div>
        </div>
      </div>
      <div className="w-full h-max flex flex-row px-8 py-4 justify-between items-center border-b-[1px] border-black">
        <div className="w-max h-max text-black text-[2rem]">
          <p>En Cours:</p>
        </div>
        <div className="w-max h-max text-[1rem] px-[25px] py-[5px] rounded-4xl border-none bg-[blue] text-white cursor-pointer">
          <p>Poste 1</p>
        </div>
        <div className="w-max h-max px-[10px] py-[4px] rounded-4xl border-black border-[1px] flex flex-row gap-[20px] items-center text-black hover:bg-blue-500 hover:text-white hover:border-none hover:px-[11px] hover:py-[5px] cursor-pointer">
          <Filter size={20} />
          <p className="text-[1.115rem]">Filtrer</p>
        </div>
      </div>
      <div className="w-full h-ma py-4"></div>
      <div className="w-full h-full overflow-x-scroll">
        <TableEncours
          setDisplayAlertRetourSortie={setDisplayAlertRetourSortie}
          listInProgressCards={listInProgressCards}
          setDisplayAlert={setDisplayAlert}
          displayAlert={displayAlert}
        />
      </div>
    </div>
  );
};

export default EnCours;
