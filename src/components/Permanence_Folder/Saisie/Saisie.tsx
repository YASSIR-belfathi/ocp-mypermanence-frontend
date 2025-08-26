"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save } from "@deemlol/next-icons";
import { Calendar, Trash2 } from "@deemlol/next-icons";
import AlertIcon from "../../../../public/assets/Permanence_Folder/image.png";
import Table from "./Table";
import Image from "next/image";
import { ObjectType } from "@/constants/CardType";
import axios from "axios";
import { redirect } from "next/navigation";
import {
  deleteAllCardsIndexDB,
  getAllCardsIndexDB,
  updateCardIndexDB,
} from "@/utils/dbFunctions";

interface IDCard {
  id_card: number;
}

interface SaisiePropsType {
  setAllSaved: React.Dispatch<React.SetStateAction<boolean>>;
  setDisplayAlertDelete: React.Dispatch<React.SetStateAction<boolean>>;
  displayAlertDelete: boolean;
  setContent: React.Dispatch<React.SetStateAction<string>>;
  page: string;
  setPage: React.Dispatch<React.SetStateAction<string>>;
  online: boolean;
  sendData: () => void;
  sendRealtimeListCards: () => void;
  sendEnginInfo: () => void;
}

type TypeInfo = [IDCard, ObjectType];

