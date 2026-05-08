import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Table,
  Form,
  Button,
  InputGroup,
  Modal,
  Row,
  Col,
} from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { FaSearch, FaFilePdf, FaFileExcel } from "react-icons/fa";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useDispatch, useSelector } from "react-redux";
import {
  checklistanswerroutedata,
  fetchFilledChecklistByBranch,
} from "../../Redux/Slice/ReportSlice";

const ReportChecklistPerRoute = () => {
  const dispatch = useDispatch();
  const { routeReport } = useSelector((state) => state.report);

  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [routeFilter, setRouteFilter] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // 🔹 For Report Modal
  const [showReportModal, setShowReportModal] = useState(false);

  // 🔹 For Flag Modal
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [modalTitle, setModalTitle] = useState("");

  const location = useLocation();
  const { branch = "ALL" } = location.state || {};

  useEffect(() => {
    dispatch(checklistanswerroutedata());
  }, [dispatch]);

  // 🔹 Filtered Data
  useEffect(() => {
    if (routeReport?.data) {
      let data = [...routeReport.data];

      if (branch !== "ALL") {
        data = data.filter((item) => item.BranchId === branch);
      }

      if (routeFilter !== "ALL") {
        data = data.filter((item) => item.RouteId === routeFilter);
      }

      if (search.trim()) {
        data = data.filter(
          (item) =>
            item.RouteName.toLowerCase().includes(search.toLowerCase()) ||
            (item.EconomicNumber &&
              item.EconomicNumber.toLowerCase().includes(search.toLowerCase()))
        );
      }

      // date filter
      if (fromDate && toDate) {
        const from = new Date(fromDate);
        const to = new Date(toDate);
        data = data.filter((item) => {
          const itemDate = new Date(item.LastFilledAt); // ✅ Corrected
          return itemDate >= from && itemDate <= to;
        });
      }

      setFilteredData(data);
    }
  }, [routeReport, branch, routeFilter, search, fromDate, toDate]);

  // 📄 PDF Export
  // 📄 PDF Export (with filters)
  const handleDownloadPDF = (data, filename = "ChecklistReportPerRoute.pdf") => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("Checklist Report Per Route", 14, 15);

    // 🔹 Filter Summary
    doc.setFontSize(11);
    let y = 25;
    doc.text(
      `Route: ${routeFilter === "ALL"
        ? "All Routes"
        : routeReport?.data?.find((r) => r.RouteId === routeFilter)?.RouteName ||
        "—"
      }`,
      14,
      y
    );
    y += 6;

    // Format date range properly
    const formattedFrom = fromDate
      ? new Date(fromDate).toLocaleDateString("en-GB")
      : "—";
    const formattedTo = toDate
      ? new Date(toDate).toLocaleDateString("en-GB")
      : "—";

    doc.text(`Date Range: ${formattedFrom} - ${formattedTo}`, 14, y);

    // 🔹 Table Data (without Drivers column)
    const tableRows = data.map((item, index) => [
      index + 1,
      item.LastFilledAt
        ? new Date(item.LastFilledAt).toLocaleString()
        : "Not filled yet",
      item.RouteName,
      item.EconomicNumber,
      item.RedFlag,
      item.OrangeFlag,
    ]);

    autoTable(doc, {
      head: [["#", "Date", "Route", "Economic No", "Red Flags", "Orange Flags"]],
      body: tableRows,
      startY: y + 8,
      theme: "grid",
      styles: { fontSize: 10 },
      headStyles: { fillColor: [22, 160, 133] },
    });

    doc.save(filename);
  };

  // 📊 Excel Export
  const handleDownloadExcel = (data, filename = "ChecklistReportPerRoute.xlsx") => {

    const formatted = data.map((check, idx) => ({
      "#": idx + 1,
      Date: check.date,
      Route: check.route,
      "Economic No": check.economicNo,
      Red: check.red?.length || 0,
      Orange: check.orange?.length || 0,
      Green: check.green?.length || 0,
    }));

    const ws = XLSX.utils.json_to_sheet(formatted);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Filled Reports");

    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  // 🔹 Show Flag Details Modal
  const handleShowModal = (type, branchId, routeId, routeName) => {
    setModalTitle(
      type === "red"
        ? `Red Flag Details - ${routeName}`
        : type === "orange"
          ? `Orange Flag Details - ${routeName}`
          : `Green Flag Details - ${routeName}`
    );

    dispatch(fetchFilledChecklistByBranch(branchId)).then((res) => {
      if (Array.isArray(res.payload)) {
        let collectedFlags = [];

        res.payload.forEach((record) => {
          if (record.routeId === routeId || record.route === routeName) {
            if (type === "red" && record.red?.length) {
              collectedFlags.push(...record.red);
            }
            if (type === "orange" && record.orange?.length) {
              collectedFlags.push(...record.orange);
            }
            if (type === "green" && record.green?.length) {
              collectedFlags.push(...record.green);
            }
          }
        });

        setModalData(collectedFlags);
      } else {
        setModalData([]);
      }
      setShowModal(true);
    });
  };

  const handleResetFilters = () => {
    setSearch("");
    setRouteFilter("ALL");
    setFromDate("");
    setToDate("");
  };

  return (
    <Container fluid>
      <Card className="mb-4 shadow-lg border-0 rounded-4">
        <h3 className="fw-bold my-4 border-bottom pb-2 m-3">
          Checklist Answer Report
        </h3>
        <Card.Body className="rounded-3 mb-3">
          <Row className="g-3 align-items-end">
            <Col xs={12} sm={6} md={2}>
              <Form.Label className="fw-semibold">🔍 Search</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-white">
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search route or number..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </InputGroup>
            </Col>

            <Col xs={12} sm={6} md={2}>
              <Form.Label className="fw-semibold">🛣️ Route</Form.Label>
              <Form.Select
                value={routeFilter}
                onChange={(e) => setRouteFilter(e.target.value)}
              >
                <option value="ALL">All Routes</option>
                {routeReport?.data?.map((r, idx) => (
                  <option key={idx} value={r.RouteId}>
                    {r.RouteName}
                  </option>
                ))}
              </Form.Select>
            </Col>

            <Col xs={12} sm={6} md={2}>
              <Form.Label className="fw-semibold">📅 From</Form.Label>
              <Form.Control
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </Col>

            <Col xs={12} sm={6} md={2}>
              <Form.Label className="fw-semibold">📅 To</Form.Label>
              <Form.Control
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </Col>

            <Col xs={6} sm={3} md={2}>
              <Button
                variant="success"
                className="w-100 fw-bold shadow-sm"
                onClick={() => setShowReportModal(true)}
              >
                📊 Get Report
              </Button>
            </Col>

            <Col xs={6} sm={3} md={2}>
              <Button
                variant="outline-secondary"
                className="w-100 fw-bold shadow-sm"
                onClick={handleResetFilters}
              >
                ♻️ Reset
              </Button>
            </Col>
          </Row>
        </Card.Body>

        {/* 📋 Stylish Table */}
        <Card.Body>
          <Table
            hover
            responsive
            bordered
            className="align-middle text-center table-striped"
          >
            <thead className="table-dark sticky-top">
              <tr>
                <th>#</th>
                <th>Economic Number</th>
                <th>Date</th>

                <th>🚨 Red Flag Items</th>
                <th>⚠️ Orange Flag Items</th>
                <th>✅ Green Flag Items</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length ? (
                <>
                  {filteredData.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{item.EconomicNumber}</td>

                      <td>
                        {item.LastFilledAt
                          ? new Date(item.LastFilledAt).toLocaleString()
                          : "Not filled yet"}
                      </td>
                      <td>
                        <span
                          className="text-danger fw-bold"
                          style={{
                            cursor: "pointer",
                            textDecoration: "underline",
                          }}
                          onClick={() =>
                            handleShowModal(
                              "red",
                              item.BranchId,
                              item.RouteId,
                              item.RouteName
                            )
                          }
                        >
                          {item.RedFlag}
                        </span>
                      </td>

                      <td>
                        <span
                          className="text-warning fw-bold"
                          style={{
                            cursor: "pointer",
                            textDecoration: "underline",
                          }}
                          onClick={() =>
                            handleShowModal(
                              "orange",
                              item.BranchId,
                              item.RouteId,
                              item.RouteName
                            )
                          }
                        >
                          {item.OrangeFlag}
                        </span>
                      </td>
                      <td>
                        <span
                          className="text-success fw-bold"
                        >
                          {item.GreenFlag}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {/* ✅ Total Row */}
                  <tr className="table-secondary fw-bold">
                    <td colSpan="3" className="text-center">
                      Total
                    </td>
                    <td className="text-black">
                      {filteredData.reduce(
                        (sum, item) => sum + (Number(item.RedFlag) || 0),
                        0
                      )}
                    </td>
                    <td className="text-black">
                      {filteredData.reduce(
                        (sum, item) => sum + (Number(item.OrangeFlag) || 0),
                        0
                      )}
                    </td>
                    <td className="text-black">
                      {filteredData.reduce(
                        (sum, item) => sum + (Number(item.GreenFlag) || 0),
                        0
                      )}
                    </td>
                  </tr>
                </>
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-5">
                    <div className="text-muted">
                      <h5>🚫 No Data Available</h5>
                      <p className="mb-0">Try changing filters or reset them</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* 🔹 Report Modal */}
      <Modal
        show={showReportModal}
        onHide={() => setShowReportModal(false)}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Report Preview</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {/* 🔹 Export Buttons */}
          <div className="d-flex justify-content-end mb-3">
            <Button
              variant="success"
              size="sm"
              className="me-2"
              onClick={() =>
                handleDownloadExcel(filteredData, "FilteredReport.xlsx")
              }
            >
              <FaFileExcel className="me-1" /> Excel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() =>
                handleDownloadPDF(filteredData, "FilteredReport.pdf")
              }
            >
              <FaFilePdf className="me-1" /> PDF
            </Button>
          </div>

          <Table bordered hover responsive className="align-middle text-center">
            <thead className="table-secondary">
              <tr>
                <th>#</th>
                <th>Economic Number</th>
                <th>Date</th>
                <th>Red Flags</th>
                <th>Orange Flags</th>
                <th>Green Flags</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length ? (
                filteredData.map((item, idx) => (
                  <tr key={idx}>
                    <td>{idx + 1}</td>
                    <td>{item.EconomicNumber}</td>

                    <td>
                      {item.LastFilledAt
                        ? new Date(item.LastFilledAt).toLocaleString()
                        : "Not filled yet"}
                    </td>
                    <td className="fw-bold text-danger">{item.RedFlag}</td>
                    <td className="fw-bold text-warning">{item.OrangeFlag}</td>
                    <td className="fw-bold text-success">{item.GreenFlag}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center text-muted py-4">
                    🚫 No data available.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Modal.Body>
      </Modal>

      {/* 🔹 Modal for Flag Details */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        size="lg"
        centered
      >
        <Modal.Header closeButton className="border-0 bg-white">
          <Modal.Title className="fw-bold text-dark">
            {modalTitle}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="bg-light rounded">
          {modalData.length ? (
            <Table
              bordered
              hover
              responsive
              className="align-middle text-center shadow-sm rounded overflow-hidden"
            >
              <thead className="table-secondary">
                <tr>
                  <th>#</th>
                  <th>Flag</th>
                  <th>Question</th>
                  <th>Answer</th>
                  <th>Comment</th>
                </tr>
              </thead>
              <tbody>
                {modalData.map((item, idx) => (
                  <tr key={idx}>
                    <td>{idx + 1}</td>
                    <td
                      className={`fw-bold ${modalTitle.toLowerCase().includes("red")
                        ? "text-danger"
                        : modalTitle.toLowerCase().includes("orange")
                          ? "text-warning"
                          : "text-success"
                        }`}
                    >
                      {modalTitle}
                    </td>
                    <td className="fw-semibold text-dark">{item.question}</td>
                    <td>{item.answer || "-"}</td>
                    <td className="text-muted">{item.comment || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-center text-muted py-4">
              🚫 No details available.
            </p>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ReportChecklistPerRoute;
