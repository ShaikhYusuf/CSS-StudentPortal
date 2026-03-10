import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../services/dataService';
import './Dashboard.css';

ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement,
    BarElement, Title, Tooltip, Legend, Filler
);

export default function Dashboard() {
    const { user } = useAuth();
    const [summary, setSummary] = useState(null);
    const [alerts, setAlerts] = useState([]);
    const [attendanceChart, setAttendanceChart] = useState(null);
    const [marksChart, setMarksChart] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    async function loadDashboardData() {
        try {
            const [users, attendance, marks, assignments, fees] = await Promise.all([
                dataService.getUsers(),
                dataService.getAttendance(),
                dataService.getMarks(),
                dataService.getAssignments(),
                dataService.getFees()
            ]);

            // Summary
            const attendanceRecord = attendance.find(a => a.percentage);
            const pendingAssignments = assignments.filter(a => a.status === 'Pending').length;
            const pendingFees = fees.filter(f => f.status === 'Pending').length;
            const totalGPA = marks.reduce((sum, m) => sum + (m.gpa || 0), 0);
            const cgpa = marks.length ? (totalGPA / marks.length).toFixed(2) : '0.00';

            setSummary({
                welcomeMessage: `Welcome back, ${user?.name || 'Student'}!`,
                attendancePercentage: attendanceRecord ? attendanceRecord.percentage : 0,
                cgpa: parseFloat(cgpa),
                pendingAssignmentsCount: pendingAssignments,
                pendingFeesCount: pendingFees,
            });

            // Alerts
            const newAlerts = [];
            if (attendanceRecord && attendanceRecord.percentage < 75) {
                newAlerts.push({
                    type: 'danger',
                    message: `Low Attendance: ${attendanceRecord.percentage}% (Below 75%)`,
                    icon: 'warning'
                });
            }
            if (pendingAssignments > 0) {
                newAlerts.push({
                    type: 'warning',
                    message: `You have ${pendingAssignments} pending assignment(s).`,
                    icon: 'assignment_late'
                });
            }
            if (fees.some(f => f.status === 'Pending')) {
                newAlerts.push({
                    type: 'danger',
                    message: 'You have pending fee dues.',
                    icon: 'attach_money'
                });
            }
            setAlerts(newAlerts);

            // Charts
            setAttendanceChart({
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Attendance %',
                    data: [85, 88, 82, 90, 85, 89],
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    borderColor: '#3498db',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: true
                }]
            });

            setMarksChart({
                labels: marks.map(m => m.courseCode),
                datasets: [{
                    label: 'Marks',
                    data: marks.map(m => m.total),
                    backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6'],
                    borderWidth: 1
                }]
            });

        } catch (err) {
            console.error('Failed to load dashboard data', err);
        } finally {
            setIsLoading(false);
        }
    }

    const lineChartOptions = { responsive: true, maintainAspectRatio: false };
    const barChartOptions = { responsive: true, maintainAspectRatio: false };

    if (isLoading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading Dashboard...</p>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            {/* Welcome Banner */}
            <div className="welcome-banner mb-4">
                <h1>{summary?.welcomeMessage}</h1>
                <p>Here's what's happening today.</p>
            </div>

            {/* Alerts */}
            {alerts.length > 0 && (
                <div className="alerts-section mb-4">
                    {alerts.map((alert, i) => (
                        <div key={i} className={`alert-item ${alert.type}`}>
                            <span className="material-icons">{alert.icon}</span>
                            <span>{alert.message}</span>
                        </div>
                    ))}
                </div>
            )}

            {/* Stats Grid */}
            <div className="stats-grid mb-4">
                <div className="stat-card attendance">
                    <div className="stat-value">{summary?.attendancePercentage}%</div>
                    <div className="stat-label">Attendance</div>
                </div>
                <div className="stat-card cgpa">
                    <div className="stat-value">{summary?.cgpa}</div>
                    <div className="stat-label">CGPA</div>
                </div>
                <div className="stat-card assignments">
                    <div className="stat-value">{summary?.pendingAssignmentsCount}</div>
                    <div className="stat-label">Pending Assignments</div>
                </div>
                <div className="stat-card fees">
                    <div className="stat-value">{summary?.pendingFeesCount}</div>
                    <div className="stat-label">Pending Fees</div>
                </div>
            </div>

            {/* Charts */}
            <div className="charts-grid mb-4">
                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Attendance Trends</h3>
                    </div>
                    <div className="chart-container">
                        {attendanceChart && <Line data={attendanceChart} options={lineChartOptions} />}
                    </div>
                </div>
                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Academic Performance</h3>
                    </div>
                    <div className="chart-container">
                        {marksChart && <Bar data={marksChart} options={barChartOptions} />}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="actions-row">
                <Link to="/assignments" className="btn btn-primary">View Assignments</Link>
                <Link to="/fees" className="btn btn-accent">Pay Fees</Link>
                <Link to="/profile" className="btn btn-outline">Update Profile</Link>
            </div>
        </div>
    );
}
