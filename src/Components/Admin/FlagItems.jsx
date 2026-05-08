import React, { useState } from "react";
import {
    Card,
    Container,
    Table,
    Button,
    Badge,
    Row,
    Col,
    Form,
    Modal,
} from "react-bootstrap";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
    FileEarmarkPdf,
    FileEarmarkExcel,
    ArrowLeftCircle,
} from "react-bootstrap-icons";

const FlagItems = () => {
    // Filters
    const [route, setRoute] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    // Modal
    const [showModal, setShowModal] = useState(false);

    // Dummy backend data (replace with API)
    const allData = [
        {
            route: "MX01-R01",
            date: "2025-05-23",
            flagType: "red",
            question: "Was seatbelt worn?",
            reply: "No",
            comment: "Driver forgot to wear belt",
        },
        {
            route: "MX01-R01",
            date: "2025-05-23",
            flagType: "red",
            question: "Speed check?",
            reply: "Above limit",
            comment: "",
        },
        {
            route: "MX01-R02",
            date: "2025-05-23",
            flagType: "orange",
            question: "Air pressure checked?",
            reply: "Low",
            comment: "Checked before departure",
        },
    ];

    const [filteredData, setFilteredData] = useState([]);

    // Apply filter
    const handleGetReport = () => {
        let filtered = allData;

        if (route) {
            filtered = filtered.filter((item) =>
                item.route.toLowerCase().includes(route.toLowerCase())
            );
        }

        if (fromDate) {
            filtered = filtered.filter((item) => item.date >= fromDate);
        }

        if (toDate) {
            filtered = filtered.filter((item) => item.date <= toDate);
        }

        setFilteredData(filtered);
        setShowModal(true);
    };

    // Export PDF
    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text("Checklist Report", 14, 15);

        const tableColumn = ["#", "Route", "Date", "Flag Type", "Question", "Reply", "Comment"];
        const tableRows = filteredData.map((item, idx) => [
            idx + 1,
            item.route,
            item.date,
            item.flagType.toUpperCase(),
            item.question,
            item.reply,
            item.comment || "—",
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
            theme: "striped",
            styles: { fontSize: 10 },
            headStyles: { fillColor: [108, 117, 125] },
        });

        doc.save("ChecklistReport.pdf");
    };

    // Export Excel
    const handleDownloadExcel = () => {
        const worksheetData = filteredData.map((item, index) => ({
            "#": index + 1,
            Route: item.route,
            Date: item.date,
            "Flag Type": item.flagType.toUpperCase(),
            Question: item.question,
            Reply: item.reply,
            Comment: item.comment || "—",
        }));

        const worksheet = XLSX.utils.json_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");

        const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
        const blob = new Blob([excelBuffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        saveAs(blob, "ChecklistReport.xlsx");
    };

    return (
        <Container fluid className="py-3">
            <Card className="border-0 shadow-sm">
                <Card.Body>
                    {/* Heading */}
                    <h4 className="fw-bold mb-4">🧾 Checklist Report Generator</h4>

                    {/* Filters */}
                    <Row className="align-items-end g-3 mb-4">
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Search Route</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter route..."
                                    value={route}
                                    onChange={(e) => setRoute(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group>
                                <Form.Label>From Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    value={fromDate}
                                    onChange={(e) => setFromDate(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group>
                                <Form.Label>To Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    value={toDate}
                                    onChange={(e) => setToDate(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={2} className="text-end">
                            <Button variant="primary" className="w-100" onClick={handleGetReport}>
                                Get Report
                            </Button>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            {/* Modal */}
            <Modal size="lg" show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Checklist Report</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {filteredData.length > 0 ? (
                        <Table striped hover responsive bordered className="align-middle shadow-sm">
                            <thead className="table-dark">
                                <tr>
                                    <th>#</th>
                                    <th>Route</th>
                                    <th>Date</th>
                                    <th>Flag Type</th>
                                    <th>Question</th>
                                    <th>Reply</th>
                                    <th>Comment</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, idx) => (
                                    <tr key={idx}>
                                        <td>{idx + 1}</td>
                                        <td>{item.route}</td>
                                        <td>{item.date}</td>
                                        <td>
                                            <Badge bg={item.flagType === "red" ? "danger" : "warning"}>
                                                {item.flagType.toUpperCase()}
                                            </Badge>
                                        </td>
                                        <td>{item.question}</td>
                                        <td>{item.reply}</td>
                                        <td>{item.comment || "—"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    ) : (
                        <p className="text-muted text-center">No records found for selected filters.</p>
                    )}
                </Modal.Body>
                <Modal.Footer className="d-flex justify-content-between">
                    <div>
                        <Button variant="danger" onClick={handleDownloadPDF} disabled={filteredData.length === 0}>
                            <FileEarmarkPdf className="me-1" /> PDF
                        </Button>
                        <Button variant="success" onClick={handleDownloadExcel} className="ms-2" disabled={filteredData.length === 0}>
                            <FileEarmarkExcel className="me-1" /> Excel
                        </Button>
                    </div>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default FlagItems;
