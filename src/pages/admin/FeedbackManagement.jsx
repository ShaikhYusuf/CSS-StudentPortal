import { useState, useEffect } from 'react';
import { dataService } from '../../services/dataService';
import './FeedbackManagement.css';

export default function FeedbackManagement() {
    const [feedback, setFeedback] = useState([]);
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadFeedback();
    }, []);

    async function loadFeedback() {
        try {
            const feedbackData = await dataService.getFeedback();
            setFeedback(feedbackData);
        } catch (err) {
            console.error('Failed to load feedback', err);
        } finally {
            setIsLoading(false);
        }
    }

    async function updateStatus(feedbackId, newStatus) {
        try {
            const updatedFeedback = feedback.map(f =>
                f.id === feedbackId ? { ...f, status: newStatus } : f
            );
            await dataService.saveFeedback(updatedFeedback);
            setFeedback(updatedFeedback);
        } catch (err) {
            console.error('Failed to update status', err);
            alert('Failed to update status. Please try again.');
        }
    }

    const filtered = feedback.filter(f => {
        const matchCat = categoryFilter === 'all' || f.category === categoryFilter;
        const matchStatus = statusFilter === 'all' || f.status === statusFilter;
        return matchCat && matchStatus;
    });

    const stats = {
        total: feedback.length,
        pending: feedback.filter(f => f.status === 'Pending').length,
        reviewed: feedback.filter(f => f.status === 'Reviewed').length,
        resolved: feedback.filter(f => f.status === 'Resolved').length,
    };

    if (isLoading) {
        return (
            <div className="admin-loading">
                <div className="admin-spinner"></div>
                <p>Loading Feedback...</p>
            </div>
        );
    }

    return (
        <div className="feedback-mgmt">
            <div className="admin-page-header">
                <h1>Feedback Management</h1>
                <p>Review and manage all student feedback</p>
            </div>

            {/* Stats Bar */}
            <div className="fm-stats-bar">
                <div className="fm-stat-pill">
                    <span className="fm-stat-num">{stats.total}</span>
                    <span className="fm-stat-text">Total</span>
                </div>
                <div className="fm-stat-pill pending">
                    <span className="fm-stat-num">{stats.pending}</span>
                    <span className="fm-stat-text">Pending</span>
                </div>
                <div className="fm-stat-pill reviewed">
                    <span className="fm-stat-num">{stats.reviewed}</span>
                    <span className="fm-stat-text">Reviewed</span>
                </div>
                <div className="fm-stat-pill resolved">
                    <span className="fm-stat-num">{stats.resolved}</span>
                    <span className="fm-stat-text">Resolved</span>
                </div>
            </div>

            {/* Filters */}
            <div className="fm-filters">
                <select
                    value={categoryFilter}
                    onChange={e => setCategoryFilter(e.target.value)}
                    className="fm-filter-select"
                >
                    <option value="all">All Categories</option>
                    <option value="Course">Course</option>
                    <option value="Faculty">Faculty</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="General">General</option>
                </select>
                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="fm-filter-select"
                >
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Resolved">Resolved</option>
                </select>
            </div>

            {/* Feedback Cards */}
            <div className="fm-cards">
                {filtered.length === 0 ? (
                    <div className="fm-empty">
                        <span className="material-icons">inbox</span>
                        <p>No feedback entries found</p>
                    </div>
                ) : (
                    filtered.map(item => (
                        <div key={item.id} className="fm-card">
                            <div className="fm-card-top">
                                <div className="fm-card-meta">
                                    <span className={`fm-category-tag ${item.category.toLowerCase()}`}>
                                        {item.category}
                                    </span>
                                    <span className="fm-date">{item.date}</span>
                                </div>
                                <div className="fm-rating">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <span
                                            key={star}
                                            className={`fm-star ${star <= item.rating ? 'filled' : ''}`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <h4 className="fm-card-subject">{item.subject}</h4>
                            <p className="fm-card-message">{item.message}</p>

                            <div className="fm-card-bottom">
                                <div className="fm-student-info">
                                    <div className="fm-student-avatar">
                                        {item.studentName.charAt(0)}
                                    </div>
                                    <span>{item.studentName}</span>
                                </div>

                                <select
                                    className={`fm-status-select ${item.status.toLowerCase()}`}
                                    value={item.status}
                                    onChange={e => updateStatus(item.id, e.target.value)}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Reviewed">Reviewed</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
