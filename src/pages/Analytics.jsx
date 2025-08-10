import React, { useState, useEffect, useRef } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import html2canvas from "html2canvas";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const dataSets = {
  weekly: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Sales",
        data: [120, 150, 170, 130, 200, 180, 210],
        backgroundColor: "rgba(59, 130, 246, 0.8)", // blue-500
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 2,
        borderRadius: 8,
        maxBarThickness: 50,
      },
    ],
  },
  monthly: {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Sales",
        data: [1200, 1900, 3000, 2500, 4000, 4500, 4600, 4200, 3900, 4300, 4700, 5000],
        backgroundColor: "rgba(48,143,19, 0.8)", // green-500
        borderColor: "rgba(48,143,19, 1)",
        borderWidth: 2,
        borderRadius: 8,
        maxBarThickness: 50,
      },
    ],
  },
  yearly: {
    labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    datasets: [
      {
        label: "Sales",
        data: [15000, 18000, 22000, 25000, 28000, 32000, 35000],
        backgroundColor: "rgba(234, 179, 8, 0.8)", // yellow-500
        borderColor: "rgba(234, 179, 8, 1)",
        borderWidth: 2,
        borderRadius: 8,
        maxBarThickness: 50,
      },
    ],
  },
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
      labels: {
        font: { size: 16, weight: "bold" },
        color: "#334155",
      },
    },
    title: {
      display: true,
      text: "Website Sales Analytics",
      font: { size: 24, weight: "bold" },
      color: "#1e293b",
      padding: { top: 10, bottom: 20 },
    },
    tooltip: {
      enabled: true,
      backgroundColor: "rgba(30, 41, 59, 0.9)",
      titleFont: { size: 18, weight: "bold" },
      bodyFont: { size: 16 },
      padding: 10,
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#475569",
        font: { size: 14, weight: "medium" },
      },
      grid: {
        display: false,
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: "#475569",
        font: { size: 14 },
        stepSize: 5000,
      },
      grid: {
        color: "#cbd5e1",
        borderDash: [5, 5],
      },
    },
  },
};

 function analytics() {
  const [darkMode, setDarkMode] = useState(false);
  const [range, setRange] = useState("weekly");
  const [loading, setLoading] = useState(false);
  const chartRef = useRef();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [range]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleExport = () => {
    if (!chartRef.current) return;
    html2canvas(chartRef.current).then((canvas) => {
      const link = document.createElement("a");
      link.download = `analytics-${range}.png`;
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center p-10 transition-colors duration-700 `}
    >
      <header className="w-full max-w-6xl flex justify-between items-center mb-12">
        <h1 className="text-5xl p-16 font-extrabold drop-shadow-lg select-none">
          Analytics Dashboard
        </h1>
        
      </header>

      <main className="w-full max-w-6xl rounded-3xl  p-12 transition-transform hover:scale-[1.02] duration-300">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <p className="text-xl font-medium max-w-xl mb-6 md:mb-0">
            Website traffic and performance metrics.
          </p>
          <div className="flex flex-wrap gap-4">
            {["weekly", "monthly", "yearly"].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-6 py-2 rounded-full font-semibold transition shadow-md ${
                  range === r
                    ? "bg-indigo-600 text-white"
                    : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                }`}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
            <button
              onClick={handleExport}
              className="px-6 py-2 rounded-full font-semibold bg-green-500 text-white hover:bg-green-600 shadow-md"
              title="Export chart as PNG"
            >
              Export PNG
            </button>
          </div>
        </div>

        <div
          ref={chartRef}
          className="relative h-[600px] w-full  rounded-xl p-6"
        >
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <svg
                className="animate-spin h-16 w-16 text-indigo-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            </div>
          ) : (
            <Bar data={dataSets[range]} options={options} />
          )}
        </div>
      </main>


    </div>
  );
}

export default analytics;