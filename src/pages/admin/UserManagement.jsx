import { useState, useEffect } from 'react';
import { dataService } from '../../services/dataService';
import './UserManagement.css';

export default function UserManagement() {
    const [users, setUsers] = useState([]);
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', username: '', password: '', role: 'student' });
    const [isLoading, setIsLoading] = useState(true);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            const [usersData, studentsData] = await Promise.all([
                dataService.getUsers(),
                dataService.getStudentProfile(),
            ]);
            setUsers(usersData);
            setStudents(studentsData);
        } catch (err) {
            console.error('Failed to load data', err);
        } finally {
            setIsLoading(false);
        }
    }

    function openAddModal() {
        setEditingUser(null);
        setFormData({ name: '', username: '', password: '', role: 'student' });
        setShowModal(true);
    }

    function openEditModal(user) {
        setEditingUser(user);
        setFormData({ name: user.name, username: user.username, password: '', role: user.role });
        setShowModal(true);
    }

    async function handleSave() {
        if (!formData.name.trim() || !formData.username.trim()) return;

        try {
            let updatedUsers;
            let updatedStudents = [...students];

            if (editingUser) {
                // Edit existing user
                updatedUsers = users.map(u => {
                    if (u.id !== editingUser.id) return u;
                    return {
                        ...u,
                        name: formData.name,
                        username: formData.username,
                        role: formData.role,
                        ...(formData.password ? { password: formData.password } : {}),
                    };
                });

                // Also update students.json if the user is/was a student
                updatedStudents = students.map(s => {
                    if (s.id !== editingUser.id) return s;
                    return { ...s, name: formData.name };
                });
            } else {
                // Add new user
                const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
                const newUser = {
                    id: newId,
                    name: formData.name,
                    username: formData.username,
                    password: formData.password || 'password123',
                    role: formData.role,
                };
                updatedUsers = [...users, newUser];

                // If new user is a student, add to students.json too
                if (formData.role === 'student') {
                    updatedStudents = [...students, {
                        id: newId,
                        name: formData.name,
                        rollNo: formData.username,
                        email: `${formData.username}@example.com`,
                        phone: '',
                        address: '',
                        course: 'Computer Engineering',
                        department: 'CO',
                        semester: 1,
                        photoUrl: 'assets/images/student.jpg',
                    }];
                }
            }

            await dataService.saveUsers(updatedUsers);
            await dataService.saveStudents(updatedStudents);

            setUsers(updatedUsers);
            setStudents(updatedStudents);
            setShowModal(false);
        } catch (err) {
            console.error('Failed to save user', err);
            alert('Failed to save user. Please try again.');
        }
    }

    async function handleDelete(userId) {
        try {
            const updatedUsers = users.filter(u => u.id !== userId);
            const updatedStudents = students.filter(s => s.id !== userId);

            await dataService.saveUsers(updatedUsers);
            await dataService.saveStudents(updatedStudents);

            setUsers(updatedUsers);
            setStudents(updatedStudents);
            setDeleteConfirm(null);
        } catch (err) {
            console.error('Failed to delete user', err);
            alert('Failed to delete user. Please try again.');
        }
    }

    const filteredUsers = users.filter(u => {
        const matchesSearch =
            u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.username.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === 'all' || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    if (isLoading) {
        return (
            <div className="admin-loading">
                <div className="admin-spinner"></div>
                <p>Loading Users...</p>
            </div>
        );
    }

    return (
        <div className="user-management">
            <div className="admin-page-header">
                <h1>User Management</h1>
                <p>Manage all portal users and their roles</p>
            </div>

            {/* Toolbar */}
            <div className="um-toolbar">
                <div className="um-search-group">
                    <span className="material-icons um-search-icon">search</span>
                    <input
                        type="text"
                        placeholder="Search by name or username..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="um-search-input"
                    />
                </div>
                <div className="um-toolbar-actions">
                    <select
                        value={roleFilter}
                        onChange={e => setRoleFilter(e.target.value)}
                        className="um-filter-select"
                    >
                        <option value="all">All Roles</option>
                        <option value="admin">Admin</option>
                        <option value="student">Student</option>
                    </select>
                    <button className="um-btn-add" onClick={openAddModal}>
                        <span className="material-icons">person_add</span>
                        <span>Add User</span>
                    </button>
                </div>
            </div>

            {/* Users Table */}
            <div className="um-table-wrapper">
                <table className="um-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="um-empty">No users found</td>
                            </tr>
                        ) : (
                            filteredUsers.map(user => (
                                <tr key={user.id}>
                                    <td>
                                        <div className="um-user-cell">
                                            <div className="um-avatar">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span>{user.name}</span>
                                        </div>
                                    </td>
                                    <td><code className="um-username">{user.username}</code></td>
                                    <td>
                                        <span className={`um-role-badge ${user.role}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="um-actions">
                                            <button
                                                className="um-btn-action edit"
                                                onClick={() => openEditModal(user)}
                                                title="Edit"
                                            >
                                                <span className="material-icons">edit</span>
                                            </button>
                                            {deleteConfirm === user.id ? (
                                                <div className="um-delete-confirm">
                                                    <button
                                                        className="um-btn-action confirm-yes"
                                                        onClick={() => handleDelete(user.id)}
                                                        title="Confirm Delete"
                                                    >
                                                        <span className="material-icons">check</span>
                                                    </button>
                                                    <button
                                                        className="um-btn-action confirm-no"
                                                        onClick={() => setDeleteConfirm(null)}
                                                        title="Cancel"
                                                    >
                                                        <span className="material-icons">close</span>
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    className="um-btn-action delete"
                                                    onClick={() => setDeleteConfirm(user.id)}
                                                    title="Delete"
                                                >
                                                    <span className="material-icons">delete</span>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="um-footer-info">
                Showing {filteredUsers.length} of {users.length} users
            </div>

            {/* Modal */}
            {showModal && (
                <div className="um-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="um-modal" onClick={e => e.stopPropagation()}>
                        <div className="um-modal-header">
                            <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
                            <button className="um-modal-close" onClick={() => setShowModal(false)}>
                                <span className="material-icons">close</span>
                            </button>
                        </div>
                        <div className="um-modal-body">
                            <div className="um-form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter full name"
                                />
                            </div>
                            <div className="um-form-group">
                                <label>Username</label>
                                <input
                                    type="text"
                                    value={formData.username}
                                    onChange={e => setFormData({ ...formData, username: e.target.value })}
                                    placeholder="Enter username"
                                />
                            </div>
                            <div className="um-form-group">
                                <label>{editingUser ? 'New Password (leave blank to keep)' : 'Password'}</label>
                                <input
                                    type="text"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    placeholder={editingUser ? 'Leave blank to keep current' : 'Enter password'}
                                />
                            </div>
                            <div className="um-form-group">
                                <label>Role</label>
                                <select
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                >
                                    <option value="student">Student</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>
                        <div className="um-modal-footer">
                            <button className="um-btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="um-btn-save" onClick={handleSave}>
                                {editingUser ? 'Save Changes' : 'Add User'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
