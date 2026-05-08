import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllChecklists,
  deleteChecklist,
  fetchChecklistsByDriverid,
} from "../../Redux/Slice/CheckListSlice";
import { Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ChecklistModal from "./ChecklistModal"; // Ensure the path is correct

const userId = localStorage.getItem("userId");
const roleName = localStorage.getItem("roleName");

const ChecklistList = () => {
  const dispatch = useDispatch();
  const { checklists } = useSelector((state) => state.checklist);
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    roleName === "Admin"
      ? dispatch(fetchAllChecklists())
      : dispatch(fetchChecklistsByDriverid(userId));
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this checklist?")) {
      dispatch(deleteChecklist(id)).then(() => {
        roleName === "Admin"
          ? dispatch(fetchAllChecklists())
          : dispatch(fetchChecklistsByDriverid(userId));
      });
    }
  };

  return (
    <div className="mt-4">
      <h5 className="fw-bold mb-3">All Checklists</h5>
      <Table className="table table-bordered table-striped table-hover text-center">
        <thead>
          <tr>
            <th>#</th>
            <th>Checklist Title</th>
            <th>Unit Categories</th>
            <th>Branches</th>
            <th>Questions</th>
            <th>Created By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {checklists?.map((checklist, idx) => (
            <tr key={checklist._id}>
              <td>{idx + 1}</td>
              <td>{checklist.title}</td>
              <td>
                {checklist.driver?.map((u) => u.username).join(", ") || "0"}
              </td>
              <td>
                {checklist.branches?.map((b) => b.branchName).join(", ") || "0"}
              </td>
              <td>{checklist.totalQuestions}</td>
              <td>{checklist?.created_by?.username}</td>
              <td>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => navigate(`/editchecklist/${checklist._id}`)}
                  >
                    <i className="fas fa-edit me-1"></i>Edit
                  </Button>

                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(checklist._id)}
                  >
                    <i className="fas fa-trash-alt me-1"></i>Delete
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowModal(true)}
                  >
                    <i className="fas fa-clipboard-check me-1"></i>Fill Checklist
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal */}
      <ChecklistModal show={showModal} handleClose={() => setShowModal(false)} />
    </div>
  );
};

export default ChecklistList;
