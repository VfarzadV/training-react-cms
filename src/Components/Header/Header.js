import React, { useEffect, useState } from "react";
import { AiOutlineBell } from "react-icons/ai";
import { BsBrightnessHigh } from "react-icons/bs";
import { BsMoon } from "react-icons/bs";

import "./Header.css";

export default function Header() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") document.documentElement.classList.add("dark");
  else document.documentElement.classList.remove("dark");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <div className="header">
      <div className="header-left-section">
        <div className="search-box">
          <input type="text" placeholder="searching..." />
          <button>search</button>
        </div>

        <button className="header-left-icon">
          <AiOutlineBell />
        </button>
        <button
          className="header-left-icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "light" ? <BsBrightnessHigh /> : <BsMoon />}
        </button>
      </div>
      <div className="admin-profile">
        <div>
          <h1>farzad vatandoust</h1>
          <h3>front-end developer</h3>
        </div>
        <img src="/img/farzad.jpg" alt="Admin Profile" />
      </div>
    </div>
  );
}
