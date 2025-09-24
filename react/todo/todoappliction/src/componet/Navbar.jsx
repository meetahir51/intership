import React, { useContext, useState } from "react";
import { FaCheckSquare } from "react-icons/fa";
import { IoPartlySunny } from "react-icons/io5";
import { BsFillMoonStarsFill } from "react-icons/bs";
import "../App.css";
import { notecontext } from "../context/DataFetching";
import { NavLink } from "react-router-dom";
import Logout from "../pages/Logout";

export default function Navbar() {
  const { mode, toggleMode } = useContext(notecontext);
  const [logout, setLogout] = useState(false);

  return (
    <>
      <div className="all-nav">
        <div className="Todolog">
          TODO
          <FaCheckSquare className="for-logo-color" />
        </div>
        <div className="hat">
          <div className="home-e">
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>
          </div>
          <div className="abo-e">
            <NavLink to="/about" className="nav-link">
              About
            </NavLink>
          </div>
          <div className="all-e">
            <NavLink to="/todos" className="nav-link">
              All Todos
            </NavLink>
          </div>
        </div>

        <div className="btn">
          {mode === "light" ? (
            <IoPartlySunny onClick={toggleMode} />
          ) : (
            <BsFillMoonStarsFill onClick={toggleMode} />
          )}
          <button
            onClick={() => {
              setLogout(true);
            }}
            type="button"
            className="btn-red"
          >
            Logout
          </button>
        </div>
        {logout && <Logout setlogout={setLogout} />}
      </div>
    </>
  );
}
