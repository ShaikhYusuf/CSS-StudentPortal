import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class DataService {

    private baseUrl = 'assets/data';

    constructor(private http: HttpClient) { }

    getUsers(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/users.json`);
    }

    getStudentProfile(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/students.json`);
    }

    getCourses(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/courses.json`);
    }

    getAttendance(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/attendance.json`);
    }

    getMarks(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/marks.json`);
    }

    getAssignments(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/assignments.json`);
    }

    getNotices(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/notices.json`);
    }

    getFees(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/fees.json`);
    }

    getTimetable(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/timetable.json`);
    }
}
