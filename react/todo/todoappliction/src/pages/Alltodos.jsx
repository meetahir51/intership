import React, { useEffect, useState } from "react";
import { useContext } from "react";
import Navbar from "../componet/Navbar";
import { notecontext } from "../context/DataFetching";
function Alltodos() {
  const { mode } = useContext(notecontext);
  const [apiData, setApiData] = useState([]);
  async function fetchData() {
    const response = await fetch("https://dummyjson.com/todos");
    const res = await response.json();
    setApiData(res.todos);
  }
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {/* <Navbar /> */}
      <div className="about-a">
        <div className={`Home-dark-a ${mode === "light" ? "light" : "dark"}`}>
          <div className="content-a">
            <div className="title-a">List of ToDos</div>
            <div className="for-boder"></div>
            {apiData.map((item) => (
              <>
                <div
                  key={item.id}
                  className={`name-flex ${
                    mode === "light" ? "alltodos-whit" : "alltodos-dark"
                  }`}
                >
                  <div
                    className={`background ${
                      mode === "light" ? "alltodos-whit" : "alltodos-dark"
                    }`}
                  >
                    {item?.todo}
                  </div>

                  <div
                    className={
                      item.completed ? "task-completed" : "task-pending"
                    }
                  >
                    {item.completed ? "completed" : "pending"}
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Alltodos;
