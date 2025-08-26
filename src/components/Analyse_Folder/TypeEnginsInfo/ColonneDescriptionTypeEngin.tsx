import React from "react";

const ColonneDescriptionTypeEngin = () => {
  return (
    <div className="w-full h-max grid grid-cols-3 bg-transparent text-black text-[1.1rem] font-medium">
      <div className="col-span-1 w-full h-full border-x-[1px] border-b-[1px] border-black px-4 py-2">
        <p className="w-full h-max text-center">Caterpillar</p>
      </div>
      <div className="col-span-1 w-full h-full border-r-[1px] border-b-[1px] border-black px-4 py-2">
        <p className="w-full h-max text-center">C32</p>
      </div>
      <div className="col-span-1 w-full h-full border-r-[1px] border-b-[1px] border-black px-4 py-2">
        <p className="w-full h-max text-center">12</p>
      </div>
    </div>
  );
};

export default ColonneDescriptionTypeEngin;
