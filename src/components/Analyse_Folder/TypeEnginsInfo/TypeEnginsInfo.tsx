import React from "react";
import DescritionEngins from "./DescritionEngins";
import ListReferenceEngin from "./ListReferenceEngin";
import BarChartTypeEngin from "./BarChartTypeEngin";
import PieChartTypeEngin from "./PieChartTypeEngin";
import { typeEngin } from "@/constants/EnginTypeInfo";

interface typeEnginInfo {
  typeEngin: typeEngin;
}

const TypeEnginsInfo = ({ typeEngin }: typeEnginInfo) => {
  return (
    <div className="w-full h-full overflow-auto flex flex-col gap-[50px] px-8 py-4">
      <DescritionEngins typeEngin={typeEngin} />
      <ListReferenceEngin typeEngin={typeEngin} />
      <BarChartTypeEngin typeEngin={typeEngin} />
      <PieChartTypeEngin typeEngin={typeEngin} />
    </div>
  );
};

export default TypeEnginsInfo;
