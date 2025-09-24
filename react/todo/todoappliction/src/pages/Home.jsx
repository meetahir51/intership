import React, { useEffect, useState, useRef, useContext } from "react";
import "../App.css";
import { FaCheckSquare, FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { RiArrowRightBoxLine } from "react-icons/ri";
import { notecontext } from "../context/DataFetching";
import { BsFillCheckSquareFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { mode, noteData, setNoteData } = useContext(notecontext);
  const [task, setTask] = useState("");
  const nav = useNavigate();
  const [editId, setEditId] = useState(null);

  const taskInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("noteapp", JSON.stringify(noteData));
  }, [noteData]);

  useEffect(() => {
    if (editId !== null && taskInputRef.current) {
      taskInputRef.current.focus();
    }
  }, [editId]);

  const handleOnsubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    if (editId) {
      setNoteData((prev) =>
        prev.map((item) => (item.id === editId ? { ...item, task } : item))
      );
      setEditId(null);
    } else {
      setNoteData((prev) => [
        ...prev,
        { id: Date.now(), task, completed: false },
      ]);
    }

    setTask("");
  };

  const edithandler = (id) => {
    const itemToEdit = noteData.find((item) => item.id === id);
    setTask(itemToEdit.task);
    setEditId(id);
  };

  const completHandler = (id) => {
    setNoteData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteHandler = (id) => {
    setNoteData(noteData.filter((item) => item.id !== id));
  };

  const detailspagehandler = (id) => {
    nav(`/details/${id}`);
  };

  return (
    <>
      <div
        className={`${
          mode === "light" ? "all-background " : "all-backgroundon"
        }`}
      >
        <div className={`container ${mode === "light" ? "for" : "for-dark"}`}>
          <div className="todo-form">
            <h2 className="home-dark">
              My Todos <FaCheckSquare className="icon-one" />
            </h2>
          </div>

          <form onSubmit={handleOnsubmit} className="todo-form">
            <input
              type="text"
              placeholder="Enter your task..."
              className="task-input"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              ref={taskInputRef}
            />

            <button type="submit" className="btno btnbul">
              {editId ? "Update" : "Add"}
            </button>
          </form>

          <div className="meet">
            {/* changes */}
            {noteData.length === 0 ? (
              <div className="">
                <span className="no-task">No task added.</span>
              </div>
            ) : (
              noteData.map((item) => (
                <div key={item.id} className="layoutboxes">
                  <span className={item.completed ? "completed-task" : ""}>
                    {item.task}
                  </span>
                  <div className="for-icons">
                    <div className="FaCheckSquare">
                      <FaCheckSquare
                        className="icon-size"
                        onClick={() => completHandler(item.id)}
                      />
                    </div>
                    <div className="FaRegEdit">
                      <FaRegEdit
                        className="icon-size"
                        onClick={() => edithandler(item.id)}
                      />
                    </div>
                    <div className="MdDelete">
                      <MdDelete
                        className="icon-size"
                        onClick={() => deleteHandler(item.id)}
                      />
                    </div>
                    <div className="RiArrowRightBoxLine">
                      <RiArrowRightBoxLine
                        className="icon-size"
                        onClick={() => detailspagehandler(item.id)}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}
