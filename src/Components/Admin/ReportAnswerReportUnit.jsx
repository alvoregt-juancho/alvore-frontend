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
// import autoTable from "jspdf-autotable";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";

// const ReportAnswerReportUnit = () => {
//     const [dateFilter, setDateFilter] = useState("Today");
//     const [fromDate, setFromDate] = useState("");
//     const [toDate, setToDate] = useState("");
//     const [branch, setBranch] = useState("ALL");
//     const [economicNo, setEconomicNo] = useState("ALL");
//     const [flagFilter, setFlagFilter] = useState("ALL");

//     const dummyData = [
//         { id: 1, econo: "EC01", endDate: "2025-05-23", reportingTime: "15m", red: 2, orange: 1, green: 1 },
//         { id: 2, econo: "EC02", endDate: "2025-05-23", reportingTime: "10m", red: 1, orange: 0, green: 2 },
//     ];

//     // Calculate totals
//     const totalRed = dummyData.reduce((sum, item) => sum + item.red, 0);
//     const totalOrange = dummyData.reduce((sum, item) => sum + item.orange, 0);
//     const totalGreen = dummyData.reduce((sum, item) => sum + item.green, 0);

//     // Calculate total reporting time in minutes
//     const totalReportingTime = dummyData.reduce((sum, item) => {
//         const minutes = parseInt(item.reportingTime.replace('m', ''), 10) || 0;
//         return sum + minutes;
//     }, 0);

//     const handleDownloadPDF = () => {
//         const doc = new jsPDF();
//         doc.setFontSize(14);
//         doc.text("Checklist Answer Report Per Unit", 14, 15);

//         const tableColumn = [
//             "#", "ECONOMIC NUMBER", "END DATE", "REPORTING TIME",
//             "RED FLAG", "ORANGE FLAG", "GREEN FLAG"
//         ];

//         const tableRows = dummyData.map((item, index) => [
//             index + 1,
//             item.econo,
//             item.endDate,
//             item.reportingTime,
//             item.red,
//             item.orange,
//             item.green
//         ]);

//         // Add totals row
//         tableRows.push([
//             "TOTAL",
//             "",
//             "",
//             totalReportingTime + "m",
//             totalRed,
//             totalOrange,
//             totalGreen
//         ]);

//         autoTable(doc, {
//             head: [tableColumn],
//             body: tableRows,
//             startY: 20,
//             theme: 'grid',
//             styles: { fontSize: 10 },
//             headStyles: { fillColor: [41, 128, 185] },
//         });

//         doc.save("ChecklistAnswerReport_Unit.pdf");
//     };

//     const handleDownloadExcel = () => {
//         const worksheetData = dummyData.map((item, index) => ({
//             "#": index + 1,
//             "ECONOMIC NUMBER": item.econo,
//             "END DATE": item.endDate,
//             "REPORTING TIME": item.reportingTime,
//             "RED FLAG": item.red,
//             "ORANGE FLAG": item.orange,
//             "GREEN FLAG": item.green,
//         }));

//         // Add totals row to excel data
//         worksheetData.push({
//             "#": "TOTAL",
//             "ECONOMIC NUMBER": "",
//             "END DATE": "",
//             "REPORTING TIME": totalReportingTime + "m",
//             "RED FLAG": totalRed,
//             "ORANGE FLAG": totalOrange,
//             "GREEN FLAG": totalGreen,
//         });

//         const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//         const workbook = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(workbook, worksheet, "Checklist Answer Report");

//         const excelBuffer = XLSX.write(workbook, {
//             bookType: "xlsx",
//             type: "array",
//         });

//         const blob = new Blob([excelBuffer], {
//             type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         });

//         saveAs(blob, "ChecklistAnswerReport_Unit.xlsx");
//     };

//     return (
//         <Container>
//             <Card className="p-3 mb-4 shadow-sm">
//                 <Row className="g-2 align-items-end">
//                     <Col md={3}>
//                         <Form.Label>Select Date</Form.Label>
//                         <Form.Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
//                             <option value="Today">Today</option>
//                             <option value="Yesterday">Yesterday</option>
//                             <option value="ThisWeek">This Week</option>
//                             <option value="LastWeek">Last Week</option>
//                             <option value="Custom">Custom Date</option>
//                         </Form.Select>
//                         {dateFilter === "Custom" && (
//                             <>
//                                 <Form.Control type="date" className="mt-1" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
//                                 <Form.Control type="date" className="mt-1" value={toDate} onChange={(e) => setToDate(e.target.value)} />
//                             </>
//                         )}
//                     </Col>

