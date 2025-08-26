import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  BarElement,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  BarElement,
  LinearScale,
  Tooltip,
  Legend,
  Title
);

interface ParetoBarChartPropsType {
  data: Record<string, number[]>;
  typeCalcul: string;
  setSwitchValue: React.Dispatch<React.SetStateAction<boolean>>;
  switchValue: boolean;
}

const ChartPareto = ({
  data,
  typeCalcul,
  setSwitchValue,
  switchValue,
}: ParetoBarChartPropsType) => {
  const [index, setIndex] = useState<number>(0);
  const [type, setType] = useState<string>("");

  useEffect(() => {
    if (switchValue) {
      setType(typeCalcul);
    }
  }, [typeCalcul, switchValue]);

  useEffect(() => {
    if (switchValue) {
      switch (type) {
        case "MTBF":
          setIndex(1);
          break;
        case "MTTR":
          setIndex(2);
          break;
        case "Disponibilité":
          setIndex(3);
          break;
        case "indicateur_performance":
          setIndex(2);
          break;
      }
      setSwitchValue(false);
    }
  }, [type, switchValue]);

  const dataKeys = Object.entries(data).map(([label, array]) => ({
    label,
    value: array[index] ?? 0,
  }));

  const sorted = [...dataKeys].sort((a, b) => b.value - a.value);

  const labels = sorted.map((element) => {
    return element.label;
  });

  const dataSet = sorted.map((element) => {
    return element.value;
  });

  const BarChartData = {
    labels: labels,
    datasets: [
      {
        label: `${type}`,
        data: dataSet,
        backgroundColor: "blue",
        borderColor: "blue",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        text: `Diagramme de ${typeCalcul}`,
        position: "top" as const,
      },
      legend: {
        position: "bottom" as const,
      },
    },
  };

  return (
    <div className="w-full h-[600px] flex flex-row justify-center">
      <Bar options={options} data={BarChartData} />
    </div>
  );
};

export default ChartPareto;
