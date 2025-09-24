import React, { useEffect, useState } from "react";
import "../App.css";

function Form({ notedatahandler, mode, editData, editId }) {
  // const [title,setTitle]=useState('');
  // const [des,setdes]=useState('');
  // const [color,setColor]=useState('#976363');
  const [noteformdata, setnoteformdata] = useState({
    title: "",
    des: "",
    color: "#976363",
  });

  // const handleNameChange=(e)=>{setTitle(e.target.value); }
  // const handleExchange=(e)=>{setdes(e.target.value);}

  // const handelcolor=(e)=>{setColor(e.target.value);}
  const handlechange = (e) => {
    const { name, value } = e.target;
    setnoteformdata((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (noteformdata.title === "" || noteformdata.des === "") {
      return alert("Please fill the filed");
    }

    // console.log('data submited', title, des, color);
    notedatahandler(noteformdata);
    // setTitle('')
    // setdes('')
    // setColor('#976363')
    setnoteformdata({ title: "", des: "", color: "#976363" });
  };
  useEffect(() => {
    if (editData) {
      setnoteformdata(editData);
    }
  }, [editData]);
  return (
    <>
      <form
        onSubmit={handleSubmit}
        className={`${mode === "light" ? "light" : "for"}`}
      >
        <div>
          <div className="create">Create Note</div>
        </div>

        <div className="Title-main">
          <div className="titlenote">
            Note Title
            <div>
              {" "}
              <input
                className={`text ${mode === "light" ? "light" : "for"}`}
                type="text"
                name="title"
                value={noteformdata.title}
                onChange={handlechange}
                placeholder="Enter Title..."
              />
            </div>
          </div>
        </div>
        <div>
          <div className="Des">
            Note Description
            <div className="area">
              <textarea
                className={`arr ${mode === "light" ? "light" : "for"}`}
                name="des"
                value={noteformdata.des}
                rows={4}
                onChange={handlechange}
                placeholder="Enter Title..."
              />
            </div>
          </div>
        </div>

        <div>
          <div className="color">
            Note color
            <div>
              <input
                className="forcolor"
                value={noteformdata.color}
                name="color"
                onChange={handlechange}
                type="color"
                title=""
              />
            </div>
          </div>
        </div>
        <div>
          <button className="btn"> {`${editId ? "update" : "submit"}`}</button>
        </div>
      </form>
    </>
  );
}

export default Form;
