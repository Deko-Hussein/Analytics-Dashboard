import React from "react";
import { Link } from "react-router-dom";
import { CiSettings } from "react-icons/ci";
import { IoHome } from "react-icons/io5";
import { IoAnalytics } from "react-icons/io5";
import { TbReportSearch } from "react-icons/tb";
function Sidebar({ darkMode }) {
  return (
    <aside
      className={`fixed left-0 h-screen w-64 overflow-auto p-4
        ${darkMode ? "bg-slate-800 text-white" : "bg-slate-500 text-black"} z-50`}
    >
      <h2 className="mb-4 text-xl font-semibold">Dashboard</h2>
      <ul>
        <li className="flex gap-2 mb-2 rounded-md p-2 hover:bg-blue-600 hover:text-white">
          <IoHome className="text-2xl"/>
          <Link to="/home">Home</Link>
        </li>
        <li className="flex gap-2 mb-2 rounded-md p-2 hover:bg-blue-600 hover:text-white">
          <IoAnalytics className="text-2xl" />
          <Link to="/analytics">Analytics</Link>
        </li>
        <li className="flex gap-2 mb-2 rounded-md p-2 hover:bg-blue-600 hover:text-white">
          <TbReportSearch className="text-2xl" />
          <Link to="/reports">Reports</Link>
        </li>
        <li className="flex gap-2 mb-2 rounded-md p-2 hover:bg-blue-600 hover:text-white">
          <CiSettings className="text-2xl" />
          <Link to="/settings">Settings</Link>
        </li>
        
        
      </ul>
    </aside>
  );
}
export default Sidebar;