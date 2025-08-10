import React from "react";
import { Routes, Route } from "react-router-dom";
import SideNave from "./Compnents/SideNave";
import Sidebar from "./Compnents/Sidebar";
import Home from "./pages/Home";
import Analytics from "./pages/Analytics";
import useDarkMode from "./hook/useDarkMode";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function App() {
  const [darkMode, toggleDarkMode] = useDarkMode();

  return (
    <div className={`${darkMode ? "dark bg-gray-950 text-white" : "bg-sky-100 text-black"}`}>
      <SideNave darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Sidebar/>
      <main className="ml-64 pt-16 p-6 min-h-screen">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/reports" element={<Reports/>} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
