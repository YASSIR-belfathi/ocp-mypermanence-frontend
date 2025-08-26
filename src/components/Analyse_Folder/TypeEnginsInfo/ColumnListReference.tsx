import { ObjectType } from "@/constants/CardType";

interface typeColumnListReference {
  alert: ObjectType;
}

const ColumnListReference = ({ alert }: typeColumnListReference) => {
  return (
    <div className="w-full h-max grid-cols-3 grid text-black text-[1.1rem] font-medium bg-transparent">
      <div className="col-span-1 w-full h-full flex flex-row px-4 py-2 items-center border-x-[1px] border-b-[1px] border-black">
        <p className="w-full h-max text-center">{alert.engin}</p>
      </div>
      <div className="col-span-1 w-full h-full flex flex-row items-center px-4 py-2 border-r-[1px] border-b-[1px] border-black">
        <p className="w-full h-max text-center">{alert.duree_arret}</p>
      </div>
      <div className="col-span-1 w-full h-full flex flex-row justify-center items-center px-4 py-2 border-r-[1px] border-b-[1px] border-black">
        <button className="w-max h-max px-6 py-2 rounded-lg text-white bg-green-500 hover:opacity-75 cursor-pointer">
          Information
        </button>
      </div>
    </div>
  );
};

export default ColumnListReference;
