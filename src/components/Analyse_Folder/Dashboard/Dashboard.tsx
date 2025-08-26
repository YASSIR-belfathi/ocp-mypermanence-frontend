"use client";

import React, { useEffect, useRef, useState } from "react";
import CardEngin from "./CardEngin";
import BarChartConfig from "./BarChartConfig";
import PieChartConfig from "./PieChartConfig";
import Table from "./Table";
import axios from "axios";
import { listEnginInfo } from "@/constants/listEnginInfo";
import { Client, IMessage } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const Dashboard = () => {
  const token = localStorage.getItem("access_item");
  const [ListEnginsInfo, setListEnginsInfo] = useState<listEnginInfo>();
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    async function getEnginsInfo() {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/getListEnginNumber`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (response.status === 200) {
        setListEnginsInfo(response.data);
      }
    }
    getEnginsInfo();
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
        client.subscribe("/topic/getEnginInfo", (msg: IMessage) => {
          setListEnginsInfo(JSON.parse(msg.body));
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
    <div className="w-full h-full flex flex-col bg-transparent overflow-y-auto">
      <div className="w-full h-max px-8 py-4 flex flex-row justify-start text-black">
        <p className="w-max h-max text-[2rem] font-bold">Dashboard</p>
      </div>
      <div className="w-full h-max flex flex-col gap-[30px] px-8 py-4">
        <div className="w-full h-max grid md:grid-cols-3 grid-cols-1 gap-[20px]">
          <CardEngin
            name="D11"
            disponibility={ListEnginsInfo?.D11[0] ?? 0}
            arret={ListEnginsInfo?.D11[1] ?? 0}
          />
          <CardEngin
            name="D9"
            disponibility={ListEnginsInfo?.D9[0] ?? 0}
            arret={ListEnginsInfo?.D9[1] ?? 0}
          />
          <CardEngin
            name="Chargeuse"
            disponibility={ListEnginsInfo?.Chargeuse[0] ?? 0}
            arret={ListEnginsInfo?.Chargeuse[1] ?? 0}
          />
          <CardEngin
            name="Camions"
            disponibility={ListEnginsInfo?.Camions[0] ?? 0}
            arret={ListEnginsInfo?.Camions[1] ?? 0}
          />
          <CardEngin
            name="Sondeuses"
            disponibility={ListEnginsInfo?.Sondeuse[0] ?? 0}
            arret={ListEnginsInfo?.Sondeuse[1] ?? 0}
          />
          <CardEngin
            name="Niveleuses"
            disponibility={ListEnginsInfo?.Niveleuses[0] ?? 0}
            arret={ListEnginsInfo?.Niveleuses[1] ?? 0}
          />
        </div>
        <div className="w-full h-max grid grid-cols-1 gap-[50px] bg-transparent px-8 py-4">
          <BarChartConfig />
          <PieChartConfig />
        </div>
      </div>
      <div className="w-full h-max px-8 py-4">
        <Table />
      </div>
    </div>
  );
};

export default Dashboard;
