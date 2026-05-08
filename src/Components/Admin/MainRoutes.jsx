import React, { useState, useEffect } from "react";
import {
  Form, Button, Container, Row, Col, Card, Table,
  InputGroup, FormControl, Pagination
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchRoute, createRoute, deleteRoute, editRoute,
  getallbranchcode, geteconomicnumber, getallusers
} from "../../Redux/Slice/RouteSlice";

const MainRoutes = () => {
  const dispatch = useDispatch();

  const routes = useSelector((state) => state.routes.routes || []);
  const branchCodes = useSelector((state) => state.routes.branchCodes || []);
  const economicNumbers = useSelector((state) => state.routes.economicNumbers || []);
  const users = useSelector((state) => state.routes.getallusers?.data || []);

  const [showRoutes, setShowRoutes] = useState(false);
  const [search, setSearch] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    routeNumber: "",
    economicNumber: "",
    branchCode: "",
    username: "",
  });

  useEffect(() => {
    dispatch(fetchRoute());
    dispatch(getallbranchcode());
    dispatch(geteconomicnumber());
    dispatch(getallusers());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.routeNumber || !formData.branchCode || !formData.economicNumber || !formData.username) {
      alert("Please fill all fields");
      return;
    }

    if (isEditMode) {
      dispatch(editRoute({ id: editId, updatedData: formData }));
    } else {
      dispatch(createRoute(formData));
    }

    dispatch(fetchRoute());
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      routeNumber: "",
      economicNumber: "",
      branchCode: "",
      username: "",
    });
    setIsEditMode(false);
    setEditId(null);
  };

  const handleEdit = (route) => {
    setFormData({
      routeNumber: route.routeNumber,
      economicNumber: route.economicNumber,
      branchCode: route.branchCode,
      username: route.username,
    });
    setIsEditMode(true);
    setEditId(route._id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this route?")) {
      dispatch(deleteRoute(id));
      dispatch(fetchRoute());
    }
  };

  const filteredRoutes = routes.filter((r) =>
    [r.routeNumber, r.economicNumber, r.branchCode, r.branchName, r.username]
      .some((field) =>
        field?.toLowerCase().includes(search.toLowerCase())
      )
  );

  return (
    <Container className="mt-4">
      {/* Header Card */}
      <Card className="mb-4 border-0 mybg text-white" style={{ borderRadius: "12px" }}>
        <Card.Body>
          <h4 className="fw-bold">🔆 ADMINISTRATION PANEL</h4>
          <p className="mb-0">
            Designed for Admins or Managers who need full control <br />
            to monitor and manage system operations.
          </p>
        </Card.Body>
      </Card>

      {/* Form Section */}
      <Form onSubmit={handleSubmit}>
        <Row className="mb-4">
          <Col md={6}>
            <Form.Group>
              <Form.Label><span>*</span> Route Number</Form.Label>
              <Form.Control
                type="text"
                value={formData.routeNumber}
                placeholder="Enter Route Number"
                onChange={(e) => setFormData({ ...formData, routeNumber: e.target.value })}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label><span>*</span> Branch Code</Form.Label>
              <Form.Select
                value={formData.branchCode}
                onChange={(e) => {
                  const branchCode = e.target.value;
                  setFormData({ ...formData, branchCode });
                  dispatch(geteconomicnumber({ branchCode }));
                }}
              >
                <option>Select Branch Code</option>
                {branchCodes.map((b, i) => (
                  <option key={i} value={b.branchCode}>{b.branchCode}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={6}>
            <Form.Group>
              <Form.Label><span>*</span> Economic Number</Form.Label>
              <Form.Select
                value={formData.economicNumber}
                onChange={(e) => setFormData({ ...formData, economicNumber: e.target.value })}
              >
                <option>Select Economic Number</option>
                {economicNumbers.map((e, i) => (
                  <option key={i} value={e.unitNumber}>{e.unitNumber}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label><span>*</span> Username</Form.Label>
              <Form.Select
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              >
                <option>Select Username</option>
                {users.map((u, i) => (
                  <option key={i} value={u.username}>{u.username}</option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        {/* Form Buttons */}
        <div className="d-flex justify-content-end mb-3">
          <Button variant="outline-secondary" onClick={resetForm}>Cancel</Button>
          <Button className="ms-2" type="submit">{isEditMode ? "Update" : "Create"}</Button>
        </div>

        {/* Toggle Table */}
        <div className="text-center">
          <Button variant="outline-info" onClick={() => setShowRoutes(!showRoutes)}>
            {showRoutes ? "Hide Routes" : "Show Routes"}
          </Button>
        </div>
      </Form>

      {/* Table Section */}
      {showRoutes && (
        <div className="mt-5">
          <InputGroup className="mb-3" style={{ maxWidth: "300px" }}>
            <FormControl
              placeholder="Search routes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </InputGroup>

          <Table hover responsive>
            <thead className="bg-light">
              <tr>
                <th>Route Number</th>
                <th>Economic Unit</th>
                <th>Branch Code</th>
                <th>Branch Name</th>
                <th>User</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoutes.map((r, idx) => (
                <tr key={idx}>
                  <td>{r.routeNumber}</td>
                  <td>{r.economicNumber}</td>
                  <td>{r.branchCode}</td>
                  <td>{r.branchName}</td>
                  <td>{r.username}</td>
                  <td>
                    <Button variant="link" className="p-0 text-primary" onClick={() => handleEdit(r)}>
                      Edit
                    </Button>
                    <Button variant="link" className="p-0 text-danger ms-3" onClick={() => handleDelete(r._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* Pagination Placeholder */}
          <div className="d-flex justify-content-end">
            <Pagination>
              <Pagination.Prev disabled />
              <Pagination.Item active>{1}</Pagination.Item>
              <Pagination.Next disabled />
            </Pagination>
          </div>
        </div>
      )}
    </Container>
  );
};

export default MainRoutes;
