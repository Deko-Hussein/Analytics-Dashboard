import React from "react";
import { CiDark } from "react-icons/ci";
import { FiSun } from "react-icons/fi";
import { CiSearch } from "react-icons/ci";

 function SideNave({ darkMode, toggleDarkMode }) {
  return (
    <header
      className={`fixed top-0 left-60 right-0 flex items-center justify-between px-6 py-3 shadow-md transition-colors duration-300
         z-40`}
      style={{ height: "4rem" }}
    >
      <div className="relative w-64">
        <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button onClick={toggleDarkMode} aria-label="Toggle Dark Mode" className="text-2xl">
        {darkMode ? <CiDark /> : <FiSun />}
      </button>
    </header>
  );
}
export default SideNave;