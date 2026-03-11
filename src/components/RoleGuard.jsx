import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleGuard({ allowedRole, children }) {
    const { user, isLoggedIn } = useAuth();

    if (!isLoggedIn) return <Navigate to="/auth" replace />;

    if (user.role !== allowedRole) {
        const fallback = user.role === 'admin' ? '/admin' : '/dashboard';
        return <Navigate to={fallback} replace />;
    }

    return children;
}
