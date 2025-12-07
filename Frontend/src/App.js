



import React, { createContext, useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import "./App.scss";
import Navbar from "./Components/Navbar/navbar.jsx";
import Smtp from "./Components/Settings/smtp.jsx";
import Homecomponent from "./Components/home/home.jsx";
import EodErrorPage from "./Components/EodError/Eod.jsx";
import MailParam from "./Components/MailParam/MailParam.jsx";
import LoginForm from "./Components/Login/Login.jsx";

export const Context = createContext();

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = React.useContext(Context);
  return isLoggedIn ? children : <Navigate to="/login" />;
};

const Layout = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === "/" || location.pathname === "/login";

  return (
    <div className="container-fluid p-0">
      {!hideNavbar && (
        <div className="top-navbar fixed-top w-100">
          <Navbar />
        </div>
      )}
      <div className="row" style={{ paddingTop: "2rem" }}>
        <div className="col-md-12 overcontent">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [selectedCOB, setSelectedCOB] = useState("");
  const [timerFlag, setTimerFlag] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [isCOBRunning, setIsCOBRunning] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Check localStorage to persist login across refresh
    return localStorage.getItem("loginStatus") === "true";
  });

  useEffect(() => {
    localStorage.setItem("loginStatus", isLoggedIn);
  }, [isLoggedIn]);

  const onStart = () => {
    setTimerRunning(true);
  };

  return (
    <Router basename="/COBAutomation">
      <Context.Provider
        value={{
          selectedCOB,
          setSelectedCOB,
          timerFlag,
          setTimerFlag,
          progressPercent,
          setProgressPercent,
          isCOBRunning,
          setIsCOBRunning,
          isLoggedIn,
          setIsLoggedIn,
        }}
      >
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<LoginForm />} />
            <Route path="/login" element={<LoginForm />} />
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Homecomponent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/EbEodError"
              element={
                <ProtectedRoute>
                  <EodErrorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/smtp"
              element={
                <ProtectedRoute>
                  <Smtp />
                </ProtectedRoute>
              }
            />
            <Route
              path="/MailParam"
              element={
                <ProtectedRoute>
                  <MailParam />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </Context.Provider>
    </Router>
  );
};

export default App;
