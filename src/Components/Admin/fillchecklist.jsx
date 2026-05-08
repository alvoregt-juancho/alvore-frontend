// Model1.js
import React from "react";
import { Table } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

// Dummy Data (Replace with props or API data)
const checklistData = [
  {
    question: "Condensed in Good Condition",
    answer: "Yes",
    comment: "All good.",
  },
  {
    question: "Brakes in Good Working Order",
    answer: "No",
    comment: "Rear brakes need replacement.",
  },
  {
    question: "Tires Have Proper Tread Depth",
    answer: "NA",
    comment: "-",
  },
];

const Model1 = () => {
  return (
    <div
      className="p-4 rounded-4 shadow bg-white"
      style={{
        width: "100%",
        maxWidth: "800px",
        margin: "30px auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h5 className="fw-bold text-center mb-4 text-success">
        Filled Checklist Summary
      </h5>
      <Table striped bordered hover responsive>
        <thead className="table-dark text-center">
          <tr>
            <th>#</th>
            <th>Question</th>
            <th>Answer</th>
            <th>Comment</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {checklistData.map((item, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{item.question}</td>
              <td>
                <span
                  className={`badge ${
                    item.answer === "Yes"
                      ? "bg-success"
                      : item.answer === "No"
                      ? "bg-danger"
                      : "bg-secondary"
                  }`}
                >
                  {item.answer}
                </span>
              </td>
              <td>{item.comment}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Model1;
