import React, { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import ListChoiceCalcul from "./ListChoiceCalcul";
import axios from "axios";
import Table from "./Table";
import ChartPareto from "./ChartPareto";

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

type responseApi = Record<string, number[]>;

const Calcul = () => {
  const listEngins: string[] = [
    "Camions",
    "D9",
    "D11",
    "Chargeuse",
    "Niveleuses",
    "Sondeuse",
  ];
  const [display, setDisplay] = useState<typeDisplay>({
    listChoiceEngin: false,
    listChoiceMetrics: false,
  });

  const [data, setData] = useState<typeData>({
    type_engin: "",
    start_date: "",
    end_date: "",
    type_calculs: "",
  });

  const listTypeCalcul: string[] = [
    "MTBF",
    "MTTR",
    "Disponibilité",
    "indicateur_performance",
  ];

  const token = localStorage.getItem("access_item");

  const [table, setTable] = useState<React.JSX.Element>();

  const [BarChart, setBarChart] = useState<React.JSX.Element>();

  const [dataResponse, setDataResponse] = useState<responseApi>({});

  const [switchRow, setSwitchRow] = useState<boolean>(false);

  const [switchValue, setSwitchValue] = useState<boolean>(false);

  async function getResultCalcul() {
    if (
      data.type_calculs.trim() &&
      data.end_date &&
      data.start_date &&
      data.type_engin
    ) {
      let choice: string = "";
      switch (data.type_calculs) {
        case "MTBF":
          choice = "calculMTBF";
          break;
        case "MTTR":
          choice = "calculMTTR";
          break;
        case "Disponibilité":
          choice = "calculDiponibility";
          break;
        case "indicateur_performance":
          choice = "calculIndicateurPerformance";
          break;
      }
      if (choice.trim()) {
        const response = await axios.get(
          `http://localhost:8082/api/alert/${choice}/${data.start_date}/${data.end_date}/${data.type_engin}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 200) {
          setDataResponse(response.data);
        }
      } else {
        return;
      }
    } else {
      return;
    }
  }

  useEffect(() => {
    if (Object.keys(dataResponse).length > 0) {
      setTable(
        <Table
          typeCalcul={data.type_calculs}
          data={dataResponse}
          switchRow={switchRow}
          setSwitchRow={setSwitchRow}
        />
      );

      setBarChart(
        <ChartPareto
          typeCalcul={data.type_calculs}
          data={dataResponse}
          setSwitchValue={setSwitchValue}
          switchValue={switchValue}
        />
      );
    }
  }, [dataResponse, data.type_calculs, switchRow, switchValue]);

  return (
    <div className="w-full h-full overflow-auto flex flex-col gap-[50px] px-8 py-4">
      <div className="w-full h-max flex flex-row justify-start text-black">
        <p className="w-max h-max text-[2rem] font-bold">Calcule</p>
      </div>
      <div className="w-full h-max flex flex-col gap-[20px] bg-blue-500 text-white px-4 py-2 rounded-lg">
        <div className="w-full h-max flex flex-row justify-center text-[1.5rem] font-semibold">
          <p className="w-max h-max">Réglage</p>
        </div>
        <div className="grid grid-cols-4 w-full h-max gap-[50px] text-black">
          <div className="relative col-span-1 w-full h-max">
            <input
              readOnly
              type="text"
              placeholder="Type Engin"
              value={data.type_engin}
              className="w-full h-[40px] px-2 py-1 outline-none border-none bg-white/50"
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-row justify-end items-center px-2">
              <IoIosArrowDown
                size={20}
                className="text-black hover:text-white cursor-pointer"
                onClick={() => {
                  setDisplay({
                    ...display,
                    listChoiceEngin: !display.listChoiceEngin,
                  });
                }}
              />
            </div>
            <ListChoiceCalcul
              choices={listEngins}
              display={display.listChoiceEngin}
              setDisplay={setDisplay}
              setValue={setData}
              nameField="type_engin"
              nameDisplayField="listChoiceEngin"
            />
          </div>
          <div className="col-span-1 w-full h-max">
            <input
              type="date"
              className="w-full h-[40px] px-2 py-1 outline-none border-none bg-white/50"
              onChange={(e) => {
                setData({ ...data, start_date: e.currentTarget.value });
              }}
            />
          </div>
          <div className="col-span-1 w-full h-max">
            <input
              type="date"
              className="w-full h-[40px] px-2 py-1 outline-none border-none bg-white/50"
              onChange={(e) => {
                setData({ ...data, end_date: e.currentTarget.value });
              }}
            />
          </div>
          <div className="relative col-span-1 w-full h-max">
            <input
              readOnly
              type="text"
              placeholder="Type Calcul"
              value={data.type_calculs}
              className="w-full h-[40px] px-2 py-1 outline-none border-none bg-white/50"
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-row justify-end items-center px-2">
              <IoIosArrowDown
                size={20}
                className="text-black hover:text-white cursor-pointer"
                onClick={() => {
                  setDisplay({
                    ...display,
                    listChoiceMetrics: !display.listChoiceMetrics,
                  });
                }}
              />
            </div>
            <ListChoiceCalcul
              choices={listTypeCalcul}
              display={display.listChoiceMetrics}
              setDisplay={setDisplay}
              setValue={setData}
              nameField="type_calculs"
              nameDisplayField="listChoiceMetrics"
            />
          </div>
        </div>
        <div className="w-full h-max flex flex-row justify-center">
          <button
            className="w-max h-max px-6 py-1 rounded-lg text-white hover:opacity-80 cursor-pointer bg-green-500 text-[1.2rem]"
            onClick={() => {
              getResultCalcul();
              setSwitchRow(true);
              setSwitchValue(true);
            }}
          >
            Calculer
          </button>
        </div>
      </div>
      {table}
      {BarChart}
    </div>
  );
};

export default Calcul;
