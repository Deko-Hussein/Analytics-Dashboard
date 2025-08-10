import React from "react";
import Sidebar from "./Sidebar";
import SideNave from "./SideNave";

function Layout({ children, darkMode, toggleDarkMode }) {
  return (
    <>
      <Sidebar darkMode={darkMode} />
      <SideNave darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main
        className="ml-64 mt-16 p-6 bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300"
        style={{ minHeight: "calc(100vh - 4rem)" }} 
      >
        {children}
      </main>
    </>
  );
}

export default Layout;
