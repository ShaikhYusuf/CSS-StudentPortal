import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminLayout.css';

const adminNavItems = [
    { path: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
    { path: '/admin/users', label: 'User Management', icon: 'people' },
    { path: '/admin/feedback', label: 'Feedback Reviews', icon: 'rate_review' },
];

export default function AdminLayout() {
    const { user, logout } = useAuth();

    return (
        <div className="admin-layout-wrapper">
            <aside className="admin-sidebar">
                <div className="admin-sidebar-header">
                    <div className="admin-logo">
                        <span className="material-icons">admin_panel_settings</span>
                        <h3>Admin Panel</h3>
                    </div>
                    <p className="admin-user-greeting">Hello, {user?.name}</p>
                </div>

                <nav className="admin-sidebar-nav">
                    {adminNavItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
                        >
                            <span className="material-icons">{item.icon}</span>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="admin-sidebar-footer">
                    <NavLink to="/dashboard" className="btn-portal-link">
                        <span className="material-icons">school</span>
                        <span>Student Portal</span>
                    </NavLink>
                    <button className="btn-admin-logout" onClick={logout}>
                        <span className="material-icons">logout</span>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            <main className="admin-main-content">
                <Outlet />
            </main>
        </div>
    );
}
