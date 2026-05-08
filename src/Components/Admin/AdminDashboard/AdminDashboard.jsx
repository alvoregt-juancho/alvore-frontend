import React, { useEffect,useRef ,useState  } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardData } from '../../../Redux/Slice/DashbaordSlice'; 
import { Chart, registerables } from 'chart.js'
import { useTranslation } from 'react-i18next';
import { Card } from 'react-bootstrap';

// Register Chart.js components
Chart.register(...registerables)

const AdminDashboard = () => {
      const dispatch = useDispatch();
  const { dashboard, loading } = useSelector((state) => state.dashboard);
console.log(dashboard);
  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);
    const { t } = useTranslation();

    const fuelCostsChartRef = useRef(null)
    const servicesCostsChartRef = useRef(null)
    const otherCostsChartRef = useRef(null)
    const totalCostsChartRef = useRef(null)
    const repairReasonChartRef = useRef(null)
    const systemCodesChartRef = useRef(null)
    const inspectionSubmissionChartRef = useRef(null)
    const costsPerMeterChartRef = useRef(null)
    const inspectionsSummaryChartRef = useRef(null)

    // Store chart instances to destroy them when component unmounts
    const [charts, setCharts] = useState([])

    // Months data
    const months = ['Jun 23', 'July 23', 'Aug 23', 'Sep 23', 'Oct 23', 'Nov 23']

    // Common bar chart options
    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    display: true,
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            y: {
                grid: {
                    display: true,
                    color: 'rgba(0, 0, 0, 0.05)'
                },
                beginAtZero: true
            }
        }
    }

    // Pie chart options
    const pieOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        cutout: '70%',
        rotation: -90,
        circumference: 180,
    }

    // Line chart options
    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                }
            },
            y: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                beginAtZero: true,
                ticks: {
                    display: false
                }
            }
        },
        elements: {
            line: {
                tension: 0.4
            },
            point: {
                radius: 4,
                hoverRadius: 6
            }
        }
    }

    useEffect(() => {
        // Initialize all charts
        const chartInstances = []

        // Initialize Fuel Costs Chart
        if (fuelCostsChartRef.current) {
            const fuelCtx = fuelCostsChartRef.current.getContext('2d')
            const fuelChart = new Chart(fuelCtx, {
                type: 'bar',
                data: {
                    labels: months,
                    datasets: [{
                        data: [0, 0, 0, 1100, 950, 0],
                        backgroundColor: '#4ade80',
                        borderColor: '#4ade80',
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    ...barOptions,
                    scales: {
                        ...barOptions.scales,
                        y: {
                            ...barOptions.scales.y,
                            max: 1200
                        }
                    }
                }
            })
            chartInstances.push(fuelChart)
        }

        // Initialize Services Costs Chart
        if (servicesCostsChartRef.current) {
            const servicesCtx = servicesCostsChartRef.current.getContext('2d')
            const servicesChart = new Chart(servicesCtx, {
                type: 'bar',
                data: {
                    labels: months,
                    datasets: [{
                        data: [200, 600, 400, 300, 700, 0],
                        backgroundColor: '#fbbf24',
                        borderColor: '#fbbf24',
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    ...barOptions,
                    scales: {
                        ...barOptions.scales,
                        y: {
                            ...barOptions.scales.y,
                            max: 800
                        }
                    }
                }
            })
            chartInstances.push(servicesChart)
        }

        // Initialize Other Costs Chart
        if (otherCostsChartRef.current) {
            const otherCtx = otherCostsChartRef.current.getContext('2d')
            const otherChart = new Chart(otherCtx, {
                type: 'bar',
                data: {
                    labels: months,
                    datasets: [{
                        data: [0, 800, 200, 0, 0, 0],
                        backgroundColor: '#fbbf24',
                        borderColor: '#fbbf24',
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    ...barOptions,
                    scales: {
                        ...barOptions.scales,
                        y: {
                            ...barOptions.scales.y,
                            max: 800
                        }
                    }
                }
            })
            chartInstances.push(otherChart)
        }

        // Initialize Total Costs Chart
        if (totalCostsChartRef.current) {
            const totalCtx = totalCostsChartRef.current.getContext('2d')
            const totalChart = new Chart(totalCtx, {
                type: 'bar',
                data: {
                    labels: months,
                    datasets: [{
                        data: [300, 1200, 700, 1400, 1600, 0],
                        backgroundColor: '#60a5fa',
                        borderColor: '#60a5fa',
                        borderWidth: 1,
                        borderRadius: 4
                    }]
                },
                options: {
                    ...barOptions,
                    scales: {
                        ...barOptions.scales,
                        y: {
                            ...barOptions.scales.y,
                            max: 1600
                        }
                    }
                }
            })
            chartInstances.push(totalChart)
        }

        // Initialize Repair Reason Chart
        if (repairReasonChartRef.current) {
            const repairCtx = repairReasonChartRef.current.getContext('2d')
            const repairChart = new Chart(repairCtx, {
                type: 'doughnut',
                data: {
                    datasets: [{
                        data: [95, 5],
                        backgroundColor: [
                            '#ef5350',
                            '#f5f5f5'
                        ],
                        borderWidth: 0
                    }]
                },
                options: pieOptions
            })
            chartInstances.push(repairChart)
        }

        // Initialize System Codes Chart
        if (systemCodesChartRef.current) {
            const systemCtx = systemCodesChartRef.current.getContext('2d')
            const systemChart = new Chart(systemCtx, {
                type: 'doughnut',
                data: {
                    datasets: [{
                        data: [95, 5],
                        backgroundColor: [
                            '#ef5350',
                            '#f5f5f5'
                        ],
                        borderWidth: 0
                    }]
                },
                options: pieOptions
            })
            chartInstances.push(systemChart)
        }

        // Initialize Inspection Submission Chart
        if (inspectionSubmissionChartRef.current) {
            const inspSubmissionCtx = inspectionSubmissionChartRef.current.getContext('2d')
            const inspSubmissionChart = new Chart(inspSubmissionCtx, {
                type: 'line',
                data: {
                    labels: ['Jul 23', 'Aug 23', 'Sep 23', 'Oct 23'],
                    datasets: [
                        {
                            label: 'Last Week',
                            data: [20, 85, 45, 20],
                            borderColor: '#3b82f6',
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                            pointBackgroundColor: '#3b82f6',
                            fill: false
                        },
                        {
                            label: 'This Week',
                            data: [20, 65, 30, 60],
                            borderColor: '#f59e0b',
                            backgroundColor: 'rgba(245, 158, 11, 0.1)',
                            pointBackgroundColor: '#f59e0b',
                            fill: false
                        }
                    ]
                },
                options: lineOptions
            })
            chartInstances.push(inspSubmissionChart)
        }

        // Initialize Costs Per Meter Chart
        if (costsPerMeterChartRef.current) {
            const costsPerMeterCtx = costsPerMeterChartRef.current.getContext('2d')
            const costsPerMeterChart = new Chart(costsPerMeterCtx, {
                type: 'line',
                data: {
                    labels: ['Jun 23', 'July 23', 'Aug 23', 'Sep 23', 'Oct 23', 'Nov 23'],
                    datasets: [
                        {
                            label: 'Cost/Mi',
                            data: [20, 100, 25, 25, 25, 25],
                            borderColor: '#3b82f6',
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                            pointBackgroundColor: '#3b82f6',
                            fill: false
                        }
                    ]
                },
                options: lineOptions
            })
            chartInstances.push(costsPerMeterChart)
        }

        // Initialize Inspections Summary Chart
        if (inspectionsSummaryChartRef.current) {
            const inspSummaryCtx = inspectionsSummaryChartRef.current.getContext('2d')
            const inspSummaryChart = new Chart(inspSummaryCtx, {
                type: 'doughnut',
                data: {
                    datasets: [{
                        data: [70, 30],
                        backgroundColor: [
                            '#10b981', // Green
                            '#ef4444'  // Red
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '75%',
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            })
            chartInstances.push(inspSummaryChart)
        }

        // Store chart instances
        setCharts(chartInstances)

        // Cleanup: destroy all charts when the component unmounts
        return () => {
            chartInstances.forEach(chart => chart.destroy())
        }
    }, [])

    return (
        <>
            <div dangerouslySetInnerHTML={{__html: `
                <style>
                 .admin-panel-card {
    background-color: #ffffff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    text-align: center;
    border: 2px solid #0f766e; /* Updated border color */
}

.admin-panel-card:hover {
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-5px);
}

.admin-panel-card h5 {
    font-size: 18px;
    font-weight: 600;
}

.admin-panel-card h3 {
    font-size: 30px;
    font-weight: 700;
    color: #333;
    margin: 10px 0;
}

.admin-panel-card p {
    font-size: 14px;
    color: #777;
}

/* Responsive Layout */
@media (max-width: 768px) {
    .admin-panel-card {
        padding: 15px;
    }

    .admin-panel-card h3 {
        font-size: 25px;
    }

    .admin-panel-card h5 {
        font-size: 16px;
    }
}

                </style>
            `}} />

            <div className="container my-4">
                {/* Header */}
                <div className="admin-panel-header">
                    <div>
                        <h4>🌟 ADMINISTRATION PANEL</h4>
                        <p className="mb-0">
                            Designed For Administrators Or Management Users Who Require
                            Comprehensive Access To Monitor, Manage And Control Various Aspects Of
                            The System.
                        </p>
                    </div>
                </div>

                {/* Cards in a row */}
           <div className="row mb-4">
      <div className="col-lg-3 col-md-6 mb-3">
        <div className="admin-panel-card">
          <h5 className="mb-3">Users</h5>
          <h3>{loading ? '...' : dashboard?.userCount}</h3>
          <p>Total Users</p>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 mb-3">
        <div className="admin-panel-card">
          <h5 className="mb-3">Drivers</h5>
          <h3>{loading ? '...' : dashboard?.driverCount}</h3>
          <p>Total Drivers</p>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 mb-3">
        <div className="admin-panel-card">
          <h5 className="mb-3">Vehicles</h5>
          <h3>{loading ? '...' : dashboard?.vehicleCount}</h3>
          <p>Total Vehicles</p>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 mb-3">
        <div className="admin-panel-card">
          <h5 className="mb-3">Checklists</h5>
          <h3>{loading ? '...' : dashboard?.checklistCount}</h3>
          <p>Checklists Created</p>
        </div>
      </div>
    </div>

                {/* Other Content */}
                <div className="row">
                    <div className="col-lg-6 col-md-12">
                        <div className="admin-panel-chart-card-repair">
                            <h5 className="mb-3">Repair Priority Class Trends</h5>
                            <div className="admin-panel-placeholder1">[Chart Placeholder]</div>
                            <div className="admin-panel-legend mt-3">
                                <span className="legend-no-priority">No Repair Priority Class</span>
                                <span className="legend-emergency">Emergency</span>
                                <span className="legend-non-scheduled">Non-Scheduled</span>
                                <span className="legend-scheduled">Scheduled</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-12">
                        <div className="admin-panel-chart-card text-center">
                            <h5 className="mb-3">Repair Priority Class Trends</h5>
                            <div className="d-flex justify-content-around">
                                <div>
                                    <h3 className="">3</h3>
                                    <p>Overdue</p>
                                </div>
                                <div>
                                    <h3 className="text-warning">1</h3>
                                    <p>Due Soon</p>
                                </div>
                            </div>
                        </div>
                        <div className="admin-panel-chart-card mt-3">
                            <h5 className="mb-3">Time To Resolve</h5>
                            <div className="admin-panel-placeholder2">
                                [Line Chart Placeholder]
                            </div>
                            <div className="admin-panel-legend mt-3">
                                <span className="legend-time-resolve">Avg. Time To Resolve</span>
                                <span className="legend-issue-count"># Of Issues</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminDashboard
