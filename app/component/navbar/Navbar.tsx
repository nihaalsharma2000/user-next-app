"use client";
import React, { useContext } from "react";
import "./Navbar.css";
import Link from "next/link";
import ThemeContext from "@/app/context/themeContext";
function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">
          <Link href={"/"}>E-KART</Link>
        </div>
        <div className="auth-btn">
          <button> Login</button>
          <button> Signup</button>
          <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "dark" : "light"}
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
