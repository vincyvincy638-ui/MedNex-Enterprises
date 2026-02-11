import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PatientService } from './patient.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <h2>New Patient</h2>
  <form [formGroup]="form" (ngSubmit)="save()">
    <input formControlName="name" placeholder="Name" />
    <input formControlName="phone" placeholder="Phone" />
    <button type="submit">Save</button>
  </form>
  `
})
export class PatientFormComponent {

  form = this.fb.group({
    name: ['', Validators.required],
    phone: ['', Validators.required]
  });

  constructor(private fb: FormBuilder,
              private service: PatientService,
              private router: Router) {}

  save() {
    this.service.save(this.form.value).subscribe(() => {
      this.router.navigate(['/patients']);
    });
  }
}