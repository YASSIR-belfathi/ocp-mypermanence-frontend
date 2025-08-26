import React from "react";
import { ObjectType } from "@/constants/CardType";

interface Choice {
  key: number;
  value: string;
}

interface ChoiceListToggle {
  toggle: boolean;
  setListData: React.Dispatch<React.SetStateAction<TypeInfo[]>>;
  name_field: string;
  list_of_choices: Array<Choice>;
  id: number;
}

interface IDCard {
  id_card: number;
}

type TypeInfo = [IDCard, ObjectType];

const ChoiceList = ({
  id,
  toggle,
  setListData,
  name_field,
  list_of_choices,
}: ChoiceListToggle) => {
  return (
    <div
      className={`${
        !toggle ? "hidden" : "block"
      } z-10 absolute top-[100%] mt-1 right-[0%] w-[100%] max-h-[170px] bg-white overflow-y-auto text-black shadow-[0px_0px_3px_0px_black]`}
    >
      {list_of_choices.map((choice: Choice) => {
        return (
          <li
            key={choice.key}
            className="w-full h-max px-2 py-2 border-b-[1px] border-b-black/50 cursor-pointer hover:bg-black/50 hover:text-white text-[1rem] list-none"
            onClick={() => {
              setListData((prev) =>
                prev.map((card) =>
                  id === card[0].id_card
                    ? [card[0], { ...card[1], [name_field]: choice.value }]
                    : card
                )
              );
            }}
          >
            {choice.value}
          </li>
        );
      })}
    </div>
  );
};

export default ChoiceList;
