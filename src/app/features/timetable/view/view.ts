import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/data.service';

import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [CommonModule, MatTabsModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './view.html',
  styleUrl: './view.scss',
})
export class View implements OnInit {
  timetable: any[] = [];
  currentDayIndex: number = 0;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    this.dataService.getTimetable().subscribe(data => {
      this.timetable = data;
      // Find index of current day to set active tab
      const index = this.timetable.findIndex(d => d.day.toLowerCase() === dayName.toLowerCase());
      this.currentDayIndex = index >= 0 ? index : 0;
    });
  }


  getLines(text: string): string[] {
    if (!text) return [];
    return text.split('\n');
  }
}
