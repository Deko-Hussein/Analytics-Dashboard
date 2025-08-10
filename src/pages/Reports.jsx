import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function Reports() {
  const data = {
    labels: ["Completed", "Pending", "In Progress"],
    datasets: [
      {
        label: "Report Status",
        data: [60, 25, 15],
        backgroundColor: [
          "rgba(75, 192, 192, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(255, 99, 132, 0.6)",
        ],
        borderColor: [
          "rgba(75, 192, 192, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(255, 99, 132, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "Reports Status Distribution",
      },
    },
  };

  return (
    <div className="w-screen max-w-md mx-auto">
      <h2 className=" text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
        Reports Overview
      </h2>
      <Pie data={data} options={options} />
    </div>
  );
}
export default Reports;