// ChecklistModal.js
import React from "react";
import { Modal, Button } from "react-bootstrap";
import Model1 from "./Model1"; // make sure the path is correct

const ChecklistModal = ({ show, handleClose }) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg" centered scrollable>
      <Modal.Header closeButton>
        <Modal.Title>Fill Checklist</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Model1 />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ChecklistModal;
