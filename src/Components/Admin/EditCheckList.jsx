import React, { useEffect, useState } from "react";
import CreateChecklistPage from "./CreateChecklistPage"; // reuse component
import { useDispatch, useSelector } from "react-redux";
import { fetchChecklistById } from "../../Redux/Slice/CheckListSlice"; // you need this thunk
import { useParams } from "react-router-dom";

const EditChecklistPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [initialData, setInitialData] = useState(null);
  const { checklists } = useSelector((state) => state.checklist);

  useEffect(() => {
    dispatch(fetchChecklistById(id)) // 👇 this thunk should populate checklist by id
      .unwrap()
      .then((data) => {
        setInitialData(data); // set initial values to pass in CreateChecklistPage
      });
  }, [id]);

  return (
    initialData && (
      <CreateChecklistPage editMode={true} checklistId={id} initialData={initialData} />
    )
  );
};

export default EditChecklistPage;
