import React, { useContext } from "react";
import { FaMoon } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { notecontext } from "../context/DataFetching";

function Navbar() {
  const { mode, toggleMode } = useContext(notecontext);

  return (
    <div className={`gameie ${mode === "light" ? "for" : "for-dark"}`}>
      <h2>
        Notes<div className="for-moon"></div>
      </h2>
      <div className="f">
        <NavLink to={"/"} className="color-w">
          {" "}
          Home
        </NavLink>
        <NavLink to={"/about"} className="color-w">
          {" "}
          About
        </NavLink>
        <FaMoon style={{ color: "darkcyan" }} onClick={toggleMode} />
      </div>
    </div>
  );
}

export default Navbar;
