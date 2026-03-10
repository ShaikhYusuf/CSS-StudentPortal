import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

export default function Notices() {
    const [notices, setNotices] = useState([]);

    useEffect(() => {
        dataService.getNotices().then(setNotices);
    }, []);

    return (
        <div className="container">
            <h2>Notice Board</h2>
            <div className="list-group">
                {notices.map((notice, i) => (
                    <div key={i} className="list-group-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h5>
                                    {notice.title}
                                    {notice.important && (
                                        <span style={{
                                            fontSize: '0.7em',
                                            background: 'var(--danger-color)',
                                            color: 'white',
                                            padding: '2px 6px',
                                            borderRadius: '4px',
                                            marginLeft: '8px'
                                        }}>Important</span>
                                    )}
                                </h5>
                                <span className="text-muted" style={{ fontSize: '0.9em', marginBottom: '0.5rem', display: 'block' }}>
                                    Category: {notice.category} | Date: {notice.date}
                                </span>
                            </div>
                        </div>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{notice.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
