import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';
  tenant = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    const payload = {
      email: this.email,
      password: this.password
    };

    this.authService.login(payload, this.tenant).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('tenant', this.tenant);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        alert("Login Failed");
      }
    });
  }
}