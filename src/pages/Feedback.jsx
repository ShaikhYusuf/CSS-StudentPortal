import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../services/dataService';
import './Feedback.css';

export default function Feedback() {
    const { user } = useAuth();
    const [allFeedback, setAllFeedback] = useState([]);
    const [myFeedback, setMyFeedback] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        category: 'General',
        subject: '',
        message: '',
        rating: 0,
    });

    useEffect(() => {
        loadFeedback();
    }, []);

    async function loadFeedback() {
        try {
            const feedbackData = await dataService.getFeedback();
            setAllFeedback(feedbackData);
            setMyFeedback(feedbackData.filter(f => f.studentId === user.id));
        } catch (err) {
            console.error('Failed to load feedback', err);
        } finally {
            setIsLoading(false);
        }
    }

    function handleStarClick(rating) {
        setFormData(prev => ({ ...prev, rating }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!formData.subject.trim() || !formData.message.trim() || formData.rating === 0) return;

        const newEntry = {
            id: allFeedback.length > 0 ? Math.max(...allFeedback.map(f => f.id)) + 1 : 1,
            studentId: user.id,
            studentName: user.name,
            category: formData.category,
            subject: formData.subject,
            message: formData.message,
            rating: formData.rating,
            date: new Date().toISOString().split('T')[0],
            status: 'Pending',
        };

        try {
            const updatedFeedback = [...allFeedback, newEntry];
            await dataService.saveFeedback(updatedFeedback);

            setAllFeedback(updatedFeedback);
            setMyFeedback(updatedFeedback.filter(f => f.studentId === user.id));
            setFormData({ category: 'General', subject: '', message: '', rating: 0 });
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 3000);
            setShowForm(false);
        } catch (err) {
            console.error('Failed to submit feedback', err);
            alert('Failed to submit feedback. Please try again.');
        }
    }

    if (isLoading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading Feedback...</p>
            </div>
        );
    }

    return (
        <div className="feedback-page">
            <div className="feedback-header">
                <div>
                    <h2>Student Feedback</h2>
                    <p className="feedback-subtitle">Share your thoughts and help us improve</p>
                </div>
                <button
                    className="fb-btn-new"
                    onClick={() => setShowForm(!showForm)}
                >
                    <span className="material-icons">{showForm ? 'close' : 'add'}</span>
                    <span>{showForm ? 'Cancel' : 'New Feedback'}</span>
                </button>
            </div>

            {/* Success Message */}
            {submitted && (
                <div className="fb-success-toast">
                    <span className="material-icons">check_circle</span>
                    <span>Feedback submitted successfully!</span>
                </div>
            )}

            {/* Submission Form */}
            {showForm && (
                <div className="fb-form-card">
                    <h3>Submit Feedback</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="fb-form-row">
                            <div className="fb-form-group">
                                <label>Category</label>
                                <select
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="Course">Course</option>
                                    <option value="Faculty">Faculty</option>
                                    <option value="Infrastructure">Infrastructure</option>
                                    <option value="General">General</option>
                                </select>
                            </div>
                            <div className="fb-form-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    value={formData.subject}
                                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                    placeholder="Brief title for your feedback"
                                />
                            </div>
                        </div>

                        <div className="fb-form-group">
                            <label>Message</label>
                            <textarea
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                placeholder="Describe your feedback in detail..."
                                rows="4"
                            />
                        </div>

                        <div className="fb-form-group">
                            <label>Rating</label>
                            <div className="fb-star-rating">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        type="button"
                                        className={`fb-star-btn ${star <= formData.rating ? 'active' : ''}`}
                                        onClick={() => handleStarClick(star)}
                                    >
                                        ★
                                    </button>
                                ))}
                                <span className="fb-rating-text">
                                    {formData.rating === 0 ? 'Select a rating' :
                                     formData.rating === 1 ? 'Poor' :
                                     formData.rating === 2 ? 'Fair' :
                                     formData.rating === 3 ? 'Good' :
                                     formData.rating === 4 ? 'Very Good' : 'Excellent'}
                                </span>
                            </div>
                        </div>

                        <div className="fb-form-actions">
                            <button type="submit" className="fb-btn-submit">
                                <span className="material-icons">send</span>
                                Submit Feedback
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* My Feedback List */}
            <div className="fb-my-section">
                <h3>My Feedback ({myFeedback.length})</h3>

                {myFeedback.length === 0 ? (
                    <div className="fb-empty">
                        <span className="material-icons">feedback</span>
                        <p>You haven't submitted any feedback yet.</p>
                        <button className="fb-btn-cta" onClick={() => setShowForm(true)}>
                            Submit your first feedback
                        </button>
                    </div>
                ) : (
                    <div className="fb-list">
                        {myFeedback.map(item => (
                            <div key={item.id} className="fb-card">
                                <div className="fb-card-header">
                                    <div className="fb-card-meta">
                                        <span className={`fb-category ${item.category.toLowerCase()}`}>
                                            {item.category}
                                        </span>
                                        <span className={`fb-status ${item.status.toLowerCase()}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <div className="fb-card-stars">
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <span key={s} className={`fb-mini-star ${s <= item.rating ? 'filled' : ''}`}>★</span>
                                        ))}
                                    </div>
                                </div>
                                <h4>{item.subject}</h4>
                                <p>{item.message}</p>
                                <span className="fb-card-date">{item.date}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
