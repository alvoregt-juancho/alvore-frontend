// import React, { useState } from "react";
// import { Card, Container, Form, Button, Table, Row, Col } from "react-bootstrap";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";

// const ReportEconomicUnit = () => {
//     const [branch, setBranch] = useState("ALL");
//     const [economicNumber, setEconomicNumber] = useState("ALL");
//     const [dateFilter, setDateFilter] = useState("Today");
//     const [fromDate, setFromDate] = useState("");
//     const [toDate, setToDate] = useState("");

//     // Updated dummyData with fixed reportingTime (instead of random)
//     const dummyData = [
//         { id: 1, date: "2025-05-20", econNum: "EC001", route: "MX01", reportingTime: 7, red: 7, orange: 2 },
//         { id: 2, date: "2025-05-20", econNum: "EC002", route: "MX01", reportingTime: 12, red: 2, orange: 0 },
//         { id: 3, date: "2025-05-20", econNum: "EC003", route: "MX02", reportingTime: 5, red: 0, orange: 1 },
//         { id: 4, date: "2025-05-20", econNum: "EC004", route: "MX02", reportingTime: 9, red: 0, orange: 1 },
//     ];

//     // Calculate totals
//     const totalRedFlags = dummyData.reduce((acc, item) => acc + item.red, 0);
//     const totalOrangeFlags = dummyData.reduce((acc, item) => acc + item.orange, 0);
//     const totalReportingTimeMinutes = dummyData.reduce((acc, item) => acc + item.reportingTime, 0);

//     const handleDownloadPDF = () => {
//         const doc = new jsPDF();
//         doc.setFontSize(14);
//         doc.text("Checklist Report Per Economic Unit", 14, 15);

//         const tableColumn = [
//             "#", "DATE", "ECONOMIC NUMBER", "ROUTE",
//             "REPORTING TIME", "RED FLAGS", "ORANGE FLAGS"
//         ];

//         const tableRows = dummyData.map((item, index) => ([
//             index + 1,
//             item.date,
//             item.econNum,
//             item.route,
//             `${item.reportingTime}m`,
//             item.red,
//             item.orange,
//         ]));

//         // Add total row to PDF tableRows
//         tableRows.push([
//             "",
//             "",
//             "",
//             "Total",
//             `${totalReportingTimeMinutes}m`,
//             totalRedFlags,
//             totalOrangeFlags,
//         ]);

//         autoTable(doc, {
//             head: [tableColumn],
//             body: tableRows,
//             startY: 20,
//             theme: 'grid',
//             styles: { fontSize: 10 },
//             headStyles: { fillColor: [22, 160, 133] },
//             footStyles: { fillColor: [200, 200, 200] },
//             showFoot: 'lastPage',
//         });

//         doc.save("ChecklistReport_EconomicUnit.pdf");
//     };

//     const handleDownloadExcel = () => {
//         const worksheetData = dummyData.map((item, index) => ({
//             "#": index + 1,
//             DATE: item.date,
//             "ECONOMIC NUMBER": item.econNum,
//             ROUTE: item.route,
//             "REPORTING TIME": `${item.reportingTime}m`,
//             "RED FLAGS": item.red,
//             "ORANGE FLAGS": item.orange,
//         }));

//         // Add total row
//         worksheetData.push({
//             "#": "",
//             DATE: "",
//             "ECONOMIC NUMBER": "",
//             ROUTE: "Total",
//             "REPORTING TIME": `${totalReportingTimeMinutes}m`,
//             "RED FLAGS": totalRedFlags,
//             "ORANGE FLAGS": totalOrangeFlags,
//         });

//         const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//         const workbook = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");

//         const excelBuffer = XLSX.write(workbook, {
//             bookType: "xlsx",
//             type: "array",
//         });

//         const blob = new Blob([excelBuffer], {
//             type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         });

//         saveAs(blob, "ChecklistReport_EconomicUnit.xlsx");
//     };

