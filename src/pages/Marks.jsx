import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

export default function Marks() {
    const [marks, setMarks] = useState([]);

    useEffect(() => {
        dataService.getMarks().then(setMarks);
    }, []);

    const getGradeClass = (grade) => {
        if (grade.startsWith('A')) return 'text-success';
        if (grade.startsWith('B') || grade.startsWith('C')) return 'text-warning';
        if (grade === 'F') return 'text-danger';
        return '';
    };

    return (
        <div className="container">
            <h2>Academic Results</h2>
            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Course Code</th>
                            <th>Internal</th>
                            <th>External</th>
                            <th>Total</th>
                            <th>Grade</th>
                            <th>GPA</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marks.map((mark, i) => (
                            <tr key={i}>
                                <td>{mark.courseCode}</td>
                                <td>{mark.internal}</td>
                                <td>{mark.external}</td>
                                <td><strong>{mark.total}</strong></td>
                                <td>
                                    <span className={getGradeClass(mark.grade)}>{mark.grade}</span>
                                </td>
                                <td>{mark.gpa}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
