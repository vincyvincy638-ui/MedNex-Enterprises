import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h2>Login</h2>
  <form (ngSubmit)="login()">
    <input [(ngModel)]="email" name="email" placeholder="Email" required />
    <input [(ngModel)]="password" name="password" type="password" placeholder="Password" required />
    <select [(ngModel)]="tenant" name="tenant">
      <option value="hospitalA">Hospital A</option>
      <option value="hospitalB">Hospital B</option>
    </select>
    <button type="submit">Login</button>
  </form>
  `
})
export class LoginComponent {

  email = '';
  password = '';
  tenant = 'hospitalA';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login({
      email: this.email,
      password: this.password
    }).subscribe(res => {
      this.auth.saveToken(res.token);
      localStorage.setItem('tenant', this.tenant);
      this.router.navigate(['/']);
    });
  }
}