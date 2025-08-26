import React from "react";

interface TableColumnPropsType {
  numberColumn: number;
  dataColumn: number[];
  name_engin: string;
}

const TableColumn = ({
  numberColumn,
  dataColumn = [],
  name_engin,
}: TableColumnPropsType) => {
  function displayColumn() {
    return dataColumn.map((value, index) => {
      if (index === numberColumn - 1) {
        return (
          <div
            key={index}
            className="w-full col-span-1 h-full px-2 py-1 flex flex-row justify-center items-center border-black border-r-[1px] border-b-[1px]"
          >
            <p className="w-full h-max">{value}</p>
          </div>
        );
      } else {
        return (
          <div
            key={index}
            className="w-full col-span-1 h-full px-2 py-1 flex flex-row justify-center items-center border-black border-r-[1px] border-b-[1px]"
          >
            <p className="w-full h-max">{value}</p>
          </div>
        );
      }
    });
  }

  return (
    <div
      className="w-full h-max grid gap-0 text-black text-[1rem] font-normal"
      style={{
        gridTemplateColumns: `repeat(${numberColumn}, 1fr)`,
      }}
    >
      <div className="w-full col-span-1 h-full px-2 py-1 flex flex-row justify-center items-center border-black border-x-[1px] border-b-[1px]">
        <p className="w-full h-max">{name_engin}</p>
      </div>
      {displayColumn()}
    </div>
  );
};

export default TableColumn;
