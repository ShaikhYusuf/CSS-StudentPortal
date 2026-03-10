import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

export default function Fees() {
    const [fees, setFees] = useState([]);

    useEffect(() => {
        dataService.getFees().then(setFees);
    }, []);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);
    };

    return (
        <div className="container">
            <h2>Fee Details</h2>
            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Semester</th>
                            <th>Type</th>
                            <th>Total Amount</th>
                            <th>Paid</th>
                            <th>Pending</th>
                            <th>Status</th>
                            <th>Due Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fees.map((fee, i) => (
                            <tr key={i}>
                                <td>{fee.semester}</td>
                                <td>{fee.type}</td>
                                <td>{formatCurrency(fee.amount)}</td>
                                <td>{formatCurrency(fee.paid)}</td>
                                <td>{formatCurrency(fee.pending)}</td>
                                <td>
                                    <span className={fee.status === 'Paid' ? 'text-success' : 'text-danger'}>
                                        {fee.status}
                                    </span>
                                </td>
                                <td>{fee.dueDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
