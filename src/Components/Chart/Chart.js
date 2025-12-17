import React from "react";
import { useMemo } from "react";
import "./Chart.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ArcElement
);
export default function Chart() {
  const items = [
    { label: "January", value: 430 },
    { label: "February", value: 560 },
    { label: "March", value: 600 },
    { label: "April", value: 680 },
    { label: "May", value: 550 },
    { label: "June", value: 800 },
    { label: "July", value: 850 }
  ];
  const data = useMemo(
    () => ({
      labels: items?.map((i) => i.label) || [],
      datasets: [
        {
          label: "subscriptions",
          data: items?.map((i) => i.value) || [],
          borderColor: "#36a2eb",
          backgroundColor: "rgba(54, 162, 235, 0.1)",
          fill: true,
          tension: 0.4,
        },
      ],
    }),
    [items]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top" },
        title: { display: false },
      },
    }),
    []
  );

  const charts_data = {
    labels: ["employer", "worker", "Investor"],
    datasets: [
      {
        label: "income",
        data: [20000000, 10000000, 15000000],
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
  return (
    
    <div className="charts" style={{ height: 300 }}>
      <Line data={data} options={options} className="Line_charts" />
      <Doughnut data={charts_data} className="Doughnut_chart" />
    </div>
  );
}
