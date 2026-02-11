import { Component, OnInit } from '@angular/core';
import { UserService } from '../core/services/user.service';
import { User } from '../models/user.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Create User</h2>

    <input [(ngModel)]="user.name" placeholder="Name">
    <input [(ngModel)]="user.email" placeholder="Email">
    <input [(ngModel)]="user.password" placeholder="Password">
    <button (click)="save()">Save</button>

    <h2>User List</h2>
    <ul>
      <li *ngFor="let u of users">
        {{u.name}} - {{u.email}}
      </li>
    </ul>
  `
})
export class UserComponent implements OnInit {

  user: User = { name: '', email: '', password: '' };
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  save() {
    this.userService.createUser(this.user).subscribe(() => {
      this.loadUsers();
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe((data: User[]) => {
      this.users = data;
    });
  }
}