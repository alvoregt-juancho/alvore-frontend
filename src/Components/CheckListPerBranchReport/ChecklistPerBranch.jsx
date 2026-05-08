import React, { useEffect, useState } from "react";
import {
    Table, Container, Card, Button, Modal, Form, Row, Col, Spinner, Alert, Badge
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
    checklistperbranch,
    fetchFilledChecklistByBranch
} from "../../Redux/Slice/ReportSlice";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const ChecklistPerBranch = () => {
    const dispatch = useDispatch();
    const { checklistperbranchData, fetchFilledChecklistByBranchs, loading } = useSelector((state) => state.report);

    const [branchSearch, setBranchSearch] = useState("");
    const [selectedBranch, setSelectedBranch] = useState("ALL");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [pendingRange, setPendingRange] = useState("");
    const [complianceRange, setComplianceRange] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [showFlagModal, setShowFlagModal] = useState(false);
    const [flagDetails, setFlagDetails] = useState({ type: "", questions: [] });
    const [showReportModal, setShowReportModal] = useState(false);

    const handleShowFlags = (type, questions) => {
        setFlagDetails({ type, questions });
        setShowFlagModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    useEffect(() => {
        dispatch(checklistperbranch());
    }, [dispatch]);

    const filteredData = checklistperbranchData?.data?.filter((item) => {
        if (selectedBranch !== "ALL" && item.branchName !== selectedBranch) return false;
        if (branchSearch.trim() && !item.branchName.toLowerCase().includes(branchSearch.toLowerCase())) return false;
        if (fromDate && new Date(item.createdAt) < new Date(fromDate)) return false;
        if (toDate) {
            const to = new Date(toDate);
            to.setHours(23, 59, 59, 999);
            if (new Date(item.createdAt) > to) return false;
        }
        if (pendingRange && parseFloat(item.PendingPercentage) > parseFloat(pendingRange)) return false;
        if (complianceRange && parseFloat(item.TotalCompliance) < parseFloat(complianceRange)) return false;
        return true;
    });

    const totals = filteredData?.reduce(
        (acc, item) => {
            acc.required += Number(item.RequiredReports || 0);
            acc.filled += Number(item.FilledReports || 0);
            acc.pending += Number(item.PendingReports || 0);
            return acc;
        },
        { required: 0, filled: 0, pending: 0 }
    );

    const handleFilledClick = (branchId, branchName) => {
        setModalTitle(`Filled Reports - ${branchName}`);
        dispatch(fetchFilledChecklistByBranch(branchId)).then(() => {
            setShowModal(true);
        });
    };
    // ✅ Data ko remap karne ka helper function
    const formatExportData = (data) => {
        return data.map((item) => ({
            Branch: item.branchName,
            Required: item.RequiredReports,
            Filled: item.filledRequiredReports,
            Pending: item.pendingRequiredReports,
            "% Pending": item.pendingPercentage,
            "Compliance %": item.filledPercentage,
        }));
    };
const handleExportExcel = (data, fileName) => {
    if (!data || data.length === 0) return;

    const filterRows = [
        ["Branch",  selectedBranch || "ALL"],
        ["Date From", fromDate || "-"],
        ["Date To", toDate || "-"],
    ];

    // 🔹 Data ko remap karo custom sequence ke liye
    const formatted = data.map((item) => ({
        Branch: item.branchName,
        Required: item.RequiredReports,
        Filled: item.filledRequiredReports,
        Pending: item.pendingRequiredReports,
        "% Pending": item.pendingPercentage,
        "Compliance %": item.filledPercentage,
    }));

    // 🔹 Nayi worksheet banao
    const ws = XLSX.utils.aoa_to_sheet(filterRows); // pehle filters daal do
    XLSX.utils.sheet_add_json(ws, formatted, {
        origin: -1, // filters ke neeche data start hoga
        header: ["Branch", "Required", "Filled", "Pending", "% Pending", "Compliance %"]
    });

    // 🔹 Workbook banao aur sheet add karo
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Checklist Report");

    // 🔹 File save karo
    XLSX.writeFile(wb, `${fileName}.xlsx`);
};




    const handleExportPDF = (data, fileName) => {
        if (!data || data.length === 0) return;

        const formatted = formatExportData(data);

        const doc = new jsPDF();
        doc.setFontSize(12);
        doc.text(`Branch: ${selectedBranch}`, 14, 15);
        doc.text(`Date From: ${fromDate || "-"} To: ${toDate || "-"}`, 14, 25);

        // Headings & Rows
        const headers = [["Branch", "Required", "Filled", "Pending", "% Pending", "Compliance %"]];
        const rows = formatted.map((row) => Object.values(row));

        doc.autoTable({
            startY: 40,
            head: headers,
            body: rows,
        });

        doc.save(`${fileName}.pdf`);
    };



    const resetFilters = () => {
        setBranchSearch("");
        setSelectedBranch("ALL");
        setFromDate("");
        setToDate("");
        setPendingRange("");
        setComplianceRange("");
    };
    
// ✅ Filled Reports Export
const handleExportExcelFilled = (data, fileName) => {
    if (!data || data.length === 0) return;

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

    XLSX.writeFile(wb, `${fileName}.xlsx`);
};

const handleExportPDFFilled = (data, fileName) => {
    if (!data || data.length === 0) return;

    const formatted = data.map((check, idx) => ({
        "#": idx + 1,
        Date: check.date,
        Route: check.route,
        "Economic No": check.economicNo,
        Red: check.red?.length || 0,
        Orange: check.orange?.length || 0,
        Green: check.green?.length || 0,
    }));

    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text("Filled Checklist Reports", 14, 15);

    const headers = [["#", "Date", "Route", "Economic No", "Red", "Orange", "Green"]];
    const rows = formatted.map((row) => Object.values(row));

    doc.autoTable({ startY: 30, head: headers, body: rows });
    doc.save(`${fileName}.pdf`);
};

    const branchList = ["ALL", ...new Set(checklistperbranchData?.data?.map(item => item.branchName))];

    return (
        <Container className="mt-4">
            <Card className="p-4 shadow-lg border-0 rounded-4">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h3 className="fw-bold mb-1">Checklist Per Branch</h3>
                        <small className="text-muted">Track compliance & pending reports branch-wise</small>
                    </div>
                    <Button
                        variant="success"
                        className="rounded-pill px-4 fw-semibold shadow-sm"
                        onClick={() => setShowReportModal(true)}
                    >
                        <i className="bi bi-download me-2"></i> Get Report
                    </Button>
                </div>

                {/* Filters */}
                <Row className="mb-4 g-3">
                    <Col md={3}>
                        <Form.Control
                            type="text"
                            placeholder="🔍 Search branch..."
                            className="shadow-sm"
                            value={branchSearch}
                            onChange={(e) => setBranchSearch(e.target.value)}
                        />
                    </Col>
                    <Col md={2}>
                        <Form.Select
                            className="shadow-sm"
                            value={selectedBranch}
                            onChange={(e) => setSelectedBranch(e.target.value)}
                        >
                            {branchList.map((branch, idx) => (
                                <option key={idx} value={branch}>{branch}</option>
                            ))}
                        </Form.Select>
                    </Col>
                    <Col md={2}><Form.Control className="shadow-sm" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} /></Col>
                    <Col md={2}><Form.Control className="shadow-sm" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} /></Col>
                    <Col md={2}>
                        <Button variant="outline-secondary" className="w-100 rounded-pill shadow-sm" onClick={resetFilters}>
                            <i className="bi bi-arrow-repeat me-1"></i> Reset
                        </Button>
                    </Col>
                </Row>
                <div style={{ maxHeight: "500px", overflowY: "auto" }}>
                    <Table striped hover responsive className="text-center align-middle shadow-sm rounded-3 overflow-hidden">
                        <thead className="table-dark sticky-top">
                            <tr>
                                <th>#</th>
                                <th>Branch</th>
                                <th>Required</th>
                                <th>Filled</th>
                                <th>Pending</th>
                                <th>% Pending</th>
                                <th>Compliance %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="7"><Spinner animation="border" /></td></tr>
                            ) : filteredData?.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <tr key={item.branchName}>
                                        <td>{index + 1}</td>
                                        <td>{item.branchName}</td>
                                        <td>{item.RequiredReports}</td>
                                        <td>
                                            <Button
                                                variant="link"
                                                className="p-0 text-decoration-underline fw-semibold"
                                                onClick={() => handleFilledClick(item._id, item.branchName)}
                                            >
                                                {item.filledRequiredReports}
                                            </Button>
                                        </td>
                                        <td>{item.pendingRequiredReports}</td>
                                        {/* Pending % as progress bar */}
                                        <td>
                                            <div className="progress" style={{ height: "20px" }}>
                                                <div
                                                    className={`progress-bar ${parseFloat(item.pendingPercentage) > 50 ? "bg-danger" : "bg-success"}`}
                                                    role="progressbar"
                                                    style={{ width: `${item.pendingPercentage}%` }}
                                                >
                                                    {item.pendingPercentage}%
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="progress" style={{ height: "20px" }}>
                                                <div
                                                    className={`progress-bar ${parseFloat(item.filledPercentage) < 50 ? "bg-danger" : "bg-primary"}`}
                                                    role="progressbar"
                                                    style={{ width: `${item.filledPercentage}%` }}
                                                >
                                                    {item.filledPercentage}%
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7">
                                        <Alert variant="light" className="m-0">No data found.</Alert>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                        {/* ✅ Total Row */}
                        {filteredData?.length > 0 && (() => {
                            // Calculate totals
                            const totalRequired = filteredData.reduce((acc, item) => acc + (item.RequiredReports || 0), 0);
                            const totalFilled = filteredData.reduce((acc, item) => acc + (item.filledRequiredReports || 0), 0);
                            const totalPending = filteredData.reduce((acc, item) => acc + (item.pendingRequiredReports || 0), 0);

                            const totalPendingPercentage = totalRequired > 0 ? ((totalPending / totalRequired) * 100).toFixed(2) : 0;
                            const totalCompliancePercentage = totalRequired > 0 ? ((totalFilled / totalRequired) * 100).toFixed(2) : 0;

                            return (
                                <tfoot className="table-secondary fw-bold">
                                    <tr>
                                        <td colSpan="2">Total</td>
                                        <td>{totalRequired}</td>
                                        <td>{totalFilled}</td>
                                        <td>{totalPending}</td>
                                        <td>{totalPendingPercentage}%</td>
                                        <td>{totalCompliancePercentage}%</td>
                                    </tr>
                                </tfoot>
                            );
                        })()}
                    </Table>
                </div>


            </Card>

            {/* Report Modal */}
            <Modal show={showReportModal} onHide={() => setShowReportModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <div>
                        <Modal.Title>Applied Filters & Report</Modal.Title>
                        <small className="text-muted">Overview of filtered branch reports</small>
                    </div>
                </Modal.Header>
                <Modal.Body>
                    <div className="mb-3">
                        <p><strong>Branch:</strong> {selectedBranch}</p>
                        <p><strong>Date From:</strong> {fromDate || "-"}  <strong>To:</strong> {toDate || "-"}</p>
                    </div>

                    <div className="d-flex justify-content-end mb-2">
                        {filteredData?.length > 0 && (
                            <>
                                <Button size="sm" className="me-2 rounded-pill shadow-sm" onClick={() => handleExportExcel(filteredData, "ChecklistReport")}>
                                    <i className="bi bi-file-earmark-excel me-1"></i> Excel
                                </Button>
                                <Button size="sm" variant="danger" className="rounded-pill shadow-sm" onClick={() => handleExportPDF(filteredData, "ChecklistReport")}>
                                    <i className="bi bi-file-earmark-pdf me-1"></i> PDF
                                </Button>
                            </>
                        )}
                    </div>

                    <Table striped bordered hover responsive className="text-center align-middle">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Branch</th>
                                <th>Required</th>
                                <th>Filled</th>
                                <th>Pending</th>
                                <th>% Pending</th>
                                <th>Compliance %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData?.length > 0 ? (
                                filteredData.map((item, idx) => (
                                    <tr key={idx}>
                                        <td>{idx + 1}</td>
                                        <td>{item.branchName}</td>
                                        <td>{item.RequiredReports}</td>
                                        <td>{item.filledRequiredReports}</td>
                                        <td>{item.pendingRequiredReports}</td>
                                        <td>{item.pendingPercentage}%</td>
                                        <td>{item.filledPercentage}%</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="7">No data for applied filters.</td></tr>
                            )}
                        </tbody>
                    </Table>
                </Modal.Body>
            </Modal>

            {/* Filled Report Modal */}
            <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
                <Modal.Header closeButton>
                    <div>
                        <Modal.Title>{modalTitle}</Modal.Title>
                        <small className="text-muted">Detailed breakdown of filled reports</small>
                    </div>
                </Modal.Header>
                <Modal.Body>
                    <div className="d-flex justify-content-end mb-2">
                        <Button size="sm" className="me-2 rounded-pill shadow-sm" onClick={() => handleExportExcelFilled(fetchFilledChecklistByBranchs, "FilledReports")}>
                            <i className="bi bi-file-earmark-excel me-1"></i> Excel
                        </Button>
                        <Button size="sm" variant="danger" className="rounded-pill shadow-sm" onClick={() => handleExportPDFFilled(fetchFilledChecklistByBranchs, "FilledReports")}>
                            <i className="bi bi-file-earmark-pdf me-1"></i> PDF
                        </Button>
                    </div>
                    <Table striped bordered hover responsive className="text-center">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Route</th>
                                <th>Economic No</th>
                                <th>Red</th>
                                <th>Orange</th>
                                <th>Green</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fetchFilledChecklistByBranchs?.length > 0 ? (
                                fetchFilledChecklistByBranchs.map((check, idx) => (
                                    <tr key={idx}>
                                        <td>{idx + 1}</td>

                                        <td>{check.date}</td>
                                        <td>{check.route}</td>
                                        <td>{check.economicNo}</td>
                                        <td>
                                            <Button variant="link" className="p-0" onClick={() => handleShowFlags("Red", check.red || [])}>
                                                {check.red?.length || 0}
                                            </Button>
                                        </td>
                                        <td>
                                            <Button variant="link" className="p-0" onClick={() => handleShowFlags("Orange", check.orange || [])}>
                                                {check.orange?.length || 0}
                                            </Button>
                                        </td>
                                        <td>{check.green?.length || 0}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="7">No filled checklists found.</td></tr>
                            )}
                        </tbody>
                    </Table>
                </Modal.Body>
            </Modal>

            {/* Flags Modal */}
            <Modal show={showFlagModal} onHide={() => setShowFlagModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <div>
                        <Modal.Title>{flagDetails.type} Flags</Modal.Title>
                        <small className="text-muted">Questions marked under {flagDetails.type}</small>
                    </div>
                </Modal.Header>
                <Modal.Body>
                    {flagDetails.questions.length > 0 ? (
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Flag</th>
                                    <th>Question</th>
                                    <th>Answer</th>
                                    <th>Comment</th>
                                </tr>
                            </thead>
                            <tbody>
                                {flagDetails.questions.map((q, idx) => {
                                    // 🔹 Decide flag color & label dynamically
                                    const flagType = q.flagType || flagDetails.type; // backend se aaye to use karo
                                    const flagLabel = flagType?.toUpperCase();
                                    const flagClass =
                                        flagLabel === "RED"
                                            ? "text-danger"
                                            : flagLabel === "ORANGE"
                                                ? "text-warning"
                                                : "text-secondary";

                                    return (
                                        <tr key={idx}>
                                            <td>{idx + 1}</td>
                                            <td className={`fw-bold ${flagClass}`}>{flagLabel}</td>
                                            <td>{q.question}</td>
                                            <td className="text-dark fw-bold">{q.answer}</td>
                                            <td>{q.comment ?? "—"}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </Table>
                    ) : (
                        <p>No {flagDetails.type.toLowerCase()} flags found.</p>
                    )}
                </Modal.Body>
            </Modal>

        </Container>
    );
};

export default ChecklistPerBranch;
