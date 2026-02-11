import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PatientService } from './patient.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
  <h2>Patients</h2>
  <a routerLink="/patients/new">Add Patient</a>
  <ul>
    <li *ngFor="let p of patients">{{p.name}}</li>
  </ul>
  `
})
export class PatientListComponent implements OnInit {

  patients: any[] = [];

  constructor(private service: PatientService) {}

  ngOnInit() {
    this.service.getAll().subscribe(res => this.patients = res);
  }
}