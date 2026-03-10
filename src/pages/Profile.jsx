import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
    const [student, setStudent] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            dataService.getStudentProfile().then(data => {
                // Try matching by ID first, then by name as fallback
                let found = data.find(s => s.id === user.id);
                if (!found) {
                    found = data.find(s => s.name === user.name);
                }
                if (!found && data.length > 0) {
                    found = data[0];
                }
                setStudent(found);
            });
        }
    }, [user]);

    if (!student) {
        return (
            <div className="container">
                <h2>My Profile</h2>
                <p className="text-muted">Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>My Profile</h2>

            <div className="card">
                <div className="card-body">
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>

                        <div style={{ flex: '0 0 150px', textAlign: 'center' }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                background: 'var(--border-color)',
                                borderRadius: '50%',
                                margin: '0 auto',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '3rem',
                                color: 'var(--secondary-color)',
                                fontWeight: 700
                            }}>
                                {student.name.charAt(0)}
                            </div>
                        </div>

                        <div style={{ flex: 1 }}>
                            <h3 style={{ marginTop: 0, color: 'var(--primary-color)' }}>{student.name}</h3>
                            <p className="text-muted" style={{ fontSize: '1.1rem' }}>{student.rollNo}</p>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                gap: '1rem',
                                marginTop: '1.5rem'
                            }}>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Department</strong>
                                    <span>{student.department}</span>
                                </div>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Course</strong>
                                    <span>{student.course}</span>
                                </div>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Semester</strong>
                                    <span>{student.semester}</span>
                                </div>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Email</strong>
                                    <span>{student.email}</span>
                                </div>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Phone</strong>
                                    <span>{student.phone}</span>
                                </div>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--secondary-color)' }}>Address</strong>
                                    <span>{student.address}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
