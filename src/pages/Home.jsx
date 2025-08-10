import React, { useState } from "react";
import CountUp from "react-countup";
import TrafficMap from "./TrafficMap";

const statsData = {
  weekly: { visitors: 4560, peak: "5 PM", avg: 320 },
  monthly: { visitors: 18400, peak: "7 PM", avg: 560 },
  yearly: { visitors: 220000, peak: "8 PM", avg: 6000 },
};

 function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [range, setRange] = useState("weekly");

  return (
    <div className={`min-h-screen bg-inherit transition-colors duration-700 flex flex-col`}>
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-12 flex flex-col gap-16">
        {/* Hero Section */}
        <section className=" rounded-3xl p-12 shadow-xl flex flex-col md:flex-row items-center justify-between text-white">
          <div className="max-w-xl mb-8 md:mb-0">
            <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
              Welcome to Your Analytics Dashboard
            </h1>
            <p className="text-lg">
              Monitor your website traffic and performance in real-time with
              detailed insights.
            </p>
            <button
              className="mt-6 px-8 py-3 bg-white text-indigo-700 rounded-full font-semibold shadow-lg hover:bg-gray-200 transition transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
              aria-label="Get Started"
            >
              Get Started
            </button>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1813/1813977.png"
            alt="Analytics icon"
            className="w-48 md:w-64 object-contain"
          />
        </section>

        {/* Filter Buttons */}
        <div className="flex space-x-4 justify-center">
          {["weekly", "monthly", "yearly"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-5 py-2 rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                range === r
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              }`}
              aria-label={`Select ${r} data`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {["visitors", "peak", "avg"].map((statKey, i) => {
            const icons = ["👥", "⏰", "📈"];
            const titles = ["Total Visitors", "Peak Time", "Avg Daily Visitors"];
            return (
              <div
                key={statKey}
                className=" rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition cursor-pointer transform hover:-translate-y-1 duration-300"
              >
                <div className={`mb-2 text-5xl ${statKey === "visitors" ? "text-indigo-600" : statKey === "peak" ? "text-green-600" : "text-yellow-500"}`}>
                  {icons[i]}
                </div>
                <h3 className="text-xl font-bold mb-1">{titles[i]}</h3>
                <p className="text-gray-900 dark:text-gray-950 text-3xl font-mono font-semibold">
                  {statKey === "peak" ? statsData[range][statKey] : <CountUp end={statsData[range][statKey]} duration={1.5} separator="," />}
                </p>
              </div>
            );
          })}
        </section>

        {/* Map Section */}
        <section className=" rounded-2xl shadow-xl p-6 flex-grow">
          <h2 className="text-2xl font-semibold mb-4">Traffic Overview</h2>
          <div className="w-full h-[600px] rounded-lg overflow-hidden shadow-lg">
            <TrafficMap />
          </div>
        </section>
      </main>

      
    </div>
  );
}
export default Home;