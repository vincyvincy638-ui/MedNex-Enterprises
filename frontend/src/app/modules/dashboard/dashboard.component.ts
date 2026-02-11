import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  menus = [
    { label: 'Doctor Dashboard', route: 'doctor', roles: ['DOCTOR'] },
    { label: 'Nurse Dashboard', route: 'nurse', roles: ['NURSE'] },
    { label: 'Admin Dashboard', route: 'admin', roles: ['ADMIN'] },
    { label: 'Receptionist Dashboard', route: 'receptionist', roles: ['RECEPTIONIST'] },
    { label: 'Patient Dashboard', route: 'patient', roles: ['PATIENT'] }
  ];

  constructor(private auth: AuthService, private router: Router) {}

  get filteredMenus() {
    const role = this.auth.getRoleSync();
    if (!role) return [];

    console.log("ROLE:", role); // debug

    return this.menus.filter(m => m.roles.includes(role));
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}