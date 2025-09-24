import React, { useContext, useState } from "react";
import Navbar from "../components/Navbar";
import { notecontext } from "../context/DataFetching";

function AboutPage() {
  const { mode } = useContext(notecontext);

  return (
    <div className={`${mode === "light" ? "light" : "for-e"}`}>
      {/* <Navbar toggleMode={toggleMode} mode={mode}/> */}
      <h2 className="for-about">About Note App</h2>

      <div className="for-all">
        <span className="for-note">Note App</span> is a simple and lightweight
        tool to help you capture your thoughts, ideas, and tasks quickly.
        Whether <br />
        it’s a shopping list, a daily to-do, or a sudden idea, Note App keeps
        everything organized in one place.
      </div>

      <div className="for-fev">✨features:</div>
      <div className="for-easy">
        Easy note creation and editing Organize notes in categories
        <br />
        Search and filter notes
        <br />
        Minimalist & user-friendly design
      </div>

      <div className="goal">
        Our goal is make note-taking fast, simple, and reliable for everyone.
      </div>
    </div>
  );
}

export default AboutPage;
