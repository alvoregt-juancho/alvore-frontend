// import React, { useState } from "react";
// import {
//     Card,
//     Container,
//     Form,
//     Button,
//     Table,
//     Row,
//     Col,
// } from "react-bootstrap";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import autoTable from 'jspdf-autotable';





// const ReportChecklistPerBranch = () => {
//     const [dateRange, setDateRange] = useState("Today");
//     const [branch, setBranch] = useState("ALL");
//     const [dateFilter, setDateFilter] = useState("All");
//     const [applyClicked, setApplyClicked] = useState(false);
//     const [fromDate, setFromDate] = useState("");
//     const [toDate, setToDate] = useState("");

//     const dummyData = [
//         { id: 1, route: "Route A", required: 6, filled: 6, pending: 0, pendingPct: "0%", compliance: "100%", reportingTime: "10m" },
//         { id: 2, route: "Route B", required: 6, filled: 4, pending: 2, pendingPct: "33%", compliance: "67%", reportingTime: "8m" },
//     ];

//     const handleApplyFilters = () => {
//         setApplyClicked(!applyClicked);
//     };

//     const handleDownloadPDF = () => {
//         const doc = new jsPDF();

//         doc.setFontSize(14);
//         doc.text("Checklist Report", 14, 15);

//         const tableColumn = [
//             "#", "ROUTE", "REQUIRED", "FILLED", "PENDING",
//             "% PENDING", "COMPLIANCE", "REPORTING TIME"
//         ];

//         const tableRows = dummyData.map((item, index) => ([
//             index + 1,
//             item.route,
//             item.required,
//             item.filled,
//             item.pending,
//             item.pendingPct,
//             item.compliance,
//             item.reportingTime,
//         ]));

//         autoTable(doc, {
//             head: [tableColumn],
//             body: tableRows,
//             startY: 20,
//             theme: 'grid',
//             styles: {
//                 fontSize: 10,
//             },
//             headStyles: {
//                 fillColor: [22, 160, 133],
//             },
//         });

//         doc.save("ChecklistReport.pdf");
//     };



//     const handleDownloadExcel = () => {
//         const worksheetData = dummyData.map((item, index) => ({
//             "#": index + 1,
//             ROUTE: item.route,
//             "REQUIRED REPORTS": item.required,
//             "FILLED REPORTS": item.filled,
//             "PENDING REPORTS": item.pending,
//             "% PENDING REPORTS": item.pendingPct,
//             "TOTAL COMPLIANCE": item.compliance,
//             "TOTAL REPORTING TIME": item.reportingTime,
//         }));

//         const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//         const workbook = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");

//         const excelBuffer = XLSX.write(workbook, {
//             bookType: "xlsx",
//             type: "array",
//         });

//         const blob = new Blob([excelBuffer], {
//             type:
//                 "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         });

//         saveAs(blob, "ChecklistReport.xlsx");
//     };



//     return (
//         <Container>

//             <div className="d-flex flex-wrap gap-2 mb-3">
//                 <Form.Select value={branch} onChange={(e) => setBranch(e.target.value)} style={{ width: "180px" }}>
//                     <option value="">All Branches</option>
//                     <option value="MX01">MX01</option>
//                     <option value="MX02">MX02</option>
//                     <option value="MX03">MX03</option>
//                 </Form.Select>

//                 <Form.Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} style={{ width: "180px" }}>
//                     <option value="All">All</option>
//                     <option value="Today">Today</option>
//                     <option value="Yesterday">Yesterday</option>
//                     <option value="ThisWeek">This Week</option>
//                     <option value="LastWeek">Last Week</option>
//                     <option value="ThisMonth">This Month</option>
//                     <option value="LastMonth">Last Month</option>
//                     <option value="Last30Days">Last 30 Days</option>
//                     <option value="Custom">Custom</option>
//                 </Form.Select>

//                 {dateFilter === "Custom" && (
//                     <>
//                         <Form.Control type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={{ width: "160px" }} />
//                         <Form.Control type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={{ width: "160px" }} />
//                     </>
//                 )}

//                 <Button variant="primary" onClick={handleApplyFilters}>Apply Filters</Button>
//                 <Button variant="outline-success">Get Report</Button>
//             </div>

