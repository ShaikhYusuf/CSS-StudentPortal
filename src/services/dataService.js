const BASE_URL = '/data';

async function fetchJson(path) {
    const res = await fetch(`${BASE_URL}/${path}`);
    if (!res.ok) throw new Error(`Failed to fetch ${path}`);
    return res.json();
}

async function saveJson(file, data) {
    const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file, data }),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save');
    }
    return res.json();
}

export const dataService = {
    getUsers: () => fetchJson('users.json'),
    getStudentProfile: () => fetchJson('students.json'),
    getCourses: () => fetchJson('courses.json'),
    getAttendance: () => fetchJson('attendance.json'),
    getMarks: () => fetchJson('marks.json'),
    getAssignments: () => fetchJson('assignments.json'),
    getNotices: () => fetchJson('notices.json'),
    getFees: () => fetchJson('fees.json'),
    getTimetable: () => fetchJson('timetable.json'),
    getFeedback: () => fetchJson('feedback.json'),

    saveUsers: (data) => saveJson('users.json', data),
    saveStudents: (data) => saveJson('students.json', data),
    saveFeedback: (data) => saveJson('feedback.json', data),
};
