"use client";

import EnCours from "@/components/Permanence_Folder/EnCours/EnCours";
import Header from "@/components/Permanence_Folder/Header/Header";
import History from "@/components/Permanence_Folder/History/History";
import Menu from "@/components/Permanence_Folder/Menu/Menu";
import Saisie from "@/components/Permanence_Folder/Saisie/Saisie";
import { useState } from "react";

const Permanence = () => {
  const [content, setContent] = useState<string>("");
  const [allSaved, setAllSaved] = useState<boolean>(false);
  const [displayAlert, setDisplayAlert] = useState<boolean>(false);
  const [page, setPage] = useState<string>("");
  const [online, setOnline] = useState<boolean>(false);

  window.addEventListener("offline", () => {
    setOnline(false);
  }); //make this option in the Content page to update the logo of connection
  window.addEventListener("online", () => {
    setOnline(true);
  }); //make this option in the Content page to update the logo of connection

  function changeContent() {
    switch (content) {
      case "Tableau Saisie":
        return (
          <Saisie
            setAllSaved={setAllSaved}
            displayAlertDelete={displayAlert}
            setDisplayAlertDelete={setDisplayAlert}
            setContent={setContent}
            page={page}
            setPage={setPage}
            online={online}
          />
        );
      case "En Cours":
        return <EnCours />;
      case "History":
        return <History />;
      default:
        return (
          <Saisie
            setAllSaved={setAllSaved}
            displayAlertDelete={displayAlert}
            setDisplayAlertDelete={setDisplayAlert}
            setContent={setContent}
            page={page}
            setPage={setPage}
            online={online}
          />
        );
    }
  }

  return (
    <div className="w-full h-full overflow-hidden flex flex-col">
      <div className="w-full h-max">
        <Header />
      </div>
      <div className="flex flex-row w-full h-full overflow-hidden">
        <Menu
          setContent={setContent}
          allSaved={allSaved}
          setDisplayAlertDelete={setDisplayAlert}
          setPage={setPage}
        />

        {changeContent()}
      </div>
    </div>
  );
};

export default Permanence;
