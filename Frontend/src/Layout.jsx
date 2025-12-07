import React, { createContext, useState, useContext } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Components/Navbar/navbar.jsx";

const Layout = () => {
  const [selectedCOB, setSelectedCOB] = useState("");
  const [timerFlag, setTimerFlag] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [isCOBRunning, setIsCOBRunning] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const cobStatus = localStorage.getItem("loginStatus");

  const onStart = () => {
    setTimerRunning(true);
  };

  return (
    <>
      <div className="container-fluid p-0">
        <div className="top-navbar fixed-top w-100">
          <Navbar setSelectedCOB={setSelectedCOB} onStart={onStart} />
        </div>
        <div className="row" style={{ paddingTop: "2rem" }}>
          <div className="col-md-12 overcontent">
            <Outlet />
            {console.log("Layout")}
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
