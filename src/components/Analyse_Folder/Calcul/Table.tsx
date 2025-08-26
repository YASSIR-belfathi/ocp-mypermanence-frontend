import React, { useEffect, useState } from "react";
import TableColumn from "./TableColumn";

interface TablePropsType {
  typeCalcul: string;
  data: Record<string, number[]>;
  switchRow: boolean;
  setSwitchRow: React.Dispatch<React.SetStateAction<boolean>>;
}

const Table = ({
  typeCalcul,
  data,
  switchRow,
  setSwitchRow,
}: TablePropsType) => {
  const mtbfRow = ["Engin", "heures d'arrêt", "MTBF"];
  const mttrRow = ["Engin", "heure d'arrêt", "nombre des arrêt", "MTTR"];
  const disponibilityRow = [
    "Engin",
    "nombre des arrêt",
    "MTBF",
    "MTTR",
    "Disponibilité",
  ];
  const indicateur_performanceRow = [
    "Engin",
    "disponibilité",
    "MTBF%",
    "indicateur de performance",
  ];

  const [choice, setChoice] = useState<string[]>([]);
  const [numbreColumns, setNumberColumns] = useState<number>(0);
  const listKeysData: string[] = Object.keys(data);

  useEffect(() => {
    if (switchRow) {
      switch (typeCalcul) {
        case "MTBF":
          setChoice(mtbfRow);
          break;
        case "MTTR":
          setChoice(mttrRow);
          break;
        case "Disponibilité":
          setChoice(disponibilityRow);
          break;
        case "indicateur_performance":
          setChoice(indicateur_performanceRow);
          break;
      }
      setSwitchRow(false);
    }
  }, [typeCalcul, switchRow]);

  useEffect(() => {
    setNumberColumns(choice.length);
  }, [choice]);

  function displayHeaderColumn() {
    return choice.map((value, index) => {
      if (index === 0) {
        return (
          <div
            className="bg-green-500 col-span-1 w-full h-full flex flex-row justify-start items-center px-2 p-1"
            key={index}
            style={{
              borderWidth: "1px",
              borderColor: "black",
            }}
          >
            <p className="w-full h-max text-center">{value}</p>
          </div>
        );
      } else if (index === numbreColumns - 1) {
        return (
          <div
            className="bg-green-500 col-span-1 w-full h-full flex flex-row justify-start items-center px-2 p-1"
            key={index}
            style={{
              borderColor: "black",
              borderWidth: "1px 1px 1px 0px",
            }}
          >
            <p className="w-full h-max text-center">{value}</p>
          </div>
        );
      } else {
        return (
          <div
            className=" bg-green-500 col-span-1 w-full h-full flex flex-row justify-start items-center px-2 p-1"
            key={index}
            style={{
              borderColor: "black",
              borderWidth: "1px 1px 1px 0px",
            }}
          >
            <p className="w-full h-max text-center">{value}</p>
          </div>
        );
      }
    });
  }

  function displayRowData() {
    const listRow = [];
    let index = 0;
    for (const key of listKeysData) {
      listRow.push(
        <TableColumn
          name_engin={key}
          numberColumn={numbreColumns}
          dataColumn={data[key]}
          key={index}
        />
      );
      index += 1;
    }
    return listRow;
  }

  return (
    <div className="w-full h-max flex flex-col gap-0 bg-transparent">
      <div
        className="w-full h-max grid gap-0 text-white text-[1.2rem] font-semibold"
        style={{
          gridTemplateColumns: `repeat(${numbreColumns}, minmax(0,1fr))`,
        }}
      >
        {displayHeaderColumn()}
      </div>
      {displayRowData()}
    </div>
  );
};

export default Table;