const Saisie = ({
  setDisplayAlertDelete,
  displayAlertDelete,
  setAllSaved,
  setContent,
  page,
  setPage,
  online,
  sendData,
  sendRealtimeListCards,
  sendEnginInfo,
}: SaisiePropsType) => {
  const [date, setDate] = useState(new Date());

  const [previous_day, setPreviousDay] = useState(date.getDay());
  const [previous_month, setPreviousMonth] = useState(date.getMonth());
  const [previous_year, setPreviousYear] = useState(date.getFullYear());

  const [addCard, setAddCard] = useState(false);
  const [deleteCards, setDeleteCards] = useState<boolean>(false);
  const [displayAlert, setDisplayAlert] = useState<boolean>(false);
  const [ListCards, setListCards] = useState<TypeInfo[]>([]);

  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [SelectedCards, setSelectedCards] = useState<number[]>([]);
  const [counter, setCounter] = useState<number>(0);

  const [displayEmptyCards, setDisplayEmptyCards] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();
      const day = new Date().getDate();
      const month = new Date().getMonth();
      const year = new Date().getFullYear();

      if (
        day !== previous_day ||
        month !== previous_month ||
        year !== previous_year
      ) {
        setPreviousDay(day);
        setPreviousMonth(month);
        setPreviousYear(year);
        setDate(date);
      }
    }, 60 * 1000); //check the date each minute.

    return () => clearInterval(interval);
  }, [previous_day, previous_month, previous_year]);

  useEffect(() => {
    async function getCardsIndexDB() {
      let listItems: ObjectType[] = [];
      listItems = await getAllCardsIndexDB();
      setListCards([]);

      if (online) {
        await deleteAllCardsIndexDB();
      }

      return listItems;
    }

    getCardsIndexDB().then((cards) => {
      if (cards.length > 0) {
        cards.map((card) => {
          setListCards((prev) => [...prev, [{ id_card: counter }, card]]);
          setCounter((c) => c + 1);
        });
      }
    });
  }, []);

  useEffect(() => {
    async function getCard() {
      if (online) {
        await deleteAllCardsIndexDB();
      } else if (!online) {
        const listCardsSave = ListCards.filter((card) => !card[1].statut);
        const listCardsInfoSave = listCardsSave.map((card) => card[1]);
        if (listCardsInfoSave.length > 0) {
          await deleteAllCardsIndexDB();
          for (let index = 0; index < listCardsInfoSave.length; index++) {
            await updateCardIndexDB(listCardsInfoSave[index]);
          }
        }
      }
    }
    getCard();
  }, [online]);

  useEffect(() => {
    if (ListCards.length === 0) {
      setAllSaved(false);
    }
  }, [ListCards]);

  async function saveAllCards() {
    let listCardsSave = ListCards.filter((card) => {
      if (
        !card[1].statut &&
        card[1].engin.trim() &&
        card[1].demandeur.trim() &&
        card[1].poste.trim() &&
        card[1].nom_panne.trim() &&
        card[1].type.trim() &&
        card[1].systeme.trim()
      ) {
        return true;
      }
      setDisplayEmptyCards(true);
      return false;
    });
    let listCardsInfoSave = listCardsSave.map((card) => card[1]);
    const token = localStorage.getItem("access_item");
    if (online) {
      if (listCardsSave.length > 0) {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/createAlerts`,
          listCardsInfoSave,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.status === 200) {
          setListCards((prev) =>
            prev.map((card) =>
              !card[1].statut ? [card[0], { ...card[1], statut: true }] : card
            )
          );
          listCardsSave = [];
          listCardsInfoSave = [];
          setAllSaved(false);
          await deleteAllCardsIndexDB();
          sendData();
          sendRealtimeListCards();
          sendEnginInfo();
        }
      }
    } else {
      if (listCardsInfoSave.length > 0) {
        await deleteAllCardsIndexDB();
        for (let index = 0; index < listCardsInfoSave.length; index++) {
          await updateCardIndexDB(listCardsInfoSave[index]);
        }
      }
    }
  }

  return (
    <div className="w-full h-full overflow-hidden flex flex-col relative">
      <div
        className={`z-1 ${
          displayAlert ? "block" : "hidden"
        } absolute top-[0%] left-[0%] w-full h-full bg-black/50 flex flex-row justify-center items-center`}
        onClick={() => {
          setDisplayAlert(false);
        }}
      >
        <div className="w-[500px] h-maw flex flex-col gap-[20px] px-4 py-2 rounded-xl bg-[#D9D9D9]">
          <div className="w-full h-max flex flex-row justify-center gap-[10px] items-center">
            <Image
              src={AlertIcon}
              className="w-[40px] h-[40px]"
              alt="en-cours"
            />
            <p className="w-max h-max text-red-500 text-[1.2rem]">Attention</p>
          </div>
          <div className="w-full h-max text-black font-medium text-[1rem] text-center">
            <p className="w-full h-max">
              Attention, vous êtes entrain de supprimer un ou plusieurs
              éléments, est ce que vous êtes sûr de continuer?
            </p>
          </div>
          <div className="w-full h-max flex flex-row gap-[30px] justify-center items-center">
            <div className="w-max h-max">
              <button
                className="w-max h-max px-6 py-1 rounded-2xl bg-green-600 text-white cursor-pointer hover:opacity-75"
                onClick={() => {
                  setDeleteCards(true);
                  setDisplayAlert(false);
                }}
              >
                Continuer
              </button>
            </div>
            <div className="w-max h-maw">
              <button
                className="w-max h-max px-6 py-1 rounded-2xl bg-blue-600 text-white cursor-pointer hover:opacity-75"
                onClick={() => {
                  setDisplayAlert(false);
                }}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`z-1 ${
          displayAlertDelete ? "block" : "hidden"
        } absolute top-[0%] left-[0%] w-full h-full bg-black/50 flex flex-row justify-center items-center`}
      >
        <div className="w-[500px] h-maw flex flex-col gap-[20px] px-4 py-2 rounded-xl bg-[#D9D9D9]">
          <div className="w-full h-max flex flex-row justify-center gap-[10px] items-center">
            <Image
              src={AlertIcon}
              className="w-[40px] h-[40px]"
              alt="en-cours"
            />
            <p className="w-max h-max text-red-500 text-[1.2rem]">Attention</p>
          </div>
          <div className="w-full h-max text-black font-medium text-[1rem] text-center">
            <p className="w-full h-max">
              Il y a des éléments qui ne sont pas encore sauvegarder, est-ce-que
              vous êtes sûr de quitter?
            </p>
          </div>
          <div className="w-full h-max flex flex-row gap-[30px] justify-center items-center">
            <div className="w-max h-max">
              <button
                className="w-max h-max px-6 py-1 rounded-2xl bg-green-600 text-white cursor-pointer hover:opacity-75"
                onClick={() => {
                  setAllSaved(false);
                  setDisplayAlertDelete(false);
                  if (page === "quitter") {
                    localStorage.removeItem("access_item");
                    setPage("");
                    redirect("/");
                  }
                  setContent(page);
                  setPage("");
                }}
              >
                Continuer
              </button>
            </div>
            <div className="w-max h-maw">
              <button
                className="w-max h-max px-6 py-1 rounded-2xl bg-blue-600 text-white cursor-pointer hover:opacity-75"
                onClick={() => {
                  setDisplayAlertDelete(false);
                }}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`z-1 ${
          displayEmptyCards ? "block" : "hidden"
        } absolute top-[0%] left-[0%] w-full h-full bg-black/50 flex flex-row justify-center items-center`}
        onClick={() => {
          setDisplayEmptyCards(false);
        }}
      >
        <div className="w-[500px] h-maw flex flex-col gap-[20px] px-4 py-2 rounded-xl bg-[#D9D9D9]">
          <div className="w-full h-max flex flex-row justify-center gap-[10px] items-center">
            <Image
              src={AlertIcon}
              className="w-[40px] h-[40px]"
              alt="en-cours"
            />
            <p className="w-max h-max text-red-500 text-[1.2rem]">Attention</p>
          </div>
          <div className="w-full h-max text-black font-medium text-[1rem] text-center">
            <p className="w-full h-max">
              Attention, il y a des alertes qui ne sont pas complètes, essayez
              de les remplir avant de les enregistrer.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full h-max flex flex-row px-8 py-4 justify-between items-center border-b-[1px] border-black">
        <div className="w-max h-max text-black text-[2rem]">
          <p>Tableau Saisie:</p>
        </div>
        <div className="w-max h-max text-[1rem] px-[25px] py-[5px] rounded-4xl border-none bg-[blue] text-white cursor-pointer">
          <p>Poste 1</p>
        </div>
        <div className="w-max h-max flex flex-row gap-[20px] items-center">
          <div
            className="w-max h-max px-2 py-2 border-none hover:bg-blue-500 rounded-lg hover:cursor-pointer hover:text-white"
            onClick={() => {
              saveAllCards();
            }}
          >
            <Save size={20} />
          </div>
          <div className="w-max h-max">
            <button
              className="w-max h-max flex flex-row gap-[20px]  items-center px-6 py-1 border-[1px] border-black text-black text-[1rem] rounded-4xl hover:bg-blue-500 hover:border-none hover:text-white hover:cursor-pointer hover:px-[25px] hover:py-[5px]"
              onClick={() => {
                setAddCard(true);
              }}
            >
              <Plus size={20} />
              <p>créer</p>
            </button>
          </div>
        </div>
      </div>
      <div className="w-full h-max px-8 py-2 flex flex-row justify-between mb-7 items-center">
        <div className="w-max h-max flex flex-row gap-[10px] px-6 py-1 rounded-4xl border-[1px] border-black  items-center">
          <Calendar size={20} className="text-black" />
          <p>{`${date.toLocaleDateString()}`}</p>
        </div>
        <div
          className="px-[4px] py-[3px] bg-trasparent text-black hover:text-white hover:bg-blue-500 flex flex-row items-center rounded-lg cursor-pointer"
          onClick={() => {
            if (selectAll || SelectedCards.length > 0) {
              setDisplayAlert(true);
            }
          }}
        >
          <Trash2 size={20} />
        </div>
      </div>
      <div className="w-full h-full overflow-x-auto">
        <Table
          ListCards={ListCards}
          setListCards={setListCards}
          addCard={addCard}
          setAddCard={setAddCard}
          setDeleteCards={setDeleteCards}
          deleteCards={deleteCards}
          setAllSaved={setAllSaved}
          setSelectedAll={setSelectAll}
          setSelectedCards={setSelectedCards}
          selectedAll={selectAll}
          selectedCards={SelectedCards}
          setCounter={setCounter}
          counter={counter}
        />
      </div>
    </div>
  );
};

export default Saisie;
