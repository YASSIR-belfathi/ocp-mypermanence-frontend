import React from "react";
import { X } from "@deemlol/next-icons";
import { MdOutlineCleaningServices } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";

interface FilterPropsType {
  DisplayFilter: boolean;
  setDisplayFilter: React.Dispatch<React.SetStateAction<boolean>>;
}

const FiltrePage = ({ DisplayFilter, setDisplayFilter }: FilterPropsType) => {
  return (
    <div className="z-1 w-[400px] h-max max-h-[500px] flex flex-col gap-[30px] items-center bg-[#D9D9D9] py-2 px-6 rounded-lg">
      <div className="w-full h-max relative">
        <p className="w-full h-max text-black text-center text-[1.5rem] font-medium">
          Filtre
        </p>
        <div className="w-full h-full absolute top-0 right-0 bg-transparent flex flex-row justify-end items-center">
          <X
            size={20}
            className="cursor-pointer hover:text-red-500"
            onClick={() => {
              if (DisplayFilter) {
                setDisplayFilter(false);
              }
            }}
          />
        </div>
      </div>
      <div className="w-full h-full overflow-y-auto flex flex-col gap-[10px]">
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>Engin</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>Position</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>Poste</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>Nom du Panne</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>date d&apos;arret</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>Système</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
        <div className="w-full h-max flex flex-col gap-[3px]">
          <div className="w-full h-full text-black text-[1.2rem] font-medium">
            <p>Type</p>
          </div>
          <div className="w-full h-max flex flex-row gap-[5px] items-center">
            <div className="w-full h-max bg-white flex flex-row items-center border-none rounded-lg px-2 py-[2px]">
              <input
                type="text"
                placeholder=".........."
                readOnly
                className="w-full h-[40px] text-black placeholder:text-black/50 bg-white rounded-lg border-none outline-none"
              />
              <div className="w-max h-max text-black hover:text-blue-500 cursor-pointer">
                <IoIosArrowDown size={20} />
              </div>
            </div>
            <div className="w-max h-full px-2 py-2 flex flex-row items-center rounded-lg bg-transparent text-black border-none hover:bg-red-500 hover:text-white cursor-pointer">
              <MdOutlineCleaningServices size={20} />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-max flex flex-row justify-center">
        <button className="w-max h-max px-6 py-1 rounded-xl bg-blue-500 text-white text-[1rem] cursor-pointer">
          Appliquer
        </button>
      </div>
    </div>
  );
};

export default FiltrePage;