//                     <Col md={2}>
//                         <Form.Label>Select Branch</Form.Label>
//                         <Form.Select value={branch} onChange={(e) => setBranch(e.target.value)}>
//                             <option value="ALL">ALL</option>
//                             <option value="MX01">MX01</option>
//                             <option value="MX02">MX02</option>
//                             <option value="MX03">MX03</option>
//                         </Form.Select>
//                     </Col>

//                     <Col md={2}>
//                         <Form.Label>Economic No</Form.Label>
//                         <Form.Select value={economicNo} onChange={(e) => setEconomicNo(e.target.value)}>
//                             <option value="ALL">ALL</option>
//                             <option value="EC01">EC01</option>
//                             <option value="EC02">EC02</option>
//                         </Form.Select>
//                     </Col>

//                     <Col md={2}>
//                         <Form.Label>Flag</Form.Label>
//                         <Form.Select value={flagFilter} onChange={(e) => setFlagFilter(e.target.value)}>
//                             <option value="ALL">ALL</option>
//                             <option value="RED">RED</option>
//                             <option value="ORANGE">ORANGE</option>
//                             <option value="GREEN">GREEN</option>
//                         </Form.Select>
//                     </Col>

//                     <Col md={3} className="text-end">
//                         <Button variant="primary" className="w-100">Get Report</Button>
//                     </Col>
//                 </Row>
//             </Card>

//             <Card className="mb-4">
//                 <Table striped bordered hover responsive className="text-center">
//                     <thead>
//                         <tr>
//                             <th>#</th>
//                             <th><u>Economic Number</u></th>
//                             <th>END DATE</th>
//                             <th>TOTAL REPORTING TIME</th>
//                             <th>RED FLAG ITEMS</th>
//                             <th>ORANGE FLAG ITEMS</th>
//                             <th>GREEN FLAG ITEMS</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {dummyData.map((item, idx) => (
//                             <tr key={item.id}>
//                                 <td>{idx + 1}</td>
//                                 <td>{item.econo}</td>
//                                 <td>{item.endDate}</td>
//                                 <td>{item.reportingTime}</td>
//                                 <td>
//                                     <a href={`/checklists/${item.econo}/red`} style={{ color: "red", textDecoration: "underline" }}>
//                                         {item.red}
//                                     </a>
//                                 </td>
//                                 <td>
//                                     <a href={`/checklists/${item.econo}/orange`} style={{ color: "orange", textDecoration: "underline" }}>
//                                         {item.orange}
//                                     </a>
//                                 </td>
//                                 <td>
//                                     <a href={`/checklists/${item.econo}/green`} style={{ color: "green", textDecoration: "underline" }}>
//                                         {item.green}
//                                     </a>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                     <tfoot>
//                         <tr style={{ fontWeight: 'bold' }}>
//                             <td colSpan={3} className="text-center">TOTAL</td>
//                             <td>{totalReportingTime}m</td>
//                             <td style={{ color: 'red' }}>{totalRed}</td>
//                             <td style={{ color: 'orange' }}>{totalOrange}</td>
//                             <td style={{ color: 'green' }}>{totalGreen}</td>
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

// export default ReportAnswerReportUnit;

import React, { useState, useEffect } from "react";
import {
    Card,
    Container,
    Form,
    Button,
    Table,
    Row,
    Col,
} from "react-bootstrap";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import moment from "moment";
import { useLocation, useNavigate } from "react-router-dom";

