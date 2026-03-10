import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

export default function Assignments() {
    const [assignments, setAssignments] = useState([]);

    useEffect(() => {
        dataService.getAssignments().then(setAssignments);
    }, []);

    return (
        <div className="container">
            <h2>Assignments</h2>
            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Course</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Marks</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assignments.map((assign, i) => (
                            <tr key={i}>
                                <td>{assign.title}</td>
                                <td>{assign.courseCode}</td>
                                <td>{assign.dueDate}</td>
                                <td>
                                    <span className={
                                        assign.status === 'Pending' ? 'text-warning' :
                                            assign.status === 'Submitted' ? 'text-success' :
                                                assign.status === 'Late' ? 'text-danger' : ''
                                    }>{assign.status}</span>
                                </td>
                                <td>{assign.maxMarks}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
