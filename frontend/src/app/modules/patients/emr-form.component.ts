// src/app/modules/patients/emr-form.component.ts
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { PatientService } from '../../core/services/patient.service';
import { AuditService } from '../../core/services/audit.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-emr-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './emr-form.component.html',
  styleUrls: ['./emr-form.component.css']
})
export class EmrFormComponent implements OnInit {

  @Input() patientId!: number; // will be passed from route param
  form!: FormGroup; // initialize in ngOnInit to fix fb error

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private audit: AuditService
  ) {}

  ngOnInit() {
    // Initialize reactive form
    this.form = this.fb.group({
      history: [''],
      vitals: this.fb.group({
        bp: ['', Validators.required],
        pulse: ['', Validators.required],
        temp: ['', Validators.required]
      }),
      allergies: [''],
      medications: [''],
      diagnosis: [''],
      notes: ['']
    });

    // If patientId exists, fetch patient EMR
    if(this.patientId) {
      this.patientService.getPatientById(this.patientId)
        .subscribe({
          next: (patient: any) => {
            if (patient && patient.emr) {
              this.form.patchValue(patient.emr);
            }
          },
          error: err => console.error('Error fetching patient:', err)
        });
    }
  }

  saveEMR() {
    if (this.form.invalid) {
      alert('Please fill all required fields in vitals!');
      return;
    }

    this.patientService.updatePatientEMR(this.patientId, this.form.value)
      .subscribe({
        next: res => {
          this.audit.log('UPDATE_EMR', `Updated EMR for patient ID: ${this.patientId}`);
          alert('EMR saved successfully!');
        },
        error: err => {
          console.error('Error saving EMR:', err);
          alert('Failed to save EMR. Please try again.');
        }
      });
  }
}
