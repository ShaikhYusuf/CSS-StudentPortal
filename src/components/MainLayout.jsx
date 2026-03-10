import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './MainLayout.css';

const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/assignments', label: 'Assignments' },
    { path: '/attendance', label: 'Attendance' },
    { path: '/courses', label: 'Courses' },
    { path: '/fees', label: 'Fees' },
    { path: '/marks', label: 'Marks' },
    { path: '/notices', label: 'Notices' },
    { path: '/timetable', label: 'Timetable' },
    { path: '/profile', label: 'Profile' },
];

export default function MainLayout() {
    const { logout } = useAuth();

    return (
        <div className="layout-wrapper">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h3>Student Portal</h3>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="btn-logout" onClick={logout}>Logout</button>
                </div>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
