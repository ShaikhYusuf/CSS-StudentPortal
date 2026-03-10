import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

export default function Attendance() {
    const [attendance, setAttendance] = useState([]);
    const [overallPercentage, setOverallPercentage] = useState(0);

    useEffect(() => {
        dataService.getAttendance().then(data => {
            setAttendance(data.filter(d => d.date));
            const summary = data.find(d => d.percentage);
            if (summary) setOverallPercentage(summary.percentage);
        });
    }, []);

    return (
        <div className="container">
            <h2>Attendance</h2>
            {overallPercentage > 0 && (
                <p style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    Overall: <strong style={{ color: overallPercentage >= 75 ? 'var(--success-color)' : 'var(--danger-color)' }}>
                        {overallPercentage}%
                    </strong>
                </p>
            )}
            <table className="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Remarks</th>
                    </tr>
                </thead>
                <tbody>
                    {attendance.map((record, i) => (
                        <tr key={i}>
                            <td>{record.date}</td>
                            <td>
                                <span className={record.status === 'Present' ? 'text-success' : 'text-danger'}>
                                    {record.status}
                                </span>
                            </td>
                            <td><small className="text-muted">{record.remarks || '-'}</small></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
