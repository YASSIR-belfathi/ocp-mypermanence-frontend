import React, { useEffect, useRef, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  BarElement,
  LinearScale,
  Chart as ChartJS,
  Tooltip,
  Title,
  CategoryScale,
  Legend,
} from "chart.js";
import { MountOfYear } from "@/constants/MonthOfyear";
import axios from "axios";
import { MountOfYearNumber } from "@/constants/MonthOfyearNumber";
import { Client, IMessage } from "@stomp/stompjs";
import SockJS from "sockjs-client";

ChartJS.register(
  BarElement,
  LinearScale,
  Tooltip,
  Title,
  CategoryScale,
  Legend
);

const BarChartConfig = () => {
  const [listItemsMonthNumber, setListItemsMonthNumber] =
    useState<MountOfYearNumber>();
  const clientRef = useRef<Client | null>(null);

  const data = {
    labels: [
      "Janvier",
      "Frévier",
      "Mars",
      "Avril",
      "May",
      "Juin",
      "Juillet",
      "Août",
      "Septembre",
      "Octobre",
      "Novembre",
      "Décembre",
    ],
    datasets: [
      {
        label: "nombre d'arrêts camions",
        data: [
          `${listItemsMonthNumber?.JANUARY?.Camions || 0}`,
          `${listItemsMonthNumber?.FEBRUARY?.Camions || 0}`,
          `${listItemsMonthNumber?.MARCH?.Camions || 0}`,
          `${listItemsMonthNumber?.APRIL?.Camions || 0}`,
          `${listItemsMonthNumber?.MAY?.Camions || 0}`,
          `${listItemsMonthNumber?.JUNE?.Camions || 0}`,
          `${listItemsMonthNumber?.JULY?.Camions || 0}`,
          `${listItemsMonthNumber?.AUGUST?.Camions || 0}`,
          `${listItemsMonthNumber?.SEPTEMBER?.Camions || 0}`,
          `${listItemsMonthNumber?.OCTOBOR?.Camions || 0}`,
          `${listItemsMonthNumber?.NOVEMBER?.Camions || 0}`,
          `${listItemsMonthNumber?.DECEMBER?.Camions || 0}`,
        ],
        backgroundColor: "blue",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 10,
      },
      {
        label: "nombre d'arrêts D9",
        data: [
          `${listItemsMonthNumber?.JANUARY?.D9 || 0}`,
          `${listItemsMonthNumber?.FEBRUARY?.D9 || 0}`,
          `${listItemsMonthNumber?.MARCH?.D9 || 0}`,
          `${listItemsMonthNumber?.APRIL?.D9 || 0}`,
          `${listItemsMonthNumber?.MAY?.D9 || 0}`,
          `${listItemsMonthNumber?.JUNE?.D9 || 0}`,
          `${listItemsMonthNumber?.JULY?.D9 || 0}`,
          `${listItemsMonthNumber?.AUGUST?.D9 || 0}`,
          `${listItemsMonthNumber?.SEPTEMBER?.D9 || 0}`,
          `${listItemsMonthNumber?.OCTOBOR?.D9 || 0}`,
          `${listItemsMonthNumber?.NOVEMBER?.D9 || 0}`,
          `${listItemsMonthNumber?.DECEMBER?.D9 || 0}`,
        ],
        backgroundColor: "orange",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 10,
      },
      {
        label: "nombre d'arrêts D11",
        data: [
          `${listItemsMonthNumber?.JANUARY?.D11 || 0}`,
          `${listItemsMonthNumber?.FEBRUARY?.D11 || 0}`,
          `${listItemsMonthNumber?.MARCH?.D11 || 0}`,
          `${listItemsMonthNumber?.APRIL?.D11 || 0}`,
          `${listItemsMonthNumber?.MAY?.D11 || 0}`,
          `${listItemsMonthNumber?.JUNE?.D11 || 0}`,
          `${listItemsMonthNumber?.JULY?.D11 || 0}`,
          `${listItemsMonthNumber?.AUGUST?.D11 || 0}`,
          `${listItemsMonthNumber?.SEPTEMBER?.D11 || 0}`,
          `${listItemsMonthNumber?.OCTOBOR?.D11 || 0}`,
          `${listItemsMonthNumber?.NOVEMBER?.D11 || 0}`,
          `${listItemsMonthNumber?.DECEMBER?.D11 || 0}`,
        ],
        backgroundColor: "red",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 10,
      },
      {
        label: "nombre d'arrêts Chargeuse",
        data: [
          `${listItemsMonthNumber?.JANUARY?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.FEBRUARY?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.MARCH?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.APRIL?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.MAY?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.JUNE?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.JULY?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.AUGUST?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.SEPTEMBER?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.OCTOBOR?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.NOVEMBER?.Chargeuse || 0}`,
          `${listItemsMonthNumber?.DECEMBER?.Chargeuse || 0}`,
        ],
        backgroundColor: "green",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 10,
      },
      {
        label: "nombre d'arrêts Niveleuse",
        data: [
          `${listItemsMonthNumber?.JANUARY?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.FEBRUARY?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.MARCH?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.APRIL?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.MAY?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.JUNE?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.JULY?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.AUGUST?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.SEPTEMBER?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.OCTOBOR?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.NOVEMBER?.Niveleuse || 0}`,
          `${listItemsMonthNumber?.DECEMBER?.Niveleuse || 0}`,
        ],
        backgroundColor: "yellow",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 10,
      },
      {
        label: "nombre d'arrêts Sondeuse",
        data: [
          `${listItemsMonthNumber?.JANUARY?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.FEBRUARY?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.MARCH?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.APRIL?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.MAY?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.JUNE?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.JULY?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.AUGUST?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.SEPTEMBER?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.OCTOBOR?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.NOVEMBER?.Sondeuse || 0}`,
          `${listItemsMonthNumber?.DECEMBER?.Sondeuse || 0}`,
        ],
        backgroundColor: "grey",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 10,
      },
    ],
  };

  const Options = {
    responsive: true,
    plugins: {
      title: {
        position: "top" as const,
        display: true,
        text: "Nombre d'arrêt dans chaque mois",
      },
      legend: {
        position: "bottom" as const,
        display: true,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
  };

  useEffect(() => {
    const token = localStorage.getItem("access_item");
    async function getItemsMounth() {
      const year = new Date().toISOString().split("T")[0].split("-")[0];
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/getAlertBetween/${year}-01-01/${year}-12-30`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (response.status === 200) {
        const listItemsMonth: MountOfYear = response.data;
        const listItemsNumber: MountOfYearNumber = {
          JANUARY: listItemsMonth.JANUARY,
          FEBRUARY: listItemsMonth.FEBRUARY,
          MARCH: listItemsMonth.MARCH,
          APRIL: listItemsMonth.APRIL,
          MAY: listItemsMonth.MAY,
          JUNE: listItemsMonth.JUNE,
          JULY: listItemsMonth.JULY,
          AUGUST: listItemsMonth.AUGUST,
          SEPTEMBER: listItemsMonth.SEPTEMBER,
          OCTOBOR: listItemsMonth.OCTOBOR,
          NOVEMBER: listItemsMonth.NOVEMBER,
          DECEMBER: listItemsMonth.DECEMBER,
        };
        setListItemsMonthNumber(listItemsNumber);
      }
    }
    getItemsMounth();
    const client = new Client({
      webSocketFactory: () => new SockJS(`http://localhost:8082/ws`),
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      onConnect: () => {
        client.subscribe("/topic/getCardsBetweenDate", (msg: IMessage) => {
          console.log("websocket barchart:", msg.body); //to delete
          const listItemsMonth: MountOfYear = JSON.parse(msg.body);
          const listItemsNumber: MountOfYearNumber = {
            JANUARY: listItemsMonth.JANUARY,
            FEBRUARY: listItemsMonth.FEBRUARY,
            MARCH: listItemsMonth.MARCH,
            APRIL: listItemsMonth.APRIL,
            MAY: listItemsMonth.MAY,
            JUNE: listItemsMonth.JUNE,
            JULY: listItemsMonth.JULY,
            AUGUST: listItemsMonth.AUGUST,
            SEPTEMBER: listItemsMonth.SEPTEMBER,
            OCTOBOR: listItemsMonth.OCTOBOR,
            NOVEMBER: listItemsMonth.NOVEMBER,
            DECEMBER: listItemsMonth.DECEMBER,
          };
          setListItemsMonthNumber(listItemsNumber);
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
    <div className="col-span-1 w-full h-[500px] flex flex-row justify-center items-center">
      <Bar data={data} options={Options} className="w-full h-full" />
    </div>
  );
};

export default BarChartConfig;
