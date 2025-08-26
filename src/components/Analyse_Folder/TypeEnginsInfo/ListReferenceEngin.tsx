import React, { useEffect, useState } from "react";
import ColumnListReference from "./ColumnListReference";
import { ObjectType } from "@/constants/CardType";
import axios from "axios";
import { listTypeEngins, typeEngin } from "@/constants/EnginTypeInfo";
import { CardInfo } from "@/constants/CardInfo";

interface typeListReferenceEngin {
  typeEngin: typeEngin;
}

const ListReferenceEngin = ({ typeEngin }: typeListReferenceEngin) => {
  const [listEngins, setListEngins] = useState<ObjectType[]>([]);
  const token = localStorage.getItem("access_item");

  useEffect(() => {
    async function getListEnginInProgress() {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/getInProgressAlertsByTypeEngin/${typeEngin}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        const listEnginPricipales: ObjectType[] = response.data;
        const listEnginToAdd: ObjectType[] = [];
        const listType = listTypeEngins;
        if (listEnginPricipales.length > 0) {
          for (const referenceEngin of listType[typeEngin]) {
            for (const engin of listEnginPricipales) {
              if (engin.engin !== referenceEngin) {
                const alert: ObjectType = {
                  ...CardInfo,
                  duree_arret: "active",
                  engin: referenceEngin,
                };
                listEnginToAdd.push(alert);
                break;
              }
            }
          }
        } else if (listEnginPricipales.length === 0) {
          for (const referenceEngin of listType[typeEngin]) {
            const alert: ObjectType = {
              ...CardInfo,
              engin: referenceEngin,
              duree_arret: "active",
            };
            listEnginToAdd.push(alert);
          }
        }
        if (listEnginToAdd.length > 0) {
          setListEngins([...listEnginPricipales, ...listEnginToAdd]);
        }
      }
    }
    getListEnginInProgress();
  }, []);

  return (
    <div className="w-full h-max flex flex-col gap-[0px]">
      <div className="grid grid-cols-3 w-full h-max text-[1.2rem] text-white font-normal bg-blue-500">
        <div className="w-full h-full px-3 py-2 col-span-1 bg-transparent border-[1px] border-black">
          <p className="w-full h-max text-center">Engin</p>
        </div>
        <div className="w-full h-full px-3 py-2 col-span-1 bg-transparent border-r-[1px] border-y-[1px] border-black">
          <p className="w-full h-max text-center">État</p>
        </div>
        <div className="w-full h-full px-3 py-2 col-span-1 bg-transparent border-r-[1px] border-y-[1px] border-black">
          <p className="w-full h-max text-center">Plus d&apos;info</p>
        </div>
      </div>
      {listEngins.map((alert, i) => {
        return <ColumnListReference key={i} alert={alert} />;
      })}
    </div>
  );
};

export default ListReferenceEngin;
