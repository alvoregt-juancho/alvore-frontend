import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Table,
  Container,
  Card,
  Modal,
  Button,
} from "react-bootstrap";
import { fetchFilledChecklistByBranch } from "../../Redux/Slice/ReportSlice";
import { fetchBranches } from "../../Redux/Slice/branchSlice.js";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const FilledChecklist = () => {
  const { branchId } = useParams();
  const dispatch = useDispatch();
  const { fetchFilledChecklistByBranchs, loading } = useSelector((state) => state.report);
  const { branches } = useSelector((state) => state.branches);

  const [showModal, setShowModal] = useState(false);
  const [selectedFlagData, setSelectedFlagData] = useState([]);
  const [flagType, setFlagType] = useState("RED");
  const [totals, setTotals] = useState({ red: 0, orange: 0, green: 0 });

  useEffect(() => {
    if (branchId) {
      dispatch(fetchFilledChecklistByBranch(branchId));
    }
    dispatch(fetchBranches());
  }, [dispatch, branchId]);

  useEffect(() => {
    if (fetchFilledChecklistByBranchs?.length > 0) {
      const totalRed = fetchFilledChecklistByBranchs.reduce((sum, item) => sum + item.red.length, 0);
      const totalOrange = fetchFilledChecklistByBranchs.reduce((sum, item) => sum + item.orange.length, 0);
      const totalGreen = fetchFilledChecklistByBranchs.reduce((sum, item) => sum + item.green.length, 0);
      setTotals({ red: totalRed, orange: totalOrange, green: totalGreen });
    }
  }, [fetchFilledChecklistByBranchs]);

  const branchName = branches.find((b) => b._id === branchId)?.branchName || "";

  const [selectedItemInfo, setSelectedItemInfo] = useState(null);

  const handleOpenModal = (type, data, item) => {
    console.log(data, "iiiiiiiiiiiiiiiii");
    setFlagType(type);
    setSelectedFlagData(data);
    setSelectedItemInfo(item); // store full item details
    setShowModal(true);
  };


  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedFlagData([]);
  };

  const exportToExcel = () => {
    const data = fetchFilledChecklistByBranchs.map((item, index) => ({
      Sr: index + 1,
      Date: item.date,
      Route: item.route,
      EconomicNo: item.economicNo,
      RedFlags: item.red.length,
      OrangeFlags: item.orange.length,
      GreenFlags: item.green.length,
    }));

    // 👉 Add total row at the end
    data.push({
      Sr: "",
      Date: "",
      Route: "",
      EconomicNo: "Total",
      RedFlags: totals.red,
      OrangeFlags: totals.orange,
      GreenFlags: totals.green,
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");

    XLSX.writeFile(workbook, `FilledChecklist_${branchName}.xlsx`);
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Filled Checklist -", 14, 10);

    // Second line (branch name on next line)
    doc.text(`Branch: ${branchName}`, 14, 18);

    const tableData = fetchFilledChecklistByBranchs.map((item, index) => [
      index + 1,
      item.date,
      item.route,
      item.economicNo,
      item.red.length,
      item.orange.length,
      item.green.length,
    ]);

    // 👉 Add total row at the end
    tableData.push([
      "", "", "", "Total",
      totals.red,
      totals.orange,
      totals.green
    ]);

    autoTable(doc, {
      head: [["#", "Date", "Route", "Economic No", "Red", "Orange", "Green"]],
      body: tableData,
      startY: 20,
    });

    doc.save(`FilledChecklist_${branchName}.pdf`);
  };

  const exportModalToExcel = () => {
    if (!selectedItemInfo || selectedFlagData.length === 0) return;

    const wb = XLSX.utils.book_new();

    // Header Info
    const infoSheet = XLSX.utils.aoa_to_sheet([
      ["BRANCH", branchName],
      ["ROUTE", selectedItemInfo.route],
      ["DATE", selectedItemInfo.date],
      ["ECONOMIC NO", selectedItemInfo.economicNo],
    ]);
    XLSX.utils.book_append_sheet(wb, infoSheet, "Details");

    // Flag Table
    const tableData = selectedFlagData.map((flag, index) => ({
      "#": index + 1,
      FLAGS: flagType,
      "CHECKLIST QUESTION": flag.question,
      "CHECKLIST REPLY": flag.answer,
      "CHECKLIST COMMENTS": flag.comment || "-",
    }));

    const flagSheet = XLSX.utils.json_to_sheet(tableData);
    XLSX.utils.book_append_sheet(wb, flagSheet, "Flag Data");

    XLSX.writeFile(wb, `FlagDetails_${flagType}_${branchName}.xlsx`);
  };
  const exportModalToPDF = () => {
    if (!selectedItemInfo || selectedFlagData.length === 0) return;

    const doc = new jsPDF();

    // Header info
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Flag Details", 14, 10);

    doc.setFont("helvetica", "normal");
    doc.text(`BRANCH: ${branchName}`, 14, 18);
    doc.text(`ROUTE: ${selectedItemInfo.route}`, 14, 26);
    doc.text(`DATE: ${selectedItemInfo.date}`, 14, 34);
    doc.text(`ECONOMIC NO: ${selectedItemInfo.economicNo}`, 14, 42);

    // Table
    const tableData = selectedFlagData.map((flag, idx) => [
      idx + 1,
      flagType,
      flag.question,
      flag.answer,
      flag.comment || "-",
    ]);

    autoTable(doc, {
      head: [["#", "FLAGS", "CHECKLIST QUESTION", "CHECKLIST REPLY", "CHECKLIST COMMENTS"]],
      body: tableData,
      startY: 50,
    });

    doc.save(`FlagDetails_${flagType}_${branchName}.pdf`);
  };

  console.log("fetchFilledChecklistByBranchs",fetchFilledChecklistByBranchs);
  return (
    <Container className="mt-4">
      <Card className="p-3 shadow-sm">
        <h5 className="mb-3 fw-bold">Filled Checklists</h5>
        <h5 className="mb-3 fw-bold">Branch: {branchName}</h5>

        {loading ? (
          <p>Loading...</p>
        ) : fetchFilledChecklistByBranchs?.length > 0 ? (
          <>
            <Table striped bordered hover responsive className="text-center align-middle">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Route</th>
                  <th>Economic No</th>
                  <th>Red Flags</th>
                  <th>Orange Flags</th>
                  <th>Green Flags</th>
                </tr>
              </thead>
              <tbody>
                {fetchFilledChecklistByBranchs.map((item, index) => (
                  <tr key={index}>
                    <td>{item.sr}</td>
                    <td>{item.date}</td>
                    <td>{item.route}</td>
                    <td>{item.economicNo}</td>

                    <td>
                      <Button
                        variant="link"
                        onClick={() => handleOpenModal("RED", item.red, item)}
                        disabled={item.red.length === 0}
                        style={{ color: "red", textDecoration: "underline" }}
                      >
                        {item.red.length}
                      </Button>
                    </td>

                    <td>
                      <Button
                        variant="link"
                        onClick={() => handleOpenModal("ORANGE", item.orange, item)}
                        disabled={item.orange.length === 0}
                        style={{ color: "orange", textDecoration: "underline" }}
                      >
                        {item.orange.length}
                      </Button>
                    </td>

                    <td>{item.green.length}</td>
                  </tr>
                ))}

                {/* 🧮 Total Row */}
                <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>
                  <td colSpan="4" className="text-end">Total:</td>
                  <td style={{ color: "red" }}>{totals.red}</td>
                  <td style={{ color: "orange" }}>{totals.orange}</td>
                  <td style={{ color: "green" }}>{totals.green}</td>
                </tr>
              </tbody>
            </Table>

            <div className="d-flex justify-content-end gap-2 mt-3">
              <Button variant="success" onClick={exportToExcel}>Export to Excel</Button>
              <Button variant="danger" onClick={exportToPDF}>Export to PDF</Button>
            </div>
          </>
        ) : (
          <p>No filled checklists found.</p>
        )}
      </Card>

      {/* Modal for Flag Details */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{flagType} Flag Details</Modal.Title>

        </Modal.Header>

        <Modal.Body>
          {selectedItemInfo && (
            <div className="mb-3" style={{ lineHeight: "1.5" }}>
              <div><b>BRANCH:</b> {branchName}</div>
              <div><b>ROUTE:</b> {selectedItemInfo.route}</div>
              <div><b>DATE:</b> {selectedItemInfo.date}</div>
              <div><b>Economic No:</b> {selectedItemInfo.economicNo}</div>
            </div>
          )}
          <Table striped bordered hover responsive className="text-center align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th style={{ color: flagType === "RED" ? "red" : "orange" }}>FLAGS</th>
                <th>CHECKLIST QUESTION</th>
                <th>CHECKLIST REPLY</th>
                <th>CHECKLIST COMMENTS</th>
              </tr>
            </thead>
            <tbody>
              {selectedFlagData.length > 0 ? (
                selectedFlagData.map((flag, idx) => (
                  <tr key={idx}>
                    <td>{idx + 1}</td>
                    <td style={{ fontWeight: "bold", color: flagType === "RED" ? "red" : "orange" }}>
                      {flagType}
                    </td>
                    <td>{flag.question}</td>
                    <td>{flag.answer}</td>
                    <td>{flag.comment || "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No data found.</td>
                </tr>
              )}
            </tbody>

          </Table>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={exportModalToExcel}>
            Export to Excel
          </Button>
          <Button variant="danger" onClick={exportModalToPDF}>
            Export to PDF
          </Button>
        </Modal.Footer>

      </Modal>
    </Container>
  );
};

export default FilledChecklist;
