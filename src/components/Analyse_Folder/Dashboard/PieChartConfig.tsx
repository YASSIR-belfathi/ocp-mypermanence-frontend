import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Legend, Tooltip, Title } from "chart.js";
import axios from "axios";

ChartJS.register(ArcElement, Legend, Tooltip, Title);

const PieChartConfig = () => {
  const [ListNombreArret, setListNombreArret] = useState<number[]>([]);
  const token = localStorage.getItem("access_item");

  const data = {
    labels: ["Camions", "D9", "D11", "Niveleuse", "Sondeuse", "Chargeuse"],
    datasets: [
      {
        label: "nombre d'arrêt",
        data: ListNombreArret,
        backgroundColor: ["blue", "orange", "red", "yellow", "grey", "green"],
        borderColor: ["blue", "orange", "red", "yellow", "grey", "green"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "partitionnement des nombres des heures d'arrêts selon le type d'engin",
      },
      legend: {
        display: true,
      },
    },
  };

  useEffect(() => {
    async function getListNombreArret() {
      const actual_year: number = Number(
        new Date().toISOString().split("T")[0].split("-")[0]
      );
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/api/alert/getHeureArret/${actual_year}-01-01/${actual_year}-12-31`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (response.status === 200) {
        const result = {
          Camions: response.data?.Camions ?? 0,
          Niveleuses: response.data?.Niveleuses ?? 0,
          D11: response.data?.D11 ?? 0,
          D9: response.data?.D9 ?? 0,
          Sondeuse: response.data?.Sondeuse ?? 0,
          Chargeuse: response.data?.Chargeuse ?? 0,
          Inconnue: response.data?.Inconnue ?? 0,
        };
        setListNombreArret([
          result.Camions,
          result.D9,
          result.D11,
          result.Niveleuses,
          result.Sondeuse,
          result.Chargeuse,
        ]);
      }
    }
    getListNombreArret();
  }, []);

  return (
    <div className="w-full h-[500px] col-span-1 flex flex-row justify-center items-center">
      <Pie data={data} options={options} className="w-full h-full" />
    </div>
  );
};

export default PieChartConfig;
