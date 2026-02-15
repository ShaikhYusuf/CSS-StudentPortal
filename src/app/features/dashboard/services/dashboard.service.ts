import { Injectable } from '@angular/core';
import { DataService } from '../../../core/data.service';
import { Observable, forkJoin, map } from 'rxjs';
import { DashboardSummary, ChartData, Alert, Notice, TimetableItem } from '../models/dashboard.model';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    constructor(private dataService: DataService) { }

    getDashboardSummary(): Observable<DashboardSummary> {
        return forkJoin({
            user: this.dataService.getUsers(),
            attendance: this.dataService.getAttendance(),
            marks: this.dataService.getMarks(),
            assignments: this.dataService.getAssignments(),
            fees: this.dataService.getFees()
        }).pipe(
            map(data => {
                const student = data.user[0]; // Assuming first user
                const attendanceRecord = data.attendance.find(a => a.percentage);
                const pendingAssignments = data.assignments.filter((a: any) => a.status === 'Pending').length;
                const pendingFees = data.fees.filter((f: any) => f.status === 'Pending').length;

                // Calculate CGPA from marks
                const totalGPA = data.marks.reduce((sum: number, m: any) => sum + (m.gpa || 0), 0);
                const cgpa = data.marks.length ? (totalGPA / data.marks.length).toFixed(2) : '0.00';

                return {
                    welcomeMessage: `Welcome back, ${student?.name || 'Student'}!`,
                    attendancePercentage: attendanceRecord ? attendanceRecord.percentage : 0,
                    cgpa: parseFloat(cgpa as string),
                    pendingAssignmentsCount: pendingAssignments,
                    pendingFeesCount: pendingFees
                };
            })
        );
    }

    getAttendanceChartData(): Observable<ChartData> {
        return this.dataService.getAttendance().pipe(
            map(data => {
                const monthlyData = data.filter(d => d.month); // Assuming monthly breakdown exists
                // If no monthly data, mock it based on available records or static for demo
                // For this demo, let's create a static trend based on the overall percentage

                return {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Attendance %',
                        data: [85, 88, 82, 90, 85, 89], // Mock data for trend
                        backgroundColor: 'rgba(52, 152, 219, 0.2)',
                        borderColor: '#3498db',
                        borderWidth: 2
                    }]
                };
            })
        );
    }

    getMarksChartData(): Observable<ChartData> {
        return this.dataService.getMarks().pipe(
            map(marks => {
                return {
                    labels: marks.map((m: any) => m.courseCode),
                    datasets: [{
                        label: 'Marks',
                        data: marks.map((m: any) => m.total),
                        backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6'],
                        borderWidth: 1
                    }]
                };
            })
        );
    }

    getAlerts(): Observable<Alert[]> {
        return forkJoin({
            attendance: this.dataService.getAttendance(),
            assignments: this.dataService.getAssignments(),
            fees: this.dataService.getFees()
        }).pipe(
            map(data => {
                const alerts: Alert[] = [];

                // Attendance Alert
                const att = data.attendance.find(a => a.percentage);
                if (att && att.percentage < 75) {
                    alerts.push({
                        type: 'danger',
                        message: `Low Attendance: ${att.percentage}% (Below 75%)`,
                        icon: 'warning'
                    });
                }

                // Assignments Alert
                const pendingAssigns = data.assignments.filter((a: any) => a.status === 'Pending').length;
                if (pendingAssigns > 0) {
                    alerts.push({
                        type: 'warning',
                        message: `You have ${pendingAssigns} pending assignment(s).`,
                        icon: 'assignment_late'
                    });
                }

                // Fees Alert
                const pendingFees = data.fees.some((f: any) => f.status === 'Pending');
                if (pendingFees) {
                    alerts.push({
                        type: 'danger',
                        message: 'You have pending fee dues.',
                        icon: 'attach_money'
                    });
                }

                return alerts;
            })
        );
    }
}
