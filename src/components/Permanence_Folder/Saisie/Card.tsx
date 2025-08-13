import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import ChoiceList from "./ChoiceList";
import { Engins } from "@/constants/Engins";
import { Type } from "@/constants/Type";
import { NomPanne } from "@/constants/Nom_pannes";
import { Positions } from "@/constants/Poisitions";
import { Postes } from "@/constants/Postes";
import { System } from "@/constants/System";
import { ObjectType } from "@/constants/CardType";

interface CardType {
  id_card: number;
  setSelectedCards: React.Dispatch<React.SetStateAction<number[]>>;
  setInfoCard: React.Dispatch<React.SetStateAction<TypeInfo[]>>;
  InfoCard: TypeInfo[];
}

interface IDCard {
  id_card: number;
}

type TypeInfo = [IDCard, ObjectType];

const Card = ({
  id_card,
  setSelectedCards,
  setInfoCard,
  InfoCard,
}: CardType) => {
  const [listToggle, setListToggle] = useState({
    toggle1: false,
    toggle2: false,
    toggle3: false,
    toggle4: false,
    toggle5: false,
    toggle6: false,
    toggle7: false,
    toggle8: false,
    toggle9: false,
    toggle10: false,
    toggle11: false,
    toggle12: false,
    toggle13: false,
    toggle14: false,
    toggle15: false,
    toggle16: false,
  });

  const [selected, setSelected] = useState<boolean>(false);

  const id: number = id_card;

  useEffect(() => {
    setSelectedCards((prev) => {
      if (selected) {
        return [...prev, id];
      } else {
        return prev.filter((card_id) => card_id !== id);
      }
    });
  }, [setSelectedCards, selected, id]);

  const listEngins = Engins.map((engin, i) => {
    return {
      key: i,
      value: engin,
    };
  });

  const NomPannes = NomPanne.map((panne, i) => {
    return {
      key: i,
      value: panne,
    };
  });

  const TypePanne = Type.map((type, i) => {
    return {
      key: i,
      value: type,
    };
  });

  const positions = Positions.map((position, i) => {
    return {
      key: i,
      value: position,
    };
  });

  const postes = Postes.map((poste, i) => {
    return {
      key: i,
      value: poste,
    };
  });

  const system = System.map((content, i) => {
    return {
      key: i,
      value: content,
    };
  });

  console.log(InfoCard);

  return (
    <div className="grid grid-cols-[auto_repeat(16,_1fr)] w-max h-max">
      <div className="w-max px-4 py-2 h-full bg-trasparent border-b-[1px] border-x-[1px] border-black flex flex-row items-center">
        <div
          className={`w-[20px] h-[20px] ${
            selected ? "bg-blue-500" : "bg-white"
          } border-none rounded-[50%] cursor-pointer`}
          onClick={() => {
            if (selected) {
              setSelected(false);
            } else {
              setSelected(true);
            }
          }}
        ></div>
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InfoCard.filter((card) => card[0].id_card === id)[0][1].engin}
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle1) {
              setListToggle({ ...listToggle, toggle1: false });
            } else {
              setListToggle({ ...listToggle, toggle1: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={listEngins}
          setListData={setInfoCard}
          toggle={listToggle.toggle1}
          name_field="engin"
          id={id}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].position
          }
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle2) {
              setListToggle({ ...listToggle, toggle2: false });
            } else {
              setListToggle({ ...listToggle, toggle2: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={positions}
          setListData={setInfoCard}
          toggle={listToggle.toggle2}
          name_field="position"
          id={id}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InfoCard.filter((card) => card[0].id_card === id)[0][1].poste}
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle3) {
              setListToggle({ ...listToggle, toggle3: false });
            } else {
              setListToggle({ ...listToggle, toggle3: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={postes}
          setListData={setInfoCard}
          toggle={listToggle.toggle3}
          name_field="poste"
          id={id}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].demandeur
          }
          onChange={(e) => {
            const value = e.currentTarget.value;
            setInfoCard((prev) =>
              prev.map((card) =>
                id === card[0].id_card
                  ? [card[0], { ...card[1], demandeur: value }]
                  : card
              )
            );
          }}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].nom_panne
          }
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle5) {
              setListToggle({ ...listToggle, toggle5: false });
            } else {
              setListToggle({ ...listToggle, toggle5: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={NomPannes}
          setListData={setInfoCard}
          toggle={listToggle.toggle5}
          name_field="nom_panne"
          id={id}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].date_arret
          }
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].heure_arret
          }
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].systeme
          }
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle8) {
              setListToggle({ ...listToggle, toggle8: false });
            } else {
              setListToggle({ ...listToggle, toggle8: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={system}
          setListData={setInfoCard}
          toggle={listToggle.toggle8}
          name_field="systeme"
          id={id}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={InfoCard.filter((card) => card[0].id_card === id)[0][1].type}
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle9) {
              setListToggle({ ...listToggle, toggle9: false });
            } else {
              setListToggle({ ...listToggle, toggle9: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={TypePanne}
          setListData={setInfoCard}
          toggle={listToggle.toggle9}
          name_field="type"
          id={id}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].duree_arret
          }
        />
        <IoIosArrowDown
          size={20}
          className="text-black"
          onClick={() => {
            if (listToggle.toggle10) {
              setListToggle({ ...listToggle, toggle10: false });
            } else {
              setListToggle({ ...listToggle, toggle10: true });
            }
          }}
        />
        <ChoiceList
          list_of_choices={[
            {
              key: Date.now(),
              value: "bonjour",
            },
          ]}
          setListData={setInfoCard}
          toggle={listToggle.toggle10}
          name_field="duree_arret"
          id={id}
        />
      </div>
      <div className="w-[250px] px-4 py-2 h-max bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <textarea
          className="w-full h-max text-black border-none outline-none resize-none"
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1]
              .description_pannes
          }
          onChange={(e) => {
            const value = e.currentTarget.value;
            setInfoCard((prev) =>
              prev.map((card) =>
                id === card[0].id_card
                  ? [card[0], { ...card[1], description_pannes: value }]
                  : card
              )
            );
          }}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].permanencier
          }
          onChange={(e) => {
            const value = e.currentTarget.value;
            setInfoCard((prev) =>
              prev.map((card) =>
                id === card[0].id_card
                  ? [card[0], { ...card[1], permanencier: value }]
                  : card
              )
            );
          }}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].retour_avise
          }
          onChange={(e) => {
            const value = e.currentTarget.value;
            setInfoCard((prev) =>
              prev.map((card) =>
                id === card[0].id_card
                  ? [card[0], { ...card[1], retour_avise: value }]
                  : card
              )
            );
          }}
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].date_sortie
          }
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          readOnly
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1].heure_sortie
          }
        />
      </div>
      <div className="relative items-center flex flex-row justify-between w-[250px] px-4 py-2 h-full bg-transparent text-white col-span-1 border-b-[1px] border-r-[1px] border-black">
        <input
          type="text"
          className="w-full h-max text-black border-none outline-none"
          value={
            InfoCard.filter((card) => card[0].id_card === id)[0][1]
              .retour_sortie
          }
          onChange={(e) => {
            const value = e.currentTarget.value;
            setInfoCard((prev) =>
              prev.map((card) =>
                id === card[0].id_card
                  ? [card[0], { ...card[1], retour_sortie: value }]
                  : card
              )
            );
          }}
        />
      </div>
    </div>
  );
};

export default Card;
