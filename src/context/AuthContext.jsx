import { createContext, useContext, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    const navigate = useNavigate();

    const login = useCallback(async (username, password) => {
        try {
            const res = await fetch('/data/users.json');
            const users = await res.json();
            const found = users.find(u => u.username === username && u.password === password);

            if (found) {
                localStorage.setItem('user', JSON.stringify(found));
                setUser(found);
                navigate(found.role === 'admin' ? '/admin' : '/dashboard');
            } else {
                alert('Invalid username or password');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed. Please try again.');
        }
    }, [navigate]);

    const logout = useCallback(() => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/auth');
    }, [navigate]);

    const isLoggedIn = !!user;
    const role = user?.role || null;
    const isAdmin = role === 'admin';

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoggedIn, role, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
