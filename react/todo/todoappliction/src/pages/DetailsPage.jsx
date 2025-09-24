import React, { useContext } from "react";
import { notecontext } from "../context/DataFetching";
import { useParams } from "react-router-dom";

function DetailsPage() {
  const { noteData } = useContext(notecontext);
  const param = useParams();
  const filterdata = noteData.filter((item) => item.id == param.id);

  return (
    <div>
      <p>{filterdata[0].task}</p>
      <p>{filterdata[0].id}</p>
    </div>
  );
}

export default DetailsPage;
