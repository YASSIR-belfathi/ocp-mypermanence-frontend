import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LinearScale,
  Title,
  Legend,
  Tooltip,
  BarElement,
  CategoryScale,
} from "chart.js";
import axios from "axios";

ChartJS.register(
  CategoryScale,
  LinearScale,
  Title,
  Legend,
  Tooltip,
  BarElement
);

type responseObject = Record<string, number>;

interface BarchartTypeEnginObject {
  typeEngin: string;
}

interface Dataset {
  label: string;
  data: number[];
  backgroundColor: string[];
  borderColor?: string[];
  borderWidth?: number;
}

const BarChartTypeEngin = ({ typeEngin }: BarchartTypeEnginObject) => {
  const [listEngin, setListEngin] = useState<responseObject>({});
  const token = localStorage.getItem("access_item");
  const [datasetsInfo, setDatasetsInfo] = useState<Dataset[]>([]);

  useEffect(() => {
    async function getListEngin() {
      const year = Number(new Date().toISOString().split("T")[0].split("-")[0]);
      const response = await axios.get(
        `http://localhost:8082/api/alert/getTimeInProgessEnginBytype/${year}-01-01/${year}-12-31/${typeEngin}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.status === 200) {
        setListEngin(response.data);
      }
    }

    getListEngin();
  }, []);

  function createListColors(size: number) {
    const colors = [];
    for (let i = 0; i < size; i++) {
      const r = Math.floor(Math.random() * 255);
      const g = Math.floor(Math.random() * 255);
      const b = Math.floor(Math.random() * 255);
      colors.push(`rgba(${r}, ${g}, ${b}, 1)`);
    }
    return colors;
  }

  useEffect(() => {
    const values = Object.values(listEngin);
    const colors = createListColors(values.length);
    const data = [
      {
        label: "heure d'arrêt",
        data: values,
        backgroundColor: colors,
        borderWidth: 1,
        borderColor: colors,
      },
    ];
    setDatasetsInfo(data);
  }, [listEngin]);

  const data = {
    labels: Object.keys(listEngin),
    datasets: datasetsInfo,
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        text: `nombre des arrêt des ${typeEngin}`,
        position: "top" as const,
        display: true,
      },
      legend: {
        display: false,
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

  return <Bar data={data} options={options} />;
};

export default BarChartTypeEngin;
