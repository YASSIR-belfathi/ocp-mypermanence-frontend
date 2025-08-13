"use client";

import React, { useEffect } from "react";
import { ObjectType } from "@/constants/CardType";
import { CardInfo } from "@/constants/CardInfo";
import Card from "./Card";

interface tableType {
  addCard: boolean;
  setAddCard: React.Dispatch<React.SetStateAction<boolean>>;
  deleteCards: boolean;
  setDeleteCards: React.Dispatch<React.SetStateAction<boolean>>;
  setListCards: React.Dispatch<React.SetStateAction<TypeInfo[]>>;
  ListCards: TypeInfo[];
  setAllSaved: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedAll: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedCards: React.Dispatch<React.SetStateAction<number[]>>;
  selectedAll: boolean;
  selectedCards: number[];
  counter: number;
  setCounter: React.Dispatch<React.SetStateAction<number>>;
}

interface IDCard {
  id_card: number;
}

type TypeInfo = [IDCard, ObjectType];

const Table = ({
  addCard,
  setAddCard,
  deleteCards,
  setDeleteCards,
  setListCards,
  ListCards,
  setAllSaved,
  setSelectedAll,
  setSelectedCards,
  selectedAll,
  selectedCards,
  counter,
  setCounter,
}: tableType) => {
  useEffect(() => {
    if (addCard) {
      setListCards((prev) => [...prev, [{ id_card: counter }, CardInfo]]);
      setCounter((c) => c + 1);
      setAddCard(false);
      setAllSaved(true);
    }
  }, [addCard, setAddCard, counter]);

  useEffect(() => {
    if (deleteCards && selectedAll) {
      setListCards([]);
      setDeleteCards(false);
      setSelectedAll(false);
      setCounter(0);
    } else if (deleteCards && selectedCards.length > 0) {
      setListCards(
        ListCards.filter((card) => !selectedCards.includes(card[0].id_card))
      );
      setDeleteCards(false);
      setSelectedCards([]);
    }
  }, [setDeleteCards, deleteCards, selectedAll, selectedCards, ListCards]);

  return (
    <div className="w-max h-max">
      <div className="grid grid-cols-[auto_repeat(16,_1fr)] w-max h-max">
        <div className="w-max px-4 py-2 h-full bg-green-500 border-y-[1px] border-x-[1px] border-black flex flex-row items-center">
          <div
            className={`w-[20px] h-[20px] ${
              !selectedAll ? "bg-white" : "bg-blue-500"
            } border-none rounded-[50%] cursor-pointer`}
            onClick={() => {
              if (selectedAll) {
                setSelectedAll(false);
              } else {
                setSelectedAll(true);
              }
            }}
          ></div>
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Engins
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Position
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Poste
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Demandeur
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          N/De panne
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          D/D&apos;arrêt
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          H/D&apos;arrêt
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Système
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Type
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Durée(H-Ar)
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Description des pannes
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          Permanencier
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          R/Avise
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          D/sortie
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          H/Sortie
        </div>
        <div className="w-[250px] px-4 py-2 h-max bg-green-500 text-white col-span-1 border-y-[1px] border-r-[1px] border-black">
          R/De sortie
        </div>
      </div>
      {ListCards.map((card_info) => {
        return (
          <Card
            key={card_info[0].id_card}
            id_card={card_info[0].id_card}
            setInfoCard={setListCards}
            setSelectedCards={setSelectedCards}
            InfoCard={ListCards}
          />
        );
      })}
    </div>
  );
};

export default Table;
