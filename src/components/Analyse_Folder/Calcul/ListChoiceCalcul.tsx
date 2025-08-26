import React from "react";

interface typeDisplay {
  listChoiceEngin: boolean;
  listChoiceMetrics: boolean;
}

interface typeData {
  type_engin: string;
  start_date: string;
  end_date: string;
  type_calculs: string;
}

interface typeChoice {
  choices: string[];
  display: boolean;
  setDisplay: React.Dispatch<React.SetStateAction<typeDisplay>>;
  setValue: React.Dispatch<React.SetStateAction<typeData>>;
  nameField: string;
  nameDisplayField: string;
}

const ListChoiceCalcul = ({
  choices,
  display,
  setDisplay,
  setValue,
  nameField,
  nameDisplayField,
}: typeChoice) => {
  return (
    <div
      className={`${
        display ? "flex" : "hidden"
      } w-full max-h-[150px] bg-white text-black overflow-auto absolute top-[100%] mt-1 flex-col gap-0 text-[1rem]`}
    >
      {choices.map((choice, index) => {
        return (
          <li
            key={index}
            className="list-none w-full h-max px-2 py-1 border-b-[1px] border-black/50 bg-transparent cursor-pointer hover:bg-black/50 hover:text-white"
            onClick={() => {
              setValue((prev) => {
                return { ...prev, [nameField]: choice };
              });
              setDisplay((prev) => {
                return { ...prev, [nameDisplayField]: false };
              });
            }}
          >
            {choice}
          </li>
        );
      })}
    </div>
  );
};

export default ListChoiceCalcul;
