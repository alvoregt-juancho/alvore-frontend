import React from "react";
import { Table, Button, Card, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const RedFlagChecklistDetail = () => {
    const location = useLocation();
    const redData = location.state?.data || [];

    const exportToExcel = () => {
        const worksheetData = redData.map((item, index) => ({
            "#": index + 1,
            Flag: "RED",
            Question: item.question,
            Reply: item.answer,
            Comment: item.comment || "-",
        }));

        const ws = XLSX.utils.json_to_sheet(worksheetData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "RedFlags");
        XLSX.writeFile(wb, "Red_Flag_Checklist.xlsx");
    };

    const exportToPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text("Red Flag Checklist Details", 14, 16);

        const tableColumn = ["#", "Flag", "Question", "Reply", "Comment"];
        const tableRows = redData.map((item, index) => [
            index + 1,
            "RED",
            item.question,
            item.answer,
            item.comment || "-"
        ]);

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 20,
        });

        doc.save("Red_Flag_Checklist.pdf");
    };

    return (
        <Container>
            <Card className="p-4 shadow-sm">
                <h5 className="fw-bold text-danger mb-3">
                    Red Flag Checklist Details ({redData.length} items)
                </h5>

                <Table bordered responsive hover className="text-center">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>FLAGS</th>
                            <th>CHECKLIST QUESTION</th>
                            <th>CHECKLIST REPLY</th>
                            <th>CHECKLIST COMMENTS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {redData.length > 0 ? (
                            redData.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td className="text-danger fw-bold">RED</td>
                                    <td>{item.question}</td>
                                    <td>{item.answer}</td>
                                    <td>{item.comment || "-"}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-muted">No red flag data available.</td>
                            </tr>
                        )}
                    </tbody>
                </Table>

                <div className="d-flex gap-3 mt-4">
                    <Button variant="outline-danger" onClick={exportToPDF}>
                        <i className="bi bi-file-earmark-pdf me-2"></i>DOWNLOAD PDF
                    </Button>
                    <Button variant="outline-success" onClick={exportToExcel}>
                        <i className="bi bi-file-earmark-excel me-2"></i>DOWNLOAD EXCEL
                    </Button>
                </div>
            </Card>
        </Container>
    );
};

export default RedFlagChecklistDetail;
