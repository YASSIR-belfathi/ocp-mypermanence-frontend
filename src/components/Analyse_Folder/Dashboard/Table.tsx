import React, { useEffect, useRef, useState } from "react";
import CardTable from "./CardTable";
import { CardInfoDB } from "@/constants/CardInfoDB";
import axios from "axios";
import { Client, IMessage } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const Table = () => {
  const [listCardInProgress, setListCardInProgress] = useState<CardInfoDB[]>(
    []
  );
  const clientRef = useRef<null | Client>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_item");
    async function getInProgressCards() {
      const response = await axios.get(
        "http://localhost:8082/api/alert/getInProgressCards",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (response.status === 200) {
        setListCardInProgress(response.data);
      }
    }
    getInProgressCards();

    const client = new Client({
      webSocketFactory: () =>
        new SockJS(`${process.env.NEXT_PUBLIC_URL_GATEWAY}/ws`),
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onConnect: () => {
        client.subscribe("/topic/getInProgress", (msg: IMessage) => {
          setListCardInProgress(JSON.parse(msg.body));
        });
      },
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
        console.log("there is an error here", error);
      });
    };
  }, []);

  return (
    <div className="w-full h-max flex flex-col gap-[0px] bg-transparent">
      <div className="w-full grid gap-[0px] grid-cols-4 min-h-[40px] max-h-max text-white bg-green-500 text-[1.2rem]">
        <div className="col-span-1 w-full h-full px-4 py-2 border-[black] border-[1px]">
          <p className="w-full h-max text-start">Engin</p>
        </div>
        <div className="col-span-1 w-full h-full px-4 py-2 border-[black] border-y-[1px] border-r-[1px]">
          <p className="w-full h-max text-start">Etat</p>
        </div>
        <div className="col-span-1 w-full h-full px-4 py-2 border-[black] border-y-[1px] border-r-[1px]">
          <p className="w-full h-max text-start">date arrêt</p>
        </div>
        <div className="col-span-1 w-full h-full px-4 py-2 border-[black] border-y-[1px] border-r-[1px]">
          <p className="w-full h-max text-start">heure arrêt</p>
        </div>
      </div>
      {listCardInProgress.map((card, i) => {
        return (
          <CardTable
            key={i}
            Engin={card.engin}
            Etat={card.duree_arret}
            date_arret={card.date_arret}
            heure_arret={card.heure_arret}
          />
        );
      })}
    </div>
  );
};

export default Table;
