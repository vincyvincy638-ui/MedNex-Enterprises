import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { PatientService } from '../../core/services/patient.service';
import { CommonModule } from '@angular/common';

export interface Patient {
  id?: number;
  name: string;
  age: number;
  gender: string;
  history?: string;
}

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <h2>Patient Management</h2>

    <form [formGroup]="patientForm" (ngSubmit)="addPatient()">
      <input formControlName="name" placeholder="Name"/>
      <input formControlName="age" placeholder="Age" type="number"/>
      <select formControlName="gender">
        <option value="">Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <textarea formControlName="history" placeholder="Medical History"></textarea>
      <button type="submit">Add Patient</button>
    </form>

    <h3>Patients List</h3>
    <ul>
      <li *ngFor="let p of patients">
        {{p.id}} - {{p.name}} ({{p.age}}) - {{p.gender}}
      </li>
    </ul>
  `
})
export class PatientDashboardComponent implements OnInit {

  // ✅ FIX 1 — give proper type (solves "never" errors)
  patients: Patient[] = [];

  // ✅ FIX 2 — declare only (don’t initialize here)
  patientForm!: FormGroup;

  constructor(private fb: FormBuilder, private service: PatientService) {}

  ngOnInit(): void {
    // ✅ FIX 3 — initialize form AFTER constructor
    this.patientForm = this.fb.group({
      name: ['', Validators.required],
      age: [null, Validators.required],
      gender: ['', Validators.required],
      history: ['']
    });

    this.loadPatients();
  }

  // ✅ FIX 4 — strongly type API response
  loadPatients() {
    this.service.getPatients().subscribe((p: Patient[]) => {
      this.patients = p;
    });
  }

  addPatient() {
    if (this.patientForm.invalid) return;

    const payload: Patient = {
      name: this.patientForm.value.name ?? '',
      age: Number(this.patientForm.value.age),
      gender: this.patientForm.value.gender ?? '',
      history: this.patientForm.value.history ?? ''
    };

    this.service.addPatient(payload).subscribe(() => {
      this.patientForm.reset();
      this.loadPatients(); // refresh list
    });
  }
}
