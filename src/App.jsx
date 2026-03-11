import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import RoleGuard from './components/RoleGuard';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Assignments from './pages/Assignments';
import Attendance from './pages/Attendance';
import Courses from './pages/Courses';
import Fees from './pages/Fees';
import Marks from './pages/Marks';
import Notices from './pages/Notices';
import Profile from './pages/Profile';
import Timetable from './pages/Timetable';
import Feedback from './pages/Feedback';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import FeedbackManagement from './pages/admin/FeedbackManagement';

export default function App() {
    return (
        <Routes>
            <Route path="/auth" element={<Login />} />

            {/* Student Routes */}
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="assignments" element={<Assignments />} />
                <Route path="attendance" element={<Attendance />} />
                <Route path="courses" element={<Courses />} />
                <Route path="fees" element={<Fees />} />
                <Route path="marks" element={<Marks />} />
                <Route path="notices" element={<Notices />} />
                <Route path="profile" element={<Profile />} />
                <Route path="timetable" element={<Timetable />} />
                <Route path="feedback" element={<Feedback />} />
            </Route>

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <RoleGuard allowedRole="admin">
                            <AdminLayout />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="feedback" element={<FeedbackManagement />} />
            </Route>

            <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
    );
}