//             {/* Table */}
//             <Card className="mb-3">
//                 <Table responsive striped bordered hover>
//                     <thead>
//                         <tr>
//                             <th>#</th>
//                             <th>ROUTE</th>
//                             <th>REQUIRED REPORTS</th>
//                             <th>FILLED REPORTS</th>
//                             <th>PENDING REPORTS</th>
//                             <th>% PENDING REPORTS</th>
//                             <th>TOTAL COMPLIANCE</th>
//                             <th>TOTAL REPORTING TIME</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {dummyData.map((item, index) => (
//                             <tr key={item.id}>
//                                 <td>{index + 1}</td>
//                                 <td><u>{item.route}</u></td>
//                                 <td>{item.required}</td>
//                                 <td>
//                                     <a href={`/cheaklisteconomicunit`} style={{ color: "blue", textDecoration: "underline" }}>
//                                         {item.filled}
//                                     </a>
//                                 </td>
//                                 <td>{item.pending}</td>
//                                 <td>{item.pendingPct}</td>
//                                 <td>{item.compliance}</td>
//                                 <td>{item.reportingTime}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </Table>
//             </Card>

//             <div className="d-flex justify-content-end gap-2 mb-4">
//                 <Button variant="outline-danger" onClick={handleDownloadPDF}>DOWNLOAD PDF</Button>
//                 <Button variant="outline-success" onClick={handleDownloadExcel}>DOWNLOAD EXCEL</Button>
//             </div>
//         </Container>
//     );
// };

// export default ReportChecklistPerBranch;

// import React, { useState } from "react";
// import {
//     Card,
//     Container,
//     Form,
//     Button,
//     Table,
// } from "react-bootstrap";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import autoTable from "jspdf-autotable";

// const ReportChecklistPerBranch = () => {
//     const [dateRange, setDateRange] = useState("Today");
//     const [branch, setBranch] = useState("ALL");
//     const [dateFilter, setDateFilter] = useState("All");
//     const [applyClicked, setApplyClicked] = useState(false);
//     const [fromDate, setFromDate] = useState("");
//     const [toDate, setToDate] = useState("");

//     const dummyData = [
//         { id: 1, route: "Route A", required: 6, filled: 6, pending: 0, pendingPct: "0%", compliance: "100%", reportingTime: "10m" },
//         { id: 2, route: "Route B", required: 6, filled: 4, pending: 2, pendingPct: "33%", compliance: "67%", reportingTime: "8m" },
//     ];

//     // Calculate totals
//     const totalRequired = dummyData.reduce((sum, item) => sum + item.required, 0);
//     const totalFilled = dummyData.reduce((sum, item) => sum + item.filled, 0);
//     const totalPending = dummyData.reduce((sum, item) => sum + item.pending, 0);

//     // For percentage columns, you can either calculate weighted average or leave empty
//     // Here, let's calculate total pending % as (totalPending / totalRequired)*100
//     const totalPendingPct = totalRequired
//         ? ((totalPending / totalRequired) * 100).toFixed(0) + "%"
//         : "0%";

//     // For compliance, calculate weighted average based on required reports
//     const totalCompliance = totalRequired
//         ? (
//             dummyData.reduce((sum, item) => sum + (parseInt(item.compliance) * item.required), 0) /
//             totalRequired
//         ).toFixed(0) + "%"
//         : "0%";

//     // For reporting time (e.g., "10m", "8m"), convert to minutes, sum, then display total in minutes
//     const totalReportingTimeMinutes = dummyData.reduce((sum, item) => {
//         const mins = parseInt(item.reportingTime.replace("m", "")) || 0;
//         return sum + mins;
//     }, 0);

//     const totalReportingTime = totalReportingTimeMinutes + "m";

//     const handleApplyFilters = () => {
//         setApplyClicked(!applyClicked);
//     };

//     const handleDownloadPDF = () => {
//         const doc = new jsPDF();

//         doc.setFontSize(14);
//         doc.text("Checklist Report", 14, 15);

//         const tableColumn = [
//             "#", "ROUTE", "REQUIRED", "FILLED", "PENDING",
//             "% PENDING", "COMPLIANCE", "REPORTING TIME"
//         ];

//         const tableRows = dummyData.map((item, index) => ([
//             index + 1,
//             item.route,
//             item.required,
//             item.filled,
//             item.pending,
//             item.pendingPct,
//             item.compliance,
//             item.reportingTime,
//         ]));

