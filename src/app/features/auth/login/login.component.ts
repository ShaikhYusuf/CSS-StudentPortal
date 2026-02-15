import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(private auth: AuthService) {}

  login(){
    this.auth.login(this.username,this.password);
  }
}
