import React from "react";
import { useContext } from "react";
import Navbar from "../componet/Navbar";
import { notecontext } from "../context/DataFetching";
function Aboutpages() {
  const { mode } = useContext(notecontext);
  return (
    <>
      {/* <Navbar /> */}
      <div className="about-a">
        <div className={`Home-dark-a ${mode === "light" ? "light" : "dark"}`}>
          <div className="content-a">
            <div className="title-a">About ToDo</div>
            <div className="for-boder"></div>

            <div className="desc-a">
              A to-do list is a list of items that{" "}
              <span className="text-red">need to be completed</span>.The items
              on the list can range from simple activities like replying to an
              email, to more complex tasks like creating project briefs.
              <div className="desc-a">
                The items on a to-do list are usually{" "}
                <span className="text-red">action-oriented</span>, such as
                “Schedule a meet with the R&D team” or “Call back customer X.”
                Some lists include more abstract goals, such as “improve your
                time management skills” or “learn how to use a new software
                program.”
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Aboutpages;
