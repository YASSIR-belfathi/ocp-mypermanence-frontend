import React, { useEffect, useState } from "react";
import TableHistory from "@/components/Permanence_Folder/History/TableHistory";
import axios from "axios";
import { ObjectType } from "@/constants/CardType";
import { Filter } from "@deemlol/next-icons";
import FiltrePage from "./FiltrePage";
import { Download } from "@deemlol/next-icons";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

interface HistoryPropsType {
  enablePoste: boolean;
}

const History = ({ enablePoste }: HistoryPropsType) => {
  const [listHistoryCards, setListHistoryCards] = useState<ObjectType[]>([]);
  const [displayFilter, setDisplayFilter] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem("access_item");
    async function fetchHistory() {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/getAllAlerts`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );
      if (response.status === 200) {
        setListHistoryCards(response.data);
      }
    }
    fetchHistory();
  }, []);

  async function downloadExcelFile() {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("example");

    const header = Object.keys(listHistoryCards[0]);
    worksheet.addRow(header);

    listHistoryCards.forEach((obj) => {
      worksheet.addRow(Object.values(obj));
    });

    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), "excel.xlsx");
  }

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col">
      <div
        className={`z-1 ${
          displayFilter ? "block" : "hidden"
        } absolute w-full h-full bg-black/50 flex flex-row justify-center items-center`}
      >
        <FiltrePage
          DisplayFilter={displayFilter}
          setDisplayFilter={setDisplayFilter}
        />
      </div>
      <div className="w-full h-max flex flex-row px-8 py-4 justify-between items-center border-b-[1px] border-black">
        <div className="w-max h-max text-black text-[2rem]">
          <p>Historique:</p>
        </div>
        <div
          className={`${
            enablePoste ? "block" : "hidden"
          } w-max h-max text-[1rem] px-[25px] py-[5px] rounded-4xl border-none bg-[blue] text-white cursor-pointer`}
        >
          <p>Poste 1</p>
        </div>
        <div className="w-max h-max flex flex-row gap-[20px] items-center">
          <div
            className="flex flex-row items-center w-full h-full px-[10px] py-[4px] border-[1px] border-black rounded-4xl gap-[10px] hover:bg-blue-500 hover:border-none hover:px-[11px] hover:py-[5px] cursor-pointer text-black hover:text-white"
            onClick={() => {
              downloadExcelFile();
            }}
          >
            <Download size={20} />
            <p>Télécharger</p>
          </div>
          <div
            className=" flex flex-row items-center cursor-pointer w-max h-max px-[10px] p-[4px] gap-[10px] rounded-4xl text-black hover:text-white bg-transparent hover:bg-blue-500 border-black border-[1px] hover:border-none hover:px-[11px] hover:py-[5px]"
            onClick={() => {
              if (displayFilter) {
                setDisplayFilter(false);
              } else {
                setDisplayFilter(true);
              }
            }}
          >
            <Filter size={20} />
            <p className="text-[1.115rem]">Filter</p>
          </div>
        </div>
      </div>
      <div className="w-full h-max px-8 py-4"></div>
      <div className="w-full h-full overflow-x-scroll">
        <TableHistory listHistoryCards={listHistoryCards} />
      </div>
    </div>
  );
};

export default History;
