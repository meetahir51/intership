import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Form from "../components/Form";
import Note from "../components/Note";
import { notecontext } from "../context/DataFetching";

function HomePage() {
  const { mode } = useContext(notecontext);
  const [editId, setEditId] = useState("");
  const [editData, setEditData] = useState(null);
  const [notedata, setnotedata] = useState(
    JSON.parse(localStorage.getItem("noteapp")) || []
  );
  const notedatahandler = (noteformdata) => {
    if (editId) {
      setnotedata((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                title: noteformdata.title,
                des: noteformdata.des,
                color: noteformdata.color,
              }
            : item
        )
      );
      setEditId("");
      setEditData(null);
    } else {
      setnotedata((prev) => {
        return [
          ...prev,
          {
            id: Math.random(),
            title: noteformdata.title,
            des: noteformdata.des,
            color: noteformdata.color,
          },
        ];
      });
    }
  };
  const deleteHandler = (id) => {
    console.log(id);

    const deleteData = notedata.filter((item) => item.id !== id);
    console.log(deleteData);
    setnotedata(deleteData);
  };
  const edithandler = (id) => {
    const itemToEdit = notedata.find((item) => item.id === id);
    setEditId(id);
    setEditData({
      title: itemToEdit.title,
      des: itemToEdit.des,
      color: itemToEdit.color,
    });
  };
  useEffect(() => {
    localStorage.setItem("noteapp", JSON.stringify(notedata));
  }, [notedata]);

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
    } else {
      setMode("light");
    }
  };
  return (
    <div>
      {/* <Navbar toggleMode={toggleMode} mode={mode}/> */}
      <Form
        editId={editId}
        notedatahandler={notedatahandler}
        mode={mode}
        editData={editData}
      />
      <div className={`${mode === "light" ? "light" : "for"}`}>
        <div className="nextnote">Notes</div>
      </div>
      {notedata?.length > 0 ? (
        notedata.map((item, index) => (
          <>
            {" "}
            <Note
              key={item.id}
              edithandler={() => edithandler(item.id)}
              deleteHandler={() => deleteHandler(item.id)}
              title={item.title}
              des={item.des}
              color={item.color}
              mode={mode}
            />{" "}
          </>
        ))
      ) : (
        <>No Data Found</>
      )}
    </div>
  );
}

export default HomePage;
