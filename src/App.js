import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import RoutePlanner from "./pages/RoutePlanner";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Intro from "./pages/Intro"; // ✅ Import Intro page

import "./App.css";

function Layout({ children }) {
  const location = useLocation();
  const isIntro = location.pathname === "/"; 

  return (
    <>
      {!isIntro && <Navbar />}
      {isIntro ? children : <div className="container">{children}</div>}
    </>
  );
}

export default function App() {
  const [introShown, setIntroShown] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("introShown");
    if (stored === "true") {
      setIntroShown(true);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("introShown", introShown);
  }, [introShown]);

  return (
    <Router>
      <Routes>
        {!introShown ? (
          <Route
            path="/"
            element={<Intro onFinish={() => setIntroShown(true)} />}
          />
        ) : (
          <Route path="/" element={<Navigate to="/home" />} />
        )}

        <Route
          path="/home"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <About />
            </Layout>
          }
        />
        <Route
          path="/route-planner"
          element={
            <Layout>
              <RoutePlanner />
            </Layout>
          }
        />
        <Route
          path="/login"
          element={
            <Layout>
              <Login />
            </Layout>
          }
        />
        <Route
          path="/signup"
          element={
            <Layout>
              <Signup />
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}