const ReportAnswerReportUnit = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Get filters from location.state or set defaults
    const {
        dateFilter: initialDateFilter = "All",
        fromDate: initialFromDate = "",
        toDate: initialToDate = "",
        branch: initialBranch = "ALL",
        economicNo: initialEconomicNo = "ALL",
        flagFilter: initialFlagFilter = "ALL",
    } = location.state || {};

    // Filters (read-only)
    const [dateFilter] = useState(initialDateFilter);
    const [fromDate] = useState(initialFromDate);
    const [toDate] = useState(initialToDate);
    const [branch] = useState(initialBranch);
    const [economicNo] = useState(initialEconomicNo);
    const [flagFilter] = useState(initialFlagFilter);

    // Dummy data - same or similar to your first component
    const dummyData = [
        { id: 1, econo: "EC01", endDate: "2025-05-25", reportingTime: "15m", red: 2, orange: 1, green: 1 },
        { id: 2, econo: "EC02", endDate: "2025-05-26", reportingTime: "10m", red: 1, orange: 0, green: 2 },
        { id: 3, econo: "EC01", endDate: "2025-05-20", reportingTime: "5m", red: 0, orange: 0, green: 3 },
    ];

    // Filter data state
    const [filteredData, setFilteredData] = useState(dummyData);

    useEffect(() => {
        let filtered = [...dummyData];

        const today = moment().format("YYYY-MM-DD");
        const yesterday = moment().subtract(1, "day").format("YYYY-MM-DD");
        const startOfWeek = moment().startOf("isoWeek").format("YYYY-MM-DD");
        const endOfWeek = moment().endOf("isoWeek").format("YYYY-MM-DD");
        const lastWeekStart = moment().subtract(1, "week").startOf("isoWeek").format("YYYY-MM-DD");
        const lastWeekEnd = moment().subtract(1, "week").endOf("isoWeek").format("YYYY-MM-DD");

        // Date filtering
        if (dateFilter !== "All") {
            filtered = filtered.filter((item) => {
                const itemDate = item.endDate;
                if (dateFilter === "Today" && itemDate !== today) return false;
                if (dateFilter === "Yesterday" && itemDate !== yesterday) return false;
                if (dateFilter === "ThisWeek" && (itemDate < startOfWeek || itemDate > endOfWeek)) return false;
                if (dateFilter === "LastWeek" && (itemDate < lastWeekStart || itemDate > lastWeekEnd)) return false;
                if (dateFilter === "Custom" && (itemDate < fromDate || itemDate > toDate)) return false;
                return true;
            });
        }

        // Branch filtering (map MX to EC)
        if (branch !== "ALL") {
            const targetEcono = branch.replace("MX", "EC");
            filtered = filtered.filter(item => item.econo === targetEcono);
        }

        // Economic No filtering
        if (economicNo !== "ALL") {
            filtered = filtered.filter(item => item.econo === economicNo);
        }

        // Flag filtering
        if (flagFilter !== "ALL") {
            filtered = filtered.filter(item => {
                if (flagFilter === "RED") return item.red > 0;
                if (flagFilter === "ORANGE") return item.orange > 0;
                if (flagFilter === "GREEN") return item.green > 0;
                return true;
            });
        }

        setFilteredData(filtered);
    }, [dateFilter, fromDate, toDate, branch, economicNo, flagFilter]);

    // Calculate totals
    const totalRed = filteredData.reduce((sum, item) => sum + item.red, 0);
    const totalOrange = filteredData.reduce((sum, item) => sum + item.orange, 0);
    const totalGreen = filteredData.reduce((sum, item) => sum + item.green, 0);

    const totalReportingTime = filteredData.reduce((sum, item) => {
        const minutes = parseInt(item.reportingTime.replace('m', ''), 10) || 0;
        return sum + minutes;
    }, 0);

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text("Checklist Answer Report Per Unit", 14, 15);

        const tableColumn = [
            "#", "ECONOMIC NUMBER", "END DATE", "REPORTING TIME",
            "RED FLAG", "ORANGE FLAG", "GREEN FLAG"
        ];

        const tableRows = filteredData.map((item, index) => [
            index + 1,
            item.econo,
            item.endDate,
            item.reportingTime,
            item.red,
            item.orange,
            item.green
        ]);

        // Add totals row
        tableRows.push([
            "TOTAL",
            "",
            "",
            totalReportingTime + "m",
            totalRed,
            totalOrange,
            totalGreen
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
            theme: 'grid',
            styles: { fontSize: 10 },
            headStyles: { fillColor: [41, 128, 185] },
        });

        doc.save("ChecklistAnswerReport_Unit.pdf");
    };

   
   const handleDownloadExcel = async (
     data,
     filename = "ChecklistReportPerRoute.xlsx"
   ) => {
     const workbook = new ExcelJS.Workbook();
   
     // 🔹 Filters Sheet
     const filterSheet = workbook.addWorksheet("Filters");
     filterSheet.addRow(["Applied Filters"]);
     filterSheet.addRow([
       "Route",
       routeFilter === "ALL"
         ? "All Routes"
         : routeReport?.data?.find((r) => r.RouteId === routeFilter)?.RouteName ||
           "—",
     ]);
   
     const formattedFrom = fromDate
       ? new Date(fromDate).toLocaleDateString("en-GB")
       : "—";
     const formattedTo = toDate
       ? new Date(toDate).toLocaleDateString("en-GB")
       : "—";
   
     filterSheet.addRow(["Date Range", `${formattedFrom} → ${formattedTo}`]);
   
     // 🔹 Checklist Report Sheet
     const reportSheet = workbook.addWorksheet("Checklist Report");
   
     // Header
     const header = [
       "#",
       "Date",
       "Route",
       "Economic No",
       "Red Flags",
       "Orange Flags",
     ];
     console.log("Adding rows to Excel sheet with data:", data);
   
     // Table add karna (Excel ke style me)
     const table = reportSheet.addTable({
       name: "ChecklistReportTable",
       ref: "A1",
       headerRow: true,
       totalsRow: false,
       style: {
         theme: "TableStyleMedium9", // ✅ Proper Excel styled table
         showRowStripes: true,
       },
       columns: header.map((h) => ({ name: h, filterButton: true })),
       rows: data.map((item, index) => [
         index + 1,
         item.LastFilledAt
           ? new Date(item.LastFilledAt).toLocaleString()
           : "Not filled yet",
         item.RouteName,
         item.EconomicNumber,
         item.RedFlag,
         item.OrangeFlag,
       ]),
     });
   
     // ✅ Commit table to sheet (important!)
     table.commit();
   
     // 🔹 Adjust Column Widths
     reportSheet.columns.forEach((col, i) => {
       let maxLength = 15;
       col.eachCell({ includeEmpty: true }, (cell) => {
         const val = cell.value ? cell.value.toString() : "";
         if (val.length > maxLength) maxLength = val.length;
       });
       col.width = maxLength + 2;
     });
   
     // Save file
     const buffer = await workbook.xlsx.writeBuffer();
     const blob = new Blob([buffer], {
       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
     });
     saveAs(blob, filename);
   };
    // Optional: button to go back or change filters
    const handleBack = () => {
        navigate(-1);
    };

    return (
        <Container>
            <Card className="p-3 mb-4 shadow-sm">
                <Row className="g-2 align-items-end">

                    {/* Readonly filters */}
                    <Col md={3}>
                        <Form.Label>Date Filter</Form.Label>
                        <Form.Control type="text" value={dateFilter} readOnly />
                        {dateFilter === "Custom" && (
                            <>
                                <Form.Control type="date" className="mt-1" value={fromDate} readOnly />
                                <Form.Control type="date" className="mt-1" value={toDate} readOnly />
                            </>
                        )}
                    </Col>

                    <Col md={2}>
                        <Form.Label>Branch</Form.Label>
                        <Form.Control type="text" value={branch} readOnly />
                    </Col>

                    <Col md={2}>
                        <Form.Label>Economic No</Form.Label>
                        <Form.Control type="text" value={economicNo} readOnly />
                    </Col>

                    <Col md={2}>
                        <Form.Label>Flag</Form.Label>
                        <Form.Control type="text" value={flagFilter} readOnly />
                    </Col>
                </Row>
            </Card>

            <Card className="mb-4 p-2">
                <Table striped bordered hover responsive className="text-center">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th><u>Economic Number</u></th>
                            <th>END DATE</th>
                            <th>REPORTING TIME</th>
                            <th className="text-danger">RED FLAG</th>
                            <th className="text-warning">ORANGE FLAG</th>
                            <th className="text-success">GREEN FLAG</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.length === 0 ? (
                            <tr>
                                <td colSpan={7}>No records found with current filters.</td>
                            </tr>
                        ) : (
                            filteredData.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td>{item.econo}</td>
                                    <td>{item.endDate}</td>
                                    <td>{item.reportingTime}</td>
                                    <td className="text-danger">{item.red}</td>
                                    <td className="text-warning">{item.orange}</td>
                                    <td className="text-success">{item.green}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                    {filteredData.length > 0 && (
                        <tfoot>
                            <tr>
                                <th>TOTAL</th>
                                <th></th>
                                <th></th>
                                <th>{totalReportingTime}m</th>
                                <th className="text-danger">{totalRed}</th>
                                <th className="text-warning">{totalOrange}</th>
                                <th className="text-success">{totalGreen}</th>
                            </tr>
                        </tfoot>
                    )}
                </Table>
                <div className="mb-3">
                    <Button variant="success" onClick={handleDownloadExcel} className="me-2">
                        Download Excel
                    </Button>
                    <Button variant="danger" onClick={handleDownloadPDF}>
                        Download PDF
                    </Button>
                </div>
            </Card>
        </Container>
    );
};

export default ReportAnswerReportUnit;