//     return (
//         <Container>
//             {/* Filters */}
//             <Card className="p-3 mb-3">
//                 <Row className="align-items-center g-3">
//                     <Col md={3}>
//                         <Form.Label>Select Date</Form.Label>
//                         <Form.Select
//                             value={dateFilter}
//                             onChange={(e) => setDateFilter(e.target.value)}
//                         >
//                             <option value="Today">Today</option>
//                             <option value="Yesterday">Yesterday</option>
//                             <option value="ThisWeek">This Week</option>
//                             <option value="LastWeek">Last Week</option>
//                             <option value="Custom">Custom Date</option>
//                         </Form.Select>
//                     </Col>
//                     {dateFilter === "Custom" && (
//                         <>
//                             <Col md={2}>
//                                 <Form.Control
//                                     type="date"
//                                     value={fromDate}
//                                     onChange={(e) => setFromDate(e.target.value)}
//                                 />
//                             </Col>
//                             <Col md={2}>
//                                 <Form.Control
//                                     type="date"
//                                     value={toDate}
//                                     onChange={(e) => setToDate(e.target.value)}
//                                 />
//                             </Col>
//                         </>
//                     )}
//                     <Col md={2}>
//                         <Form.Label>Select Branch</Form.Label>
//                         <Form.Select value={branch} onChange={(e) => setBranch(e.target.value)}>
//                             <option value="ALL">ALL</option>
//                             <option value="MX01">MX01</option>
//                             <option value="MX02">MX02</option>
//                             <option value="MX03">MX03</option>
//                         </Form.Select>
//                     </Col>
//                     <Col md={3}>
//                         <Form.Label>ECONOMIC NUMBER</Form.Label>
//                         <Form.Select value={economicNumber} onChange={(e) => setEconomicNumber(e.target.value)}>
//                             <option value="ALL">ALL</option>
//                             <option value="EC001">EC001</option>
//                             <option value="EC002">EC002</option>
//                             <option value="EC003">EC003</option>
//                         </Form.Select>
//                     </Col>
//                     <Col md={2} className="text-end">
//                         <Button variant="primary" className="mt-4 w-100">Get Report</Button>
//                     </Col>
//                 </Row>
//             </Card>

//             {/* Report Table */}
//             <Card className="mb-3">
//                 <Table bordered striped responsive>
//                     <thead>
//                         <tr>
//                             <th>#</th>
//                             <th>DATE</th>
//                             <th>ECONOMIC NUMBER</th>
//                             <th>ROUTE</th>
//                             <th>TOTAL REPORTING TIME</th>
//                             <th>RED FLAG ITEMS</th>
//                             <th>ORANGE FLAG ITEMS</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {dummyData.map((item, index) => (
//                             <tr key={item.id}>
//                                 <td>{index + 1}</td>
//                                 <td>{item.date}</td>
//                                 <td>{item.econNum}</td>
//                                 <td>{item.route}</td>
//                                 <td>{item.reportingTime}m</td>
//                                 <td style={{ color: "red", fontWeight: "bold" }}>
//                                     <a
//                                         href={`/checklist-flags/red/${item.red}`}
//                                         style={{ color: "red", textDecoration: "underline" }}
//                                     >
//                                         {item.red}
//                                     </a>
//                                 </td>
//                                 <td style={{ color: "orange", fontWeight: "bold" }}>
//                                     <a
//                                         href={`/checklist-flags/orange/${item.orange}`}
//                                         style={{ color: "orange", textDecoration: "underline" }}
//                                     >
//                                         {item.orange}
//                                     </a>
//                                 </td>
//                             </tr>
//                         ))}

//                         {/* Total Row */}
//                         <tr style={{ fontWeight: 'bold', backgroundColor: '#f1f1f1' }}>
//                             <td colSpan={4} style={{ textAlign: 'center' }}>Total</td>
//                             <td>{totalReportingTimeMinutes}m</td>
//                             <td style={{ color: 'red' }}>{totalRedFlags}</td>
//                             <td style={{ color: 'orange' }}>{totalOrangeFlags}</td>
//                         </tr>
//                     </tbody>
//                 </Table>
//             </Card>

//             {/* Download Buttons */}
//             <div className="d-flex justify-content-center gap-2 mb-4">
//                 <Button variant="outline-danger" onClick={handleDownloadPDF}>DOWNLOAD PDF</Button>
//                 <Button variant="outline-success" onClick={handleDownloadExcel}>DOWNLOAD EXCEL</Button>
//             </div>
//         </Container>
//     );
// };

// export default ReportEconomicUnit;

// import React from "react";
// import { useLocation } from "react-router-dom";
// import { Card, Col, Container, Row, Table, Form, Button } from "react-bootstrap";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import * as XLSX from "xlsx";

