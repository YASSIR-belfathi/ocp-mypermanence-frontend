import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import axios from "axios";
import { System } from "@/constants/System";

ChartJS.register(
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

type responseObject = Record<string, number>;

interface DataSet {
  label: string;
  data: number[];
  backgroundColor?: string[];
  borderColor?: string[];
  borderWidth?: number;
}

interface PieChartPropsType {
  typeEngin: string;
}

const PieChartTypeEngin = ({ typeEngin }: PieChartPropsType) => {
  const token = localStorage.getItem("access_item");
  const [listSystem, setListSystem] = useState<responseObject>({});
  const [datasetInfo, setDataSetInfo] = useState<DataSet[]>([
    {
      label: "",
      data: [],
      backgroundColor: [],
      borderColor: [],
      borderWidth: 0,
    },
  ]);

  useEffect(() => {
    async function getTimeSystem() {
      const response = await axios.get(
        `http://localhost:8082/api/alert/getTimeSystemEngin/2025-01-01/2025-12-31/${typeEngin}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        setListSystem(response.data);
      }
    }
    getTimeSystem();
  }, []);

  function createColors(size: number) {
    const colors = [];
    for (let i = 0; i < size; i++) {
      const r = Math.floor(Math.random() * 255);
      const g = Math.floor(Math.random() * 255);
      const b = Math.floor(Math.random() * 255);
      colors.push(`rgba(${r}, ${g},${b},1)`);
    }
    return colors;
  }

  useEffect(() => {
    const values = Object.values(listSystem);
    const colors = createColors(values.length);
    const data: DataSet[] = [
      {
        label: "heure arrêt",
        data: values,
        backgroundColor: colors,
        borderColor: colors,
        borderWidth: 1,
      },
    ];
    setDataSetInfo(data);
  }, [listSystem]);

  const data = {
    labels: System,
    datasets: datasetInfo,
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        text: "consommation des types en heure d'arrêt",
        display: true,
        position: "top" as const,
      },
      legend: {
        display: true,
        position: "bottom" as const,
      },
    },
  };

  return (
    <div className="w-full h-[500px] flex flex-row justify-center items-center">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChartTypeEngin;
