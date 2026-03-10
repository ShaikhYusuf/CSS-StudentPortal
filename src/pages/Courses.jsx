import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import './Courses.css';

export default function Courses() {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        dataService.getCourses().then(setCourses);
    }, []);

    return (
        <div className="courses-container">
            <div className="header-section">
                <h2>My Courses</h2>
                <p className="subtitle">Semester VI • Computer Engineering</p>
            </div>

            <div className="courses-grid">
                {courses.map((course, i) => (
                    <div className="course-card" key={i}>
                        <div className="card-content">
                            <h3 className="course-title">{course.name}</h3>

                            <div className="instructor-row">
                                <span className="material-icons person-icon">person</span>
                                <span className="instructor-name">{course.instructor}</span>
                            </div>

                            <div className="card-footer">
                                <div className="credits">
                                    <span className="material-icons">school</span>
                                    <span>{course.credits} Credits</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