// const dummyData = [
//     { id: 1, date: "2025-05-25", econNum: "EC001", route: "MX01", red: 7, orange: 2 },
//     { id: 2, date: "2025-05-26", econNum: "EC002", route: "MX01", red: 2, orange: 0 },
//     { id: 3, date: "2025-05-20", econNum: "EC003", route: "MX02", red: 0, orange: 1 },
//     { id: 4, date: "2025-05-21", econNum: "EC004", route: "MX02", red: 0, orange: 1 },
// ];

// const ReportEconomicUnit = () => {
//     const location = useLocation();
//     const {
//         branch = "ALL",
//         economicNumber = "ALL",
//         dateFilter = "Today",
//         fromDate = "",
//         toDate = "",
//     } = location.state || {};

//     // Filtering logic
//     const filteredData = dummyData.filter((item) => {
//         const matchesBranch = branch === "ALL" || item.route === branch;
//         const matchesEconomic = economicNumber === "ALL" || item.econNum === economicNumber;

//         const itemDate = new Date(item.date);
//         const today = new Date();
//         today.setHours(0, 0, 0, 0);

//         let matchesDate = true;

//         if (dateFilter === "Today") {
//             matchesDate = item.date === today.toISOString().split("T")[0];
//         } else if (dateFilter === "Yesterday") {
//             const yesterday = new Date(today);
//             yesterday.setDate(today.getDate() - 1);
//             matchesDate = item.date === yesterday.toISOString().split("T")[0];
//         } else if (dateFilter === "ThisWeek") {
//             const firstDay = new Date(today);
//             firstDay.setDate(today.getDate() - today.getDay());
//             const lastDay = new Date(firstDay);
//             lastDay.setDate(firstDay.getDate() + 6);
//             matchesDate = itemDate >= firstDay && itemDate <= lastDay;
//         } else if (dateFilter === "LastWeek") {
//             const firstDayLastWeek = new Date(today);
//             firstDayLastWeek.setDate(today.getDate() - today.getDay() - 7);
//             const lastDayLastWeek = new Date(firstDayLastWeek);
//             lastDayLastWeek.setDate(firstDayLastWeek.getDate() + 6);
//             matchesDate = itemDate >= firstDayLastWeek && itemDate <= lastDayLastWeek;
//         } else if (dateFilter === "Custom" && fromDate && toDate) {
//             matchesDate = itemDate >= new Date(fromDate) && itemDate <= new Date(toDate);
//         }

//         return matchesBranch && matchesEconomic && matchesDate;
//     });

//     const totalRedFlags = filteredData.reduce((acc, item) => acc + item.red, 0);
//     const totalOrangeFlags = filteredData.reduce((acc, item) => acc + item.orange, 0);
//     const totalReportingTimeMinutes = filteredData.reduce((acc, item) => acc + item.reportingTime, 0);
//     const totalReportingTimeHours = (totalReportingTimeMinutes / 60).toFixed(2);

//     const downloadPDF = () => {
//         const doc = new jsPDF();
//         doc.text("Checklist Report - Economic Unit", 14, 10);
//         doc.autoTable({
//             head: [["Economic Unit", "Branch", "Date", "Red Flags", "Orange Flags", "Reporting Time (mins)"]],
//             body: filteredData.map(item => [
//                 item.econNum,
//                 item.route,
//                 item.date,
//                 item.red,
//                 item.orange,
//                 item.reportingTime
//             ]),
//         });
//         doc.save("report.pdf");
//     };

//     const downloadExcel = () => {
//         const ws = XLSX.utils.json_to_sheet(filteredData);
//         const wb = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(wb, ws, "Report");
//         XLSX.writeFile(wb, "report.xlsx");
//     };

//     return (
//         <Container fluid className="mt-4">
//             <Row className="align-items-center g-3">
//                 <Col md={3}>
//                     <Form.Label>Date Filter</Form.Label>
//                     <Form.Control value={dateFilter} readOnly disabled />
//                 </Col>

//                 {dateFilter === "Custom" && (
//                     <>
//                         <Col md={2}>
//                             <Form.Label>From</Form.Label>
//                             <Form.Control type="date" value={fromDate} readOnly disabled />
//                         </Col>
//                         <Col md={2}>
//                             <Form.Label>To</Form.Label>
//                             <Form.Control type="date" value={toDate} readOnly disabled />
//                         </Col>
//                     </>
//                 )}

