import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Form } from 'react-bootstrap';
export default function RouteChecklistsReport() {
  const dateOptions = ["Today", "Yesterday", "This week", "Last week", "Custom"];
  const branches = ["ALL Branch", "Branch 01", "Branch 02"];
  const routes = ["ALL Route", "Route 01", "Route 02"];

  const [dateOption, setDateOption] = useState("Today");
  const [customDateRange, setCustomDateRange] = useState([null, null]);
  const [branch, setBranch] = useState("ALL Branch");
  const [route, setRoute] = useState("ALL Route");
    const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reportData, setReportData] = useState([]);
  const [dateFilter, setDateFilter] = useState("All");

  const handleGenerateReport = () => {
    const dummyData = [
      { date: '12/05/25', route: 'Route 01', econ: '1001', time: '01:20', red: 7, orange: 2 },
      { date: '13/05/25', route: 'Route 01', econ: '1001', time: '01:10', red: 2, orange: 0 },
      { date: '14/05/25', route: 'Route 01', econ: '1002', time: '00:45', red: 0, orange: 1 },
      { date: '15/05/25', route: 'Route 01', econ: '1001', time: '00:50', red: 0, orange: 1 },
    ];
    setReportData(dummyData);
  };

  const applyFilters = () => {
    let filtered = reportData;

    if (branch) {
      filtered = filtered.filter(item => item.branchCode === branch);
    }

    if (route) {
      filtered = filtered.filter(item => item.routes === route);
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

  const totalTime = () => {
    const totalMins = reportData.reduce((acc, cur) => {
      const [h, m] = cur.time.split(':').map(Number);
      return acc + h * 60 + m;
    }, 0);
    return `${Math.floor(totalMins / 60)}:${String(totalMins % 60).padStart(2, '0')}`;
  };

  const totalRed = reportData.reduce((sum, r) => sum + r.red, 0);
  const totalOrange = reportData.reduce((sum, r) => sum + r.orange, 0);

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '20px 0' }}>
        <select value={dateOption} onChange={e => setDateOption(e.target.value)}>
          {dateOptions.map(opt => <option key={opt}>{opt}</option>)}
        </select>

        {dateOption === "Custom" && (
          <DatePicker
            selectsRange
            startDate={customDateRange[0]}
            endDate={customDateRange[1]}
            onChange={(update) => setCustomDateRange(update)}
            isClearable
            placeholderText="Select date range"
          />
        )}

        <select value={branch} onChange={e => setBranch(e.target.value)}>
          {branches.map(b => <option key={b}>{b}</option>)}
        </select>

        <select value={route} onChange={e => setRoute(e.target.value)}>
          {routes.map(r => <option key={r}>{r}</option>)}
        </select>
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
        <button onClick={handleGenerateReport} style={{ background: '#007BFF', color: 'white', padding: '6px 12px', border: 'none' }}>
          Get Report
        </button>
      </div>

      {reportData.length > 0 && (
        <>
          <table border="1" cellPadding="6" style={{ width: '100%', textAlign: 'center' }}>
            <thead style={{ backgroundColor: '#f0f0f0' }}>
              <tr>
                <th>#</th>
                <th>DATE</th>
                <th>ROUTE</th>
                <th>ECONOMIC NUMBER</th>
                <th>TOTAL REPORTING TIME</th>
                <th>RED FLAG ITEMS</th>
                <th>ORANGE FLAG ITEMS</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((row, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{row.date}</td>
                  <td>{row.route}</td>
                  <td>{row.econ}</td>
                  <td>{row.time}</td>
                  <td><a href="#" style={{ color: 'red', textDecoration: 'underline' }}>{row.red}</a></td>
                  <td><a href="#" style={{ color: 'orange', textDecoration: 'underline' }}>{row.orange}</a></td>
                </tr>
              ))}
              <tr>
                <td colSpan="4"><strong>TOTAL</strong></td>
                <td><strong>{totalTime()}</strong></td>
                <td><strong>{totalRed}</strong></td>
                <td><strong>{totalOrange}</strong></td>
              </tr>
            </tbody>
          </table>

          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <button style={{ background: '#f2b8b5', padding: '6px 12px' }}>Download PDF</button>
            <button style={{ background: '#b5f2c9', padding: '6px 12px' }}>Download Excel</button>
          </div>
        </>
      )}
    </div>
  );
}
