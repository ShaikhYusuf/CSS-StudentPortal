import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/data.service';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class List implements OnInit {
  attendance: any[] = [];
  overallPercentage: number = 0;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getAttendance().subscribe(data => {
      this.attendance = data.filter(d => d.date); // Filter out summary object if present in same array
      const summary = data.find(d => d.percentage);
      if (summary) this.overallPercentage = summary.percentage;
    });
  }
}