//                 <Col md={2}>
//                     <Form.Label>Branch</Form.Label>
//                     <Form.Control value={branch} readOnly disabled />
//                 </Col>

//                 <Col md={3}>
//                     <Form.Label>Economic Number</Form.Label>
//                     <Form.Control value={economicNumber} readOnly disabled />
//                 </Col>
//             </Row>

//             <div className="d-flex justify-content-end mb-3">
//                 <Button variant="primary" className="me-2" onClick={downloadPDF}>Download PDF</Button>
//                 <Button variant="success" onClick={downloadExcel}>Download Excel</Button>
//             </div>

//             <Table striped bordered hover>
//                 <thead>
//                     <tr>
//                         <th>Economic Unit</th>
//                         <th>Branch</th>
//                         <th>Date</th>
//                         <th>Red Flags</th>
//                         <th>Orange Flags</th>
//                         <th>Reporting Time (mins)</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {filteredData.length > 0 ? (
//                         filteredData.map((item, index) => (
//                             <tr key={index}>
//                                 <td>{item.econNum}</td>
//                                 <td>{item.route}</td>
//                                 <td>{item.date}</td>
//                                 <td>{item.red}</td>
//                                 <td>{item.orange}</td>
//                                 <td>{item.reportingTime}</td>
//                             </tr>
//                         ))
//                     ) : (
//                         <tr>
//                             <td colSpan="6" className="text-center">No records found</td>
//                         </tr>
//                     )}
//                 </tbody>
//             </Table>
//         </Container>
//     );
// };

// export default ReportEconomicUnit;

import React from "react";
import { useLocation } from "react-router-dom";
import { Container, Card, Table, Form, Button } from "react-bootstrap";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

const dummyData = [
    { id: 1, date: "2025-05-25", econNum: "EC001", route: "MX01", red: 7, orange: 2, reportingTime: 12 },
    { id: 2, date: "2025-05-26", econNum: "EC002", route: "MX01", red: 2, orange: 0, reportingTime: 10 },
    { id: 3, date: "2025-05-20", econNum: "EC003", route: "MX02", red: 0, orange: 1, reportingTime: 9 },
    { id: 4, date: "2025-05-21", econNum: "EC004", route: "MX02", red: 0, orange: 1, reportingTime: 15 },
];

