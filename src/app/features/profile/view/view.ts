import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/data.service';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view.html',
  styleUrl: './view.scss',
})
export class View implements OnInit {
  student: any = null;

  constructor(private dataService: DataService, private authService: AuthService) { }

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.dataService.getStudentProfile().subscribe(data => {
        // Find student profile matching the logged-in user's ID
        this.student = data.find(s => s.id === user.id);
      });
    }
  }
}
