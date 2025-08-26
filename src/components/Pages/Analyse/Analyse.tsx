"use client";

import React, { useState } from "react";
import Header from "@/components/common/Header/Header";
import Menu from "@/components/Analyse_Folder/Menu/Menu";
import Dashboard from "@/components/Analyse_Folder/Dashboard/Dashboard";
import Engins from "@/components/Analyse_Folder/Engins/Engins";
import Calcul from "@/components/Analyse_Folder/Calcul/Calcul";
import History from "@/components/Permanence_Folder/History/History";
import EnginInfo from "@/components/Analyse_Folder/TypeEnginsInfo/TypeEnginsInfo";
import { typeEngin } from "@/constants/EnginTypeInfo";

const Analyse = () => {
  const [content, setContent] = useState<string>("");
  const [typeEngin, setTypeEngin] = useState<typeEngin>("Camions");

  function changeContent() {
    switch (content) {
      case "Dashboard":
        return <Dashboard />;
      case "Engins":
        return (
          <Engins setContenEnginInfo={setContent} setTypeEngin={setTypeEngin} />
        );
      case "Calcul":
        return <Calcul />;
      case "History":
        return <History enablePoste={false} />;
      case "EnginInfo":
        return <EnginInfo typeEngin={typeEngin} />;
      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="w-full h-full overflow-hidden flex flex-col">
      <Header title="Analyse" />
      <div className="w-full h-full flex flex-row overflow-hidden">
        <Menu setContent={setContent} />
        {changeContent()}
      </div>
    </div>
  );
};

export default Analyse;