const ReportEconomicUnit = () => {
    const location = useLocation();
    const {
        branch = "ALL",
        economicNumber = "ALL",
        dateFilter = "Today",
        fromDate = "",
        toDate = "",
    } = location.state || {};

    const filteredData = dummyData.filter((item) => {
        const matchesBranch = branch === "ALL" || item.route === branch;
        const matchesEconomic = economicNumber === "ALL" || item.econNum === economicNumber;
        const itemDate = new Date(item.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let matchesDate = true;

        if (dateFilter === "Today") {
            matchesDate = item.date === today.toISOString().split("T")[0];
        } else if (dateFilter === "Yesterday") {
            const yesterday = new Date(today);
            yesterday.setDate(today.getDate() - 1);
            matchesDate = item.date === yesterday.toISOString().split("T")[0];
        } else if (dateFilter === "ThisWeek") {
            const firstDay = new Date(today);
            firstDay.setDate(today.getDate() - today.getDay());
            const lastDay = new Date(firstDay);
            lastDay.setDate(firstDay.getDate() + 6);
            matchesDate = itemDate >= firstDay && itemDate <= lastDay;
        } else if (dateFilter === "LastWeek") {
            const firstDayLastWeek = new Date(today);
            firstDayLastWeek.setDate(today.getDate() - today.getDay() - 7);
            const lastDayLastWeek = new Date(firstDayLastWeek);
            lastDayLastWeek.setDate(firstDayLastWeek.getDate() + 6);
            matchesDate = itemDate >= firstDayLastWeek && itemDate <= lastDayLastWeek;
        } else if (dateFilter === "Custom" && fromDate && toDate) {
            matchesDate = itemDate >= new Date(fromDate) && itemDate <= new Date(toDate);
        }

        return matchesBranch && matchesEconomic && matchesDate;
    });

    const totalRedFlags = filteredData.reduce((acc, item) => acc + item.red, 0);
    const totalOrangeFlags = filteredData.reduce((acc, item) => acc + item.orange, 0);
    const totalReportingTime = filteredData.reduce((acc, item) => acc + item.reportingTime, 0);

    const downloadPDF = () => {
        const doc = new jsPDF();
        doc.text("Checklist Report - Economic Unit", 14, 10);
        doc.autoTable({
            head: [["#", "Date", "Economic Number", "Branch", "Reporting Time (mins)", "Red Flags", "Orange Flags"]],
            body: filteredData.map((item, index) => [
                index + 1,
                item.date,
                item.econNum,
                item.route,
                item.reportingTime,
                item.red,
                item.orange,
            ]).concat([
                ["", "", "Total", "", `${totalReportingTime}m`, totalRedFlags, totalOrangeFlags],
            ]),
        });
        doc.save("EconomicUnitReport.pdf");
    };

    const downloadExcel = () => {
        const excelData = filteredData.map((item, index) => ({
            "#": index + 1,
            "Date": item.date,
            "Economic Number": item.econNum,
            "Branch": item.route,
            "Reporting Time": item.reportingTime,
            "Red Flags": item.red,
            "Orange Flags": item.orange,
        }));

        excelData.push({
            "#": "",
            "Date": "",
            "Economic Number": "Total",
            "Branch": "",
            "Reporting Time": `${totalReportingTime}m`,
            "Red Flags": totalRedFlags,
            "Orange Flags": totalOrangeFlags,
        });

        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");
        XLSX.writeFile(workbook, "EconomicUnitReport.xlsx");
    };

    return (
        <Container>
            <Card className="mb-3 p-3">
                <Form className="mb-3 d-flex flex-wrap gap-2">
                    <Form.Group className="mb-2">
                        <Form.Label>Date Filter</Form.Label>
                        <Form.Control type="text" readOnly value={dateFilter} />
                    </Form.Group>
                    {dateFilter === "Custom" && (
                        <>
                            <Form.Group className="mb-2">
                                <Form.Label>From Date</Form.Label>
                                <Form.Control type="date" readOnly value={fromDate} />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>To Date</Form.Label>
                                <Form.Control type="date" readOnly value={toDate} />
                            </Form.Group>
                        </>
                    )}
                    <Form.Group className="mb-2">
                        <Form.Label>Branch</Form.Label>
                        <Form.Control type="text" readOnly value={branch} />
                    </Form.Group>
                    <Form.Group className="mb-2">
                        <Form.Label>Economic Number</Form.Label>
                        <Form.Control type="text" readOnly value={economicNumber} />
                    </Form.Group>
                </Form>
            </Card>

            <Card>
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Date</th>
                            <th>Economic Number</th>
                            <th>Route</th>
                            <th>Reporting Time (mins)</th>
                            <th style={{ color: "red" }}>Red Flags</th>
                            <th style={{ color: "orange" }}>Orange Flags</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.length > 0 ? (
                            <>
                                {filteredData.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>
                                        <td>{item.date}</td>
                                        <td>{item.econNum}</td>
                                        <td>{item.route}</td>
                                        <td>{item.reportingTime}</td>
                                        <td style={{ color: "red" }}>{item.red}</td>
                                        <td style={{ color: "orange" }}>{item.orange}</td>
                                    </tr>
                                ))}
                                <tr style={{ fontWeight: 'bold', backgroundColor: '#f1f1f1' }}>
                                    <td colSpan={4} className="text-center">Total</td>
                                    <td>{totalReportingTime}m</td>
                                    <td style={{ color: 'red' }}>{totalRedFlags}</td>
                                    <td style={{ color: 'orange' }}>{totalOrangeFlags}</td>
                                </tr>
                            </>
                        ) : (
                            <tr>
                                <td colSpan="7" className="text-center text-muted">No records found</td>
                            </tr>
                        )}
                    </tbody>
                </Table>

                <div className="mb-3 px-3">
                    <Button variant="success" className="me-2" onClick={downloadExcel}>
                        Download Excel
                    </Button>
                    <Button variant="danger" onClick={downloadPDF}>
                        Download PDF
                    </Button>
                </div>
            </Card>
        </Container>
    );
};

export default ReportEconomicUnit;
