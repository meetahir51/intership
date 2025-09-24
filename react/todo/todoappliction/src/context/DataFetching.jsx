import { createContext, useState } from "react";

export const notecontext = createContext();
function DataFetching({ children }) {
  const [mode, setMode] = useState("light");
  const [noteData, setNoteData] = useState(
    JSON.parse(localStorage.getItem("noteapp")) || []
  );
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
    } else {
      setMode("light");
    }
  };
  return (
    <div>
      <notecontext.Provider value={{ mode, toggleMode, noteData, setNoteData }}>
        {children}
      </notecontext.Provider>
    </div>
  );
}

export default DataFetching;
