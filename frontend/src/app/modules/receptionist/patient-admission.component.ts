import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { PatientService } from '../../core/services/patient.service';
import { AuditService } from '../../core/services/audit.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-patient-admission',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './patient-admission.component.html',
  styleUrls: ['./patient-admission.component.css']
})
export class PatientAdmissionComponent implements OnInit {
  form!: FormGroup; // declare without initializing

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private audit: AuditService
  ) {}

  ngOnInit() {
    // initialize the form after fb is available
    this.form = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(0)]],
      gender: ['', Validators.required],
      phone: [''],
      address: ['']
    });
  }

  savePatient() {
    if (this.form.invalid) return;

    this.patientService.addPatient(this.form.value).subscribe(res => {
      this.audit.log('CREATE_PATIENT', `Created new patient ${this.form.value.name}`);
      alert('Patient Added Successfully');
      this.form.reset();
    });
  }
}
