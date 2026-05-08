import React from "react";
import { Table, Button, Card, Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const OrangeFlagChecklistDetail = () => {
    const location = useLocation();
    const orangeData = location.state?.data || [];

    const exportToExcel = () => {
        const worksheetData = orangeData.map((item, index) => ({
            "#": index + 1,
            Flag: "ORANGE",
            Question: item.question,
            Reply: item.answer,
            Comment: item.comment || "-",
        }));

        const ws = XLSX.utils.json_to_sheet(worksheetData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "OrangeFlags");
        XLSX.writeFile(wb, "Orange_Flag_Checklist.xlsx");
    };

    const exportToPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text("Orange Flag Checklist Details", 14, 16);

        const tableColumn = ["#", "Flag", "Question", "Reply", "Comment"];
        const tableRows = orangeData.map((item, index) => [
            index + 1,
            "ORANGE",
            item.question,
            item.answer,
            item.comment || "-"
        ]);

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 20,
        });

        doc.save("Orange_Flag_Checklist.pdf");
    };

    return (
        <Container>
            <Card className="p-4 shadow-sm">
                <h5 className="fw-bold text-warning mb-3">
                    Orange Flag Checklist Details ({orangeData.length} items)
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
                        {orangeData.length > 0 ? (
                            orangeData.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td className="text-warning fw-bold">ORANGE</td>
                                    <td>{item.question}</td>
                                    <td>{item.answer}</td>
                                    <td>{item.comment || "-"}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-muted">No orange flag data available.</td>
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

export default OrangeFlagChecklistDetail;
