import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from './data.service';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private router: Router, private dataService: DataService) { }

  login(username: string, password: string) {
    this.dataService.getUsers().subscribe(users => {
      const user = users.find(u => u.username === username && u.password === password);

      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
        this.router.navigate(['/dashboard']);
      } else {
        alert('Invalid username or password');
      }
    }, error => {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    });
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/auth']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  getCurrentUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

}