//         // Add totals row at end
//         tableRows.push([
//             "Total",
//             "",
//             "",
//             "",
//             totalPending,
//             totalPendingPct,
//             totalCompliance,
//             totalReportingTime,
//         ]);

//         autoTable(doc, {
//             head: [tableColumn],
//             body: tableRows,
//             startY: 20,
//             theme: 'grid',
//             styles: {
//                 fontSize: 10,
//             },
//             headStyles: {
//                 fillColor: [22, 160, 133],
//             },
//             footStyles: {
//                 fillColor: [180, 180, 180],
//                 fontStyle: 'bold',
//             },
//         });

//         doc.save("ChecklistReport.pdf");
//     };

//     const handleDownloadExcel = () => {
//         const worksheetData = dummyData.map((item, index) => ({
//             "#": index + 1,
//             ROUTE: item.route,
//             "REQUIRED REPORTS": item.required,
//             "FILLED REPORTS": item.filled,
//             "PENDING REPORTS": item.pending,
//             "% PENDING REPORTS": item.pendingPct,
//             "TOTAL COMPLIANCE": item.compliance,
//             "TOTAL REPORTING TIME": item.reportingTime,
//         }));

//         // Add totals row to excel data
//         worksheetData.push({
//             "#": "Total",
//             ROUTE: "",
//             "REQUIRED REPORTS": "",
//             "FILLED REPORTS": "",
//             "PENDING REPORTS": totalPending,
//             "% PENDING REPORTS": totalPendingPct,
//             "TOTAL COMPLIANCE": totalCompliance,
//             "TOTAL REPORTING TIME": totalReportingTime,
//         });

//         const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//         const workbook = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");

//         const excelBuffer = XLSX.write(workbook, {
//             bookType: "xlsx",
//             type: "array",
//         });

//         const blob = new Blob([excelBuffer], {
//             type:
//                 "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         });

//         saveAs(blob, "ChecklistReport.xlsx");
//     };

//     return (
//         <Container>

//             <div className="d-flex flex-wrap gap-2 mb-3">
//                 <Form.Select value={branch} onChange={(e) => setBranch(e.target.value)} style={{ width: "180px" }}>
//                     <option value="">All Branches</option>
//                     <option value="MX01">MX01</option>
//                     <option value="MX02">MX02</option>
//                     <option value="MX03">MX03</option>
//                 </Form.Select>

//                 <Form.Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} style={{ width: "180px" }}>
//                     <option value="All">All</option>
//                     <option value="Today">Today</option>
//                     <option value="Yesterday">Yesterday</option>
//                     <option value="ThisWeek">This Week</option>
//                     <option value="LastWeek">Last Week</option>
//                     <option value="ThisMonth">This Month</option>
//                     <option value="LastMonth">Last Month</option>
//                     <option value="Last30Days">Last 30 Days</option>
//                     <option value="Custom">Custom</option>
//                 </Form.Select>

//                 {dateFilter === "Custom" && (
//                     <>
//                         <Form.Control type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={{ width: "160px" }} />
//                         <Form.Control type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={{ width: "160px" }} />
//                     </>
//                 )}

//                 <Button variant="primary" onClick={handleApplyFilters}>Apply Filters</Button>
//                 <Button variant="outline-success">Get Report</Button>
//             </div>

//             {/* Table */}
//             <Card className="mb-3">
//                 <Table responsive striped bordered hover>
//                     <thead>
//                         <tr>
//                             <th>#</th>
//                             <th>ROUTE</th>
//                             <th>REQUIRED REPORTS</th>
//                             <th>FILLED REPORTS</th>
//                             <th>PENDING REPORTS</th>
//                             <th>% PENDING REPORTS</th>
//                             <th>TOTAL COMPLIANCE</th>
//                             <th>TOTAL REPORTING TIME</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {dummyData.map((item, index) => (
//                             <tr key={item.id}>
//                                 <td>{index + 1}</td>
//                                 <td><u>{item.route}</u></td>
//                                 <td>{item.required}</td>
//                                 <td>
//                                     <a href={`/cheaklisteconomicunit`} style={{ color: "blue", textDecoration: "underline" }}>
//                                         {item.filled}
//                                     </a>
//                                 </td>
//                                 <td>{item.pending}</td>
//                                 <td>{item.pendingPct}</td>
//                                 <td>{item.compliance}</td>
//                                 <td>{item.reportingTime}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                     <tfoot>
//                         <tr style={{ fontWeight: 'bold', backgroundColor: '#e9ecef' }}>
//                             <td>Total</td>
//                             <td></td>
//                             <td></td>
//                             <td></td>
//                             <td>{totalPending}</td>
//                             <td>{totalPendingPct}</td>
//                             <td>{totalCompliance}</td>
//                             <td>{totalReportingTime}</td>
//                         </tr>
//                     </tfoot>
//                 </Table>
//             </Card>

