import React from "react";
import { Container, Card, Button, Row, Col, Table } from "react-bootstrap";
import { Link } from "react-router-dom";

const ShowChecklistPage = () => {
  // Example dummy data
  const checklistData = [
    {
      title: "Daily Equipment Check",
      category: "Maintenance",
      branches: "Head Office",
      startTime: "08:00 AM",
      endTime: "10:00 AM"
    },
    {
      title: "Monthly Safety Audit",
      category: "Safety",
      branches: "Factory",
      startTime: "09:00 AM",
      endTime: "12:00 PM"
    }
  ];

  return (
    <Container fluid className="bg-light min-vh-100 p-3">
      <Card className="mb-4 shadow-sm">
        <Card.Body className="d-flex align-items-center justify-content-between mybg text-white rounded">
          <div>
            <h5 className="fw-bold mb-1">🌟 ADMINISTRATION PANEL</h5>
            <p className="mb-0 small">
              Designed For Administrators Or Management Users Who Require
              Comprehensive Access To Monitor, Manage And Control Various
              Aspects Of The System.
            </p>
          </div>
        </Card.Body>
      </Card>

      <Row className="mb-3 align-items-center">
        <Col md={6}>
          <h5><strong>Checklists</strong></h5>
        </Col>
        <Col md={6} className="d-flex justify-content-end">
          <Link to="/createchecklistpage">
            <Button className="d-flex align-items-center btn-checklist">
              Create New Checklis
            </Button>
          </Link>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table responsive bordered hover>
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Checklist Title</th>
                <th>Unit Categories</th>
                <th>Branches</th>
                <th>Reporting Start Time</th>
                <th>Reporting End Time</th>
              </tr>
            </thead>
            <tbody>
              {checklistData.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.branches}</td>
                  <td>{item.startTime}</td>
                  <td>{item.endTime}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ShowChecklistPage;
