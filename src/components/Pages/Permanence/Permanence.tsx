"use client";

import EnCours from "@/components/Permanence_Folder/EnCours/EnCours";
import Header from "@/components/common/Header/Header";
import History from "@/components/Permanence_Folder/History/History";
import Menu from "@/components/Permanence_Folder/Menu/Menu";
import Saisie from "@/components/Permanence_Folder/Saisie/Saisie";
import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const Permanence = () => {
  const [content, setContent] = useState<string>("");
  const [allSaved, setAllSaved] = useState<boolean>(false);
  const [displayAlert, setDisplayAlert] = useState<boolean>(false);
  const [page, setPage] = useState<string>("");
  const [online, setOnline] = useState<boolean>(false);
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    if (navigator.onLine) {
      setOnline(true);
    } else {
      setOnline(false);
    }
    const token = localStorage.getItem("access_item");
    const client = new Client({
      webSocketFactory: () =>
        new SockJS(`${process.env.NEXT_PUBLIC_URL_GATEWAY}/ws`),
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onStompError: (frame) => {
        console.log(frame.body);
      },

      onWebSocketError: (frame) => {
        console.log(frame);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate().catch((error) => {
        console.log("there is an error" + error);
      });
    };
  }, []);

  window.addEventListener("offline", () => {
    setOnline(false);
  });
  window.addEventListener("online", () => {
    setOnline(true);
  });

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
            sendData={send}
            sendRealtimeListCards={getListCards}
            sendEnginInfo={sendEnginInfo}
          />
        );
      case "En Cours":
        return <EnCours sendData={send} sendEnginInfo={sendEnginInfo} />;
      case "History":
        return <History enablePoste={true} />;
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
            sendData={send}
            sendRealtimeListCards={getListCards}
            sendEnginInfo={sendEnginInfo}
          />
        );
    }
  }

  const send = () => {
    if (clientRef.current) {
      clientRef.current.publish({
        destination: "/app/getInProgress",
        body: "true",
      });
    }
  };

  const getListCards = () => {
    if (clientRef.current) {
      const year = new Date().toISOString().split("T")[0].split("-")[0];
      clientRef.current.publish({
        destination: `/app/getCardsBetweenDate/${year}-01-01/${year}-12-31`,
        body: "true",
      });
    }
  };

  const sendEnginInfo = () => {
    if (clientRef.current) {
      clientRef.current.publish({
        destination: "/app/getEnginInfo",
        body: "true",
      });
    }
  };
  return (
    <div className="w-full h-full overflow-hidden flex flex-col">
      <div className="w-full h-max">
        <Header title="Permanence" />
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
