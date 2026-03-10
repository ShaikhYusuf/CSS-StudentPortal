import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import './Timetable.css';

export default function Timetable() {
    const [timetable, setTimetable] = useState([]);
    const [currentDayIndex, setCurrentDayIndex] = useState(0);

    useEffect(() => {
        const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        dataService.getTimetable().then(data => {
            setTimetable(data);
            const index = data.findIndex(d => d.day.toLowerCase() === dayName.toLowerCase());
            setCurrentDayIndex(index >= 0 ? index : 0);
        });
    }, []);

    const getLines = (text) => {
        if (!text) return [];
        return text.split('\n');
    };

    if (timetable.length === 0) return null;

    const currentDay = timetable[currentDayIndex];

    return (
        <div className="timetable-wrapper">
            <div className="header-info">
                <h3>My Schedule</h3>
                <p className="subtitle">Semester VI • Room 404</p>
            </div>

            {/* Day Tabs */}
            <div className="day-tabs">
                {timetable.map((day, i) => (
                    <button
                        key={day.day}
                        className={`day-tab ${i === currentDayIndex ? 'active' : ''}`}
                        onClick={() => setCurrentDayIndex(i)}
                    >
                        {day.day}
                    </button>
                ))}
            </div>

            {/* Timeline */}
            <div className="day-schedule-container">
                <div className="timeline-feed">
                    {currentDay.slots.map((slot, i) => (
                        <div key={i} className={`timeline-item ${slot.type === 'BREAK' ? 'break-item' : ''}`}>
                            {/* Time Column */}
                            <div className="time-col">
                                <span className="start-time">{slot.time.split('-')[0]}</span>
                                <span className="end-time">{slot.time.split('-')[1]}</span>
                            </div>

                            {/* Connector */}
                            <div className="connector">
                                <div className={`dot ${slot.type !== 'BREAK' ? 'active-dot' : ''}`}></div>
                                {i < currentDay.slots.length - 1 && <div className="line"></div>}
                            </div>

                            {/* Card Column */}
                            <div className="content-col">
                                <div className={`slot-card ${slot.type === 'LAB' ? 'lab-card' : ''} ${slot.type === 'FREE' ? 'free-card' : ''}`}>
                                    <div className="card-header-row">
                                        <span className="slot-type">{slot.type}</span>
                                        {slot.type === 'LAB' && <span className="material-icons card-icon">science</span>}
                                        {slot.type === 'LECTURE' && <span className="material-icons card-icon">class</span>}
                                    </div>
                                    <h4 className="subject-title">
                                        {getLines(slot.subject).map((line, li) => (
                                            <span key={li}>
                                                {line}
                                                {li < getLines(slot.subject).length - 1 && <br />}
                                            </span>
                                        ))}
                                    </h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
