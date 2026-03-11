import { useState, useEffect } from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { dataService } from '../../services/dataService';
import './AdminDashboard.css';

ChartJS.register(
    CategoryScale, LinearScale, BarElement,
    ArcElement, Title, Tooltip, Legend
);

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [departmentChart, setDepartmentChart] = useState(null);
    const [feeChart, setFeeChart] = useState(null);
    const [recentActivity, setRecentActivity] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadAdminData();
    }, []);

    async function loadAdminData() {
        try {
            const [users, students, courses, fees, feedback, notices] = await Promise.all([
                dataService.getUsers(),
                dataService.getStudentProfile(),
                dataService.getCourses(),
                dataService.getFees(),
                dataService.getFeedback(),
                dataService.getNotices(),
            ]);

            const allFeedback = feedback;

            // Stats
            const studentCount = users.filter(u => u.role === 'student').length;
            const pendingFees = fees.filter(f => f.status === 'Pending').length;
            const pendingFeedback = allFeedback.filter(f => f.status === 'Pending').length;

            setStats({
                totalStudents: studentCount,
                totalCourses: courses.length,
                pendingFees,
                pendingFeedback,
                totalFeedback: allFeedback.length,
            });

            // Department chart
            const deptCounts = {};
            students.forEach(s => {
                const dept = s.department || 'Other';
                deptCounts[dept] = (deptCounts[dept] || 0) + 1;
            });

            setDepartmentChart({
                labels: Object.keys(deptCounts),
                datasets: [{
                    data: Object.values(deptCounts),
                    backgroundColor: [
                        'rgba(242, 161, 22, 0.8)',
                        'rgba(46, 204, 113, 0.8)',
                        'rgba(52, 152, 219, 0.8)',
                        'rgba(155, 89, 182, 0.8)',
                        'rgba(231, 76, 60, 0.8)',
                    ],
                    borderWidth: 0,
                    hoverOffset: 8,
                }],
            });

            // Fee chart
            const paidCount = fees.filter(f => f.status === 'Paid').length;
            const unpaidCount = fees.filter(f => f.status === 'Pending').length;
            setFeeChart({
                labels: ['Paid', 'Pending'],
                datasets: [{
                    label: 'Fee Status',
                    data: [paidCount, unpaidCount],
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                    ],
                    borderRadius: 8,
                    borderWidth: 0,
                }],
            });

            // Recent activity
            const activities = [
                ...notices.slice(0, 3).map(n => ({
                    type: 'notice',
                    icon: 'campaign',
                    title: n.title,
                    detail: n.date,
                    color: '#3498db',
                })),
                ...allFeedback.slice(0, 3).map(f => ({
                    type: 'feedback',
                    icon: 'feedback',
                    title: f.subject,
                    detail: `${f.studentName} • ${f.status}`,
                    color: f.status === 'Pending' ? '#f59e0b' : '#10b981',
                })),
            ];
            setRecentActivity(activities.slice(0, 6));

        } catch (err) {
            console.error('Failed to load admin data', err);
        } finally {
            setIsLoading(false);
        }
    }

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom', labels: { padding: 20, usePointStyle: true } },
        },
        cutout: '65%',
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } },
            x: { grid: { display: false } },
        },
    };

    if (isLoading) {
        return (
            <div className="admin-loading">
                <div className="admin-spinner"></div>
                <p>Loading Admin Dashboard...</p>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <div className="admin-page-header">
                <h1>Admin Dashboard</h1>
                <p>Overview of portal activity and key metrics</p>
            </div>

            {/* Stats Cards */}
            <div className="admin-stats-grid">
                <div className="admin-stat-card stat-students">
                    <div className="admin-stat-icon">
                        <span className="material-icons">groups</span>
                    </div>
                    <div className="admin-stat-info">
                        <span className="admin-stat-value">{stats?.totalStudents}</span>
                        <span className="admin-stat-label">Total Students</span>
                    </div>
                </div>

                <div className="admin-stat-card stat-courses">
                    <div className="admin-stat-icon">
                        <span className="material-icons">menu_book</span>
                    </div>
                    <div className="admin-stat-info">
                        <span className="admin-stat-value">{stats?.totalCourses}</span>
                        <span className="admin-stat-label">Total Courses</span>
                    </div>
                </div>

                <div className="admin-stat-card stat-fees">
                    <div className="admin-stat-icon">
                        <span className="material-icons">account_balance_wallet</span>
                    </div>
                    <div className="admin-stat-info">
                        <span className="admin-stat-value">{stats?.pendingFees}</span>
                        <span className="admin-stat-label">Pending Fees</span>
                    </div>
                </div>

                <div className="admin-stat-card stat-feedback">
                    <div className="admin-stat-icon">
                        <span className="material-icons">rate_review</span>
                    </div>
                    <div className="admin-stat-info">
                        <span className="admin-stat-value">{stats?.pendingFeedback}</span>
                        <span className="admin-stat-label">Pending Feedback</span>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="admin-charts-grid">
                <div className="admin-chart-card">
                    <div className="admin-chart-header">
                        <h3>Students by Department</h3>
                    </div>
                    <div className="admin-chart-body">
                        {departmentChart && <Doughnut data={departmentChart} options={doughnutOptions} />}
                    </div>
                </div>

                <div className="admin-chart-card">
                    <div className="admin-chart-header">
                        <h3>Fee Collection Status</h3>
                    </div>
                    <div className="admin-chart-body">
                        {feeChart && <Bar data={feeChart} options={barOptions} />}
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="admin-activity-section">
                <h3>Recent Activity</h3>
                <div className="admin-activity-list">
                    {recentActivity.map((item, i) => (
                        <div key={i} className="admin-activity-item">
                            <div
                                className="admin-activity-icon"
                                style={{ backgroundColor: `${item.color}15`, color: item.color }}
                            >
                                <span className="material-icons">{item.icon}</span>
                            </div>
                            <div className="admin-activity-content">
                                <span className="admin-activity-title">{item.title}</span>
                                <span className="admin-activity-detail">{item.detail}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
