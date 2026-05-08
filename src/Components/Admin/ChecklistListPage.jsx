import React from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import ChecklistList from "../../Components/Admin/CheckListList";

const ShowChecklistPage = () => {
  return (
    <Container fluid className="bg-light min-vh-100 p-3">
      <Card className="mb-4 shadow-sm">
        <Card.Body className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between mybg text-white rounded">
          <div>
            <h5 className="fw-bold mb-1">🌟 ADMINISTRATION PANEL</h5>
            <p className="mb-0 small">
              Designed for administrators or management users who require
              comprehensive access to monitor, manage, and control various
              aspects of the system.
            </p>
          </div>
        </Card.Body>
      </Card>

      <Row className="mb-3 align-items-center">
        <Col xs={12} md={6}>
          <h5 className="fw-bold">Checklists</h5>
        </Col>
        <Col xs={12} md={6} className="d-flex justify-content-md-end mt-2 mt-md-0">
          <Button as={Link} to="/createcheaklistpage" variant="primary">
            Create New Checklis
          </Button>
        </Col>
      </Row>

      <ChecklistList />
    </Container>
  );
};

export default ShowChecklistPage;
