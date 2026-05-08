// src/pages/RouteManagement.jsx
import React, { useState, useEffect } from "react";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Card,
  Table,
  Modal,
  InputGroup
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  createRoute,
  editRoute,
  fetchRoute,
  deleteRoute,
  getallbranchcode
} from "../../Redux/Slice/RouteSlice";
import { GetRoleswithPermisssion } from "../../Redux/Slice/Role&PermissionSlice";
import { showSuccessToast, showErrorToast } from "../../utilities/CustomToast";

const RouteManagement = () => {
  const dispatch = useDispatch();
  const roleId = localStorage.getItem("roleId");

  const [Permission, setPermission] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editRouteId, setEditRouteId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [search, setSearch] = useState("");

  const branchCodes = useSelector((state) => state.routes.branchCodes || []);
  const routes = useSelector((state) => state.routes.routes || []);
  const { getPermissions } = useSelector((state) => state.roles);

  const [formData, setFormData] = useState({
    routeNumber: "",
    branchCode: "",
  });

  useEffect(() => {
    dispatch(getallbranchcode());
    dispatch(fetchRoute());
    dispatch(GetRoleswithPermisssion(roleId));
  }, [dispatch]);

  useEffect(() => {
    if (getPermissions?.data) {
      setPermission(getPermissions.data);
    }
  }, [getPermissions]);

  const CreateRoutePermission = Permission?.[6]?.isCreate;
  const EditRoutePermission = Permission?.[6]?.isEdit;
  const DeleteRoutePermission = Permission?.[6]?.isDelete;

  const filteredRoutes = routes.filter((r) =>
    [r.routeNumber, r?.branchCode]
      .some((field) => field?.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Duplicate check on frontend
    const isDuplicate = routes.some((r) =>
      r.routeNumber.toLowerCase() === formData.routeNumber.toLowerCase() &&
      (!isEditing || r._id !== editRouteId) // agar edit kar rahe hain to same record allowed
    );

    if (isDuplicate) {
      showErrorToast(`Route number "${formData.routeNumber}" already exists`);
      return; // Stop form submission
    }

    const action = isEditing
      ? editRoute({ id: editRouteId, updatedData: formData })
      : createRoute(formData);

    dispatch(action)
      .then(() => {
        showSuccessToast(isEditing ? "Route updated successfully" : "Route created successfully");
        dispatch(fetchRoute());
        handleModalClose();
      })
      .catch(() =>
        showErrorToast(isEditing ? "Failed to update route" : "Failed to create route")
      );
  };

  const handleEdit = (route) => {
    setFormData({
      routeNumber: route.routeNumber,
      branchCode: route.branchCode,
    });
    setEditRouteId(route._id);
    setIsEditing(true);
    setShowCreateForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this route?")) {
      dispatch(deleteRoute(id))
        .then(() => {
          showSuccessToast("Route deleted successfully");
          dispatch(fetchRoute());
        })
        .catch(() => showErrorToast("Failed to delete route"));
    }
  };

  const handleModalClose = () => {
    setFormData({ routeNumber: "", branchCode: "" });
    setShowCreateForm(false);
    setIsEditing(false);
    setEditRouteId(null);
  };

  return (
    <Container className="mt-4">
      <Card className="mb-4 border-0 mybg text-white rounded-4">
        <Card.Body>
          <h4 className="fw-bold mt-2">Route Management</h4>
        </Card.Body>
      </Card>

      <Row className="align-items-center mb-3">
        <Col md={6}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search by Route Number or Branch Code"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6} className="text-end">
          {CreateRoutePermission && (
            <Button variant="primary" onClick={() => setShowCreateForm(true)}>
              + Create New Route
            </Button>
          )}
        </Col>
      </Row>

      <Table responsive bordered striped hover className="text-center">
        <thead className="table-light">
          <tr>
            <th>Route Number</th>
            <th>Branch Code</th>
            {(EditRoutePermission || DeleteRoutePermission) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filteredRoutes.length > 0 ? (
            filteredRoutes.map((r, idx) => (
              <tr key={idx}>
                <td>{r?.routeNumber}</td>
                <td>{r?.branchCode?.branchCode}</td>
                {(EditRoutePermission || DeleteRoutePermission) && (
                  <td>
                    <div className="d-flex gap-2 justify-content-center">
                      {EditRoutePermission && (
                        <Button variant="outline-primary" size="sm" onClick={() => handleEdit(r)}>
                          <i className="fas fa-edit me-1"></i>Edit
                        </Button>
                      )}
                      {DeleteRoutePermission && (
                        <Button variant="outline-danger" size="sm" onClick={() => handleDelete(r._id)}>
                          <i className="fas fa-trash-alt me-1"></i>Delete
                        </Button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-muted">No routes found</td>
            </tr>
          )}
        </tbody>
      </Table>

      <Modal show={showCreateForm} onHide={handleModalClose} size="md" centered>
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? "Update Route" : "Create New Route"}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row className="mb-3">
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Route Number <span className="text-danger">*</span></Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.routeNumber}
                    onChange={(e) => setFormData({ ...formData, routeNumber: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={12} className="mt-3">
                <Form.Group>
                  <Form.Label>Branch Code <span className="text-danger">*</span></Form.Label>
                  <Form.Select
                    value={formData.branchCode}
                    onChange={(e) => setFormData({ ...formData, branchCode: e.target.value })}
                    required
                  >
                    <option value="">Select Branch Code</option>
                    {branchCodes.map((b, i) => (
                      <option key={i} value={b?._id} style={{ color: "black" }}>
                        {b?.branchCode}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleModalClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {isEditing ? "Update Route" : "Create Route"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default RouteManagement;
