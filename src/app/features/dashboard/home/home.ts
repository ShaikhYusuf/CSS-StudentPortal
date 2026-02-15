import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Charts
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';

import { DashboardService } from '../services/dashboard.service';
import { DashboardSummary, Alert, ChartData } from '../models/dashboard.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatProgressSpinnerModule,
    BaseChartDirective
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  summary: DashboardSummary = {
    welcomeMessage: '',
    attendancePercentage: 0,
    cgpa: 0,
    pendingAssignmentsCount: 0,
    pendingFeesCount: 0
  };
  alerts: Alert[] = [];
  chartsData: { attendance?: any; marks?: any } = {};
  isLoading = true;

  // Chart Config
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false
  };
  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false
  };

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;

    this.dashboardService.getDashboardSummary().subscribe({
      next: (data) => {
        this.summary = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load dashboard data', err);
        this.isLoading = false;
        // Optionally set an error state property to show in UI
      }
    });

    this.dashboardService.getAlerts().subscribe(data => {
      this.alerts = data;
    });

    this.dashboardService.getAttendanceChartData().subscribe(data => {
      this.chartsData.attendance = data;
    });

    this.dashboardService.getMarksChartData().subscribe(data => {
      this.chartsData.marks = data;
    });
  }
}