//             <div className="d-flex justify-content-end gap-2 mb-4">
//                 <Button variant="outline-danger" onClick={handleDownloadPDF}>DOWNLOAD PDF</Button>
//                 <Button variant="outline-success" onClick={handleDownloadExcel}>DOWNLOAD EXCEL</Button>
//             </div>
//         </Container>
//     );
// };

// export default ReportChecklistPerBranch;


import React, { useState, useEffect } from "react";
import {
    Card,
    Container,
    Form,
    Button,
    Table,
} from "react-bootstrap";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import autoTable from "jspdf-autotable";
import { useLocation } from "react-router-dom";

const ReportChecklistPerBranch = () => {
    const location = useLocation();

    // Receive filters from navigation state, provide defaults if none
    const {
        branch = "",
        dateFilter = "All",
        fromDate = "",
        toDate = ""
    } = location.state || {};

    const [filteredData, setFilteredData] = useState([]);

    const dummyData = [
        {
            id: 1,
            route: "Route A",
            required: 6,
            filled: 6,
            pending: 0,
            pendingPct: "0%",
            compliance: "100%",
            reportingTime: "10m",
            branch: "MX01",
            date: "2025-05-26",
        },
        {
            id: 2,
            route: "Route B",
            required: 6,
            filled: 4,
            pending: 2,
            pendingPct: "33%",
            compliance: "67%",
            reportingTime: "8m",
            branch: "MX02",
            date: "2025-05-25",
        },
        {
            id: 3,
            route: "Route C",
            required: 5,
            filled: 2,
            pending: 3,
            pendingPct: "60%",
            compliance: "40%",
            reportingTime: "6m",
            branch: "MX01",
            date: "2025-05-20",
        }
    ];

    // Filter data based on received filters
    useEffect(() => {
        let filtered = dummyData;

        if (branch) {
            filtered = filtered.filter(item => item.branch === branch);
        }

        const today = new Date();
        if (dateFilter && dateFilter !== "All") {
            filtered = filtered.filter(item => {
                const itemDate = new Date(item.date);
                if (dateFilter === "Today") {
                    return itemDate.toDateString() === today.toDateString();
                }
                if (dateFilter === "Yesterday") {
                    const yesterday = new Date(today);
                    yesterday.setDate(today.getDate() - 1);
                    return itemDate.toDateString() === yesterday.toDateString();
                }
                if (dateFilter === "Last7Days") {
                    const lastWeek = new Date(today);
                    lastWeek.setDate(today.getDate() - 7);
                    return itemDate >= lastWeek && itemDate <= today;
                }
                if (dateFilter === "Custom") {
                    const from = new Date(fromDate);
                    const to = new Date(toDate);
                    return itemDate >= from && itemDate <= to;
                }
                return true;
            });
        }

        setFilteredData(filtered);
    }, [branch, dateFilter, fromDate, toDate]);

    // Calculate totals like you had in your original code
    const totalRequired = filteredData.reduce((sum, item) => sum + item.required, 0);
    const totalFilled = filteredData.reduce((sum, item) => sum + item.filled, 0);
    const totalPending = filteredData.reduce((sum, item) => sum + item.pending, 0);

    const totalPendingPct = totalRequired
        ? ((totalPending / totalRequired) * 100).toFixed(0) + "%"
        : "0%";

    const totalCompliance = totalRequired
        ? (
            filteredData.reduce((sum, item) => sum + (parseInt(item.compliance) * item.required), 0) /
            totalRequired
        ).toFixed(0) + "%"
        : "0%";

    const totalReportingTimeMinutes = filteredData.reduce((sum, item) => {
        const mins = parseInt(item.reportingTime.replace("m", "")) || 0;
        return sum + mins;
    }, 0);

    const totalReportingTime = totalReportingTimeMinutes + "m";

    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(14);
        doc.text("Checklist Report", 14, 15);

        const tableColumn = [
            "#", "ROUTE", "REQUIRED", "FILLED", "PENDING",
            "% PENDING", "COMPLIANCE", "REPORTING TIME"
        ];

        const tableRows = filteredData.map((item, index) => ([
            index + 1,
            item.route,
            item.required,
            item.filled,
            item.pending,
            item.pendingPct,
            item.compliance,
            item.reportingTime,
        ]));

        // Add totals row at end
        tableRows.push([
            "Total",
            "",
            "",
            "",
            totalPending,
            totalPendingPct,
            totalCompliance,
            totalReportingTime,
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
            theme: 'grid',
            styles: { fontSize: 10 },
            headStyles: { fillColor: [22, 160, 133] },
            footStyles: { fillColor: [180, 180, 180], fontStyle: 'bold' },
        });

        doc.save("ChecklistReport.pdf");
    };

    const handleDownloadExcel = () => {
        const worksheetData = filteredData.map((item, index) => ({
            "#": index + 1,
            ROUTE: item.route,
            "REQUIRED REPORTS": item.required,
            "FILLED REPORTS": item.filled,
            "PENDING REPORTS": item.pending,
            "% PENDING REPORTS": item.pendingPct,
            "TOTAL COMPLIANCE": item.compliance,
            "TOTAL REPORTING TIME": item.reportingTime,
        }));

        worksheetData.push({
            "#": "Total",
            ROUTE: "",
            "REQUIRED REPORTS": "",
            "FILLED REPORTS": "",
            "PENDING REPORTS": totalPending,
            "% PENDING REPORTS": totalPendingPct,
            "TOTAL COMPLIANCE": totalCompliance,
            "TOTAL REPORTING TIME": totalReportingTime,
        });

        const worksheet = XLSX.utils.json_to_sheet(worksheetData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist");

        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array"
        });

        const data = new Blob([excelBuffer], { type: "application/octet-stream" });
        saveAs(data, "ChecklistReport.xlsx");
    };

    return (
        <Container>
            <Card>
                <Card.Body>
                    <h4 className="mb-3">Checklist Report Per Branch</h4>

                    {/* Readonly filters */}
                    <Form className="mb-3 d-flex flex-wrap gap-2">
                        <Form.Group style={{ width: "180px" }}>
                            <Form.Label>Branch</Form.Label>
                            <Form.Control readOnly value={branch || "All"} />
                        </Form.Group>

                        <Form.Group style={{ width: "180px" }}>
                            <Form.Label>Date Filter</Form.Label>
                            <Form.Control readOnly value={dateFilter} />
                        </Form.Group>

                        {dateFilter === "Custom" && (
                            <>
                                <Form.Group style={{ width: "160px" }}>
                                    <Form.Label>From Date</Form.Label>
                                    <Form.Control readOnly value={fromDate} />
                                </Form.Group>
                                <Form.Group style={{ width: "160px" }}>
                                    <Form.Label>To Date</Form.Label>
                                    <Form.Control readOnly value={toDate} />
                                </Form.Group>
                            </>
                        )}
                    </Form>

                    {/* Table */}
                    <Table bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>ROUTE</th>
                                <th>REQUIRED REPORTS</th>
                                <th>FILLED REPORTS</th>
                                <th>PENDING REPORTS</th>
                                <th>% PENDING REPORTS</th>
                                <th>TOTAL COMPLIANCE</th>
                                <th>TOTAL REPORTING TIME</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="text-center">
                                        No data found for selected filters.
                                    </td>
                                </tr>
                            )}
                            {filteredData.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td>{item.route}</td>
                                    <td>{item.required}</td>
                                    <td>{item.filled}</td>
                                    <td>{item.pending}</td>
                                    <td>{item.pendingPct}</td>
                                    <td>{item.compliance}</td>
                                    <td>{item.reportingTime}</td>
                                </tr>
                            ))}
                            {filteredData.length > 0 && (
                                <tr style={{ fontWeight: "bold" }}>
                                    <td>Total</td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td>{totalPending}</td>
                                    <td>{totalPendingPct}</td>
                                    <td>{totalCompliance}</td>
                                    <td>{totalReportingTime}</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>

                    {/* Buttons */}
                    <div className="mb-3">
                        <Button variant="success" onClick={handleDownloadExcel} className="me-2">
                            Download Excel
                        </Button>
                        <Button variant="danger" onClick={handleDownloadPDF}>
                            Download PDF
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ReportChecklistPerBranch;
