const BASE_URL = '/data';

async function fetchJson(path) {
    const res = await fetch(`${BASE_URL}/${path}`);
    if (!res.ok) throw new Error(`Failed to fetch ${path}`);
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
};
