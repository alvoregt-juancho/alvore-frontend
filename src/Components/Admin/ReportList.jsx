import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Table, Button, Form } from "react-bootstrap";
import { Modal } from "react-bootstrap";
const ReportList = () => {
  const [branch, setBranch] = useState("");
  const [dateFilter, setDateFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [applyClicked, setApplyClicked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const reportData = [
    { branchCode: "MX02", checklistTitle: "Vehicle Inspection", driver: "Pepe Lopez", units: "EC04", routes: "RT01", greenFlags: 5, orangeFlags: 1, redFlags: 0, createdAt: "2025-05-18" },
    { branchCode: "MX01", checklistTitle: "Delivery Checklist", driver: "Carlos Ruiz", units: "EC01", routes: "RT03", greenFlags: 4, orangeFlags: 0, redFlags: 2, createdAt: "2025-05-20" },
    { branchCode: "MX02", checklistTitle: "End of Shift", driver: "Maria Gomez", units: "EC06", routes: "RT05", greenFlags: 3, orangeFlags: 1, redFlags: 1, createdAt: "2025-05-17" },
    { branchCode: "MX01", checklistTitle: "Delivery Checklist", driver: "Pepe Lopez", units: "EC02", routes: "RT02", greenFlags: 6, orangeFlags: 0, redFlags: 0, createdAt: "2025-05-21" },
    { branchCode: "MX01", checklistTitle: "End of Shift", driver: "Laura Diaz", units: "EC07", routes: "RT06", greenFlags: 2, orangeFlags: 0, redFlags: 1, createdAt: "2025-05-19" },
    { branchCode: "MX03", checklistTitle: "Vehicle Inspection", driver: "Mario Cano", units: "EC09", routes: "RT08", greenFlags: 5, orangeFlags: 2, redFlags: 0, createdAt: "2025-05-16" },
  ];

  const applyFilters = () => {
    let filtered = reportData;

    if (branch) {
      filtered = filtered.filter(item => item.branchCode === branch);
    }

    const today = new Date();

    if (dateFilter !== "All" && dateFilter !== "Custom") {
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.createdAt);
        const diffInDays = (today - itemDate) / (1000 * 3600 * 24);

        switch (dateFilter) {
          case "Today":
            return itemDate.toDateString() === today.toDateString();
          case "Yesterday":
            return diffInDays >= 1 && diffInDays < 2;
          case "ThisWeek":
            const startOfWeek = new Date(today);
            startOfWeek.setDate(today.getDate() - today.getDay());
            return itemDate >= startOfWeek && itemDate <= today;
          case "LastWeek":
            const startOfLastWeek = new Date(today);
            startOfLastWeek.setDate(today.getDate() - today.getDay() - 7);
            const endOfLastWeek = new Date(startOfLastWeek);
            endOfLastWeek.setDate(startOfLastWeek.getDate() + 6);
            return itemDate >= startOfLastWeek && itemDate <= endOfLastWeek;
          case "ThisMonth":
            return itemDate.getMonth() === today.getMonth() && itemDate.getFullYear() === today.getFullYear();
          case "LastMonth":
            const lastMonth = new Date(today);
            lastMonth.setMonth(today.getMonth() - 1);
            return itemDate.getMonth() === lastMonth.getMonth() && itemDate.getFullYear() === lastMonth.getFullYear();
          case "Last30Days":
            return diffInDays <= 30;
          default:
            return true;
        }
      });
    } else if (dateFilter === "Custom" && fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.createdAt);
        return itemDate >= from && itemDate <= to;
      });
    }

    return filtered;
  };

  const handleApplyFilters = () => {
    setApplyClicked(!applyClicked);
  };

  const filteredData = applyFilters();

  const totalReports = filteredData.length;
  const totalGreen = filteredData.reduce((sum, item) => sum + item.greenFlags, 0);
  const totalOrange = filteredData.reduce((sum, item) => sum + item.orangeFlags, 0);
  const totalRed = filteredData.reduce((sum, item) => sum + item.redFlags, 0);

  return (
    <>
      <div className="container mt-4">
        <h4>Reports</h4>

        <div className="d-flex flex-wrap gap-2 mb-3">
          <Form.Select value={branch} onChange={(e) => setBranch(e.target.value)} style={{ width: "180px" }}>
            <option value="">All Branches</option>
            <option value="MX01">MX01</option>
            <option value="MX02">MX02</option>
            <option value="MX03">MX03</option>
          </Form.Select>

          <Form.Select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} style={{ width: "180px" }}>
            <option value="All">All</option>
            <option value="Today">Today</option>
            <option value="Yesterday">Yesterday</option>
            <option value="ThisWeek">This Week</option>
            <option value="LastWeek">Last Week</option>
            <option value="ThisMonth">This Month</option>
            <option value="LastMonth">Last Month</option>
            <option value="Last30Days">Last 30 Days</option>
            <option value="Custom">Custom</option>
          </Form.Select>

          {dateFilter === "Custom" && (
            <>
              <Form.Control type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={{ width: "160px" }} />
              <Form.Control type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={{ width: "160px" }} />
            </>
          )}

          <Button variant="primary" onClick={handleApplyFilters}>Apply Filters</Button>
          <Button variant="outline-secondary">Download Excel</Button>
        </div>

        <div className="d-flex gap-2 flex-wrap mb-3">
          <div className="border p-3 rounded text-center">
            <div>Reports Count</div>
            <h4>{totalReports}</h4>
          </div>
          <div className="border p-3 rounded text-center text-success">
            <div>GREEN FLAG ITEMS</div>
            <h4>✔️ {totalGreen}</h4>
          </div>
          <div className="border p-3 rounded text-center text-warning">
            <div>ORANGE FLAG ITEMS</div>
            <h4>⚠️ {totalOrange}</h4>
          </div>
          <div className="border p-3 rounded text-center">
            <div>RED FLAG ITEMS</div>
            <h4>❌ {totalRed}</h4>
          </div>
        </div>

        <Table bordered responsive>
          <thead className="table-light">
            <tr>
              <th>Branch Code</th>
              <th>Checklist Title</th>
              <th>Driver</th>
              <th>Units</th>
              <th>Routes</th>
              <th>✔️ Green Flags</th>
              <th>⚠️ Orange Flags</th>
              <th>❌ Red Flags</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((report, idx) => (
              <tr key={idx}>
                <td>{report.branchCode}</td>
                <td>{report.checklistTitle}</td>
                <td>{report.driver}</td>
                <td>{report.units}</td>
                <td>{report.routes}</td>
                <td className="text-success">{report.greenFlags}</td>
                <td className="text-warning">{report.orangeFlags}</td>
                <td className="">{report.redFlags}</td>
                <td>{report.createdAt}</td>
                <td>  <Button variant="link" onClick={() => setShowModal(true)}>
                  View Report
                </Button></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Modal */}
      <Modal show={showModal} size="lg" onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Response Details for TEST CHECKLIST</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p><strong>Driver:</strong> Pepe Lopez</p>
          <p><strong>Branch:</strong> MX02</p>
          <p><strong>Units:</strong> EC04</p>
          <p><strong>Routes:</strong> RT01</p>
          <p><strong>Created At:</strong> 2025-04-18</p>
          <h5 className="mt-3">Answers:</h5>
          <Table bordered>
            <thead>
              <tr>
                <th>Question</th>
                <th>Answer</th>
                <th>Comment</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>pregunta 1 dropdown</td>
                <td><span style={{ color: "red" }}>❌ incorrecto</span></td>
                <td>N/A</td>
              </tr>
              <tr>
                <td>pregunta select</td>
                <td><span style={{ color: "red" }}>❌ opcion Not ok</span></td>
                <td>N/A</td>
              </tr>
              <tr>
                <td>pregunta con respuesta</td>
                <td>test</td>
                <td>N/A</td>
              </tr>
              <tr>
                <td>select damage place</td>
                <td>N/A</td>
                <td>test</td>
              </tr>
              <tr>
                <td>firmar</td>
                <td>N/A</td>
                <td>test</td>
              </tr>
            </tbody>
          </Table>
          <h5 className="mt-4">Uploaded Images:</h5>
          <div style={{ marginBottom: "10px" }}>
            <strong>firmar:</strong>
            <img
              src="https://your-image-url.com/signature.png"
              alt="signature"
              style={{ maxWidth: "200px", display: "block", marginTop: "5px" }}
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ReportList;