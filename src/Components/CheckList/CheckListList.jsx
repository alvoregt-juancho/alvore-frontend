import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState , useEffect} from "react";
import { Table, Button } from "react-bootstrap";
import {
  fetchAllChecklists,
  deleteChecklist,
  fetchChecklistsByDriverid,
  fetchChecklistById
} from "../../Redux/Slice/CheckListSlice";
import ChecklistModal from "./FillChecklistModal";

const ChecklistList = () => {
  const dispatch = useDispatch();
  const { checklists, selectedChecklist } = useSelector((state) => state.checklist);
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ roleName ko state me lo, pehle location.state check karo
  const [roleName, setRoleName] = useState(
    location.state?.roleName || localStorage.getItem("roleName") || ""
  );
  const userId = localStorage.getItem("userId");

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Agar location.state me naya roleName mila ho to localStorage update karo
    if (location.state?.roleName) {
      localStorage.setItem("roleName", location.state.roleName);
      setRoleName(location.state.roleName);
    }
  }, [location.state]);

  useEffect(() => {
      dispatch(fetchAllChecklists());
  
  }, [dispatch, roleName, userId]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this checklist?")) {
      dispatch(deleteChecklist(id)).then(() => {
                 dispatch(fetchAllChecklists());

      });
    }
  };

  const handleOpenModal = (id) => {
    dispatch(fetchChecklistById(id));
    setShowModal(true);
  };

  return (
    <div className="mt-4">
      <h5 className="fw-bold mb-3">All Checklists</h5>
      <Table className="table table-bordered table-striped table-hover text-center">
        <thead>
          <tr>
            <th>#</th>
            <th>Checklist Title</th>
            <th>Branches</th>
            <th>Department</th>
            <th>Position</th>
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
                {checklist.branches?.map((b) => b.branchName).join(", ")}
              </td>
              <td>
                {checklist.department?.map((u) => u.departmentName).join(", ")}
              </td>
              <td>
                {checklist.position?.map((u) => u.positionName).join(", ")}
              </td>

              <td>{checklist.totalQuestions}</td>
              <td>{checklist?.created_by?.username}</td>
              <td>
                <div className="d-flex  gap-1 justify-content-center" style={{ textWrap: "nowrap" }}>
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
                    onClick={() => handleOpenModal(checklist._id)}
                  >
                    <i className="fas fa-clipboard-check me-1"></i>Fill Checklist
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ChecklistModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        checklist={selectedChecklist}
      />
    </div>
  );
};

export default ChecklistList;
