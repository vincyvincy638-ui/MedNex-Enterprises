import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AppointmentService, Appointment } from '../../../core/services/appointment.service';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './doctor-dashboard.component.html',
  styleUrls: ['./doctor-dashboard.component.css']
})
export class DoctorDashboardComponent implements OnInit {

  appointments: Appointment[] = [];
  apptForm!: FormGroup;
  message = '';

  constructor(
    private fb: FormBuilder,
    private service: AppointmentService
  ) {}

  ngOnInit(): void {
    this.apptForm = this.fb.group({
      patient: ['', Validators.required],
      date: ['', Validators.required],
      reason: ['']
    });

    this.loadAppointments();
  }

  loadAppointments() {
    this.service.getAppointments()
      .subscribe((data: Appointment[]) => this.appointments = data);
  }

  addAppt() {
    if (this.apptForm.invalid) return;

    const payload: Appointment = this.apptForm.value;

    this.service.addAppointment(payload).subscribe(() => {
      this.message = 'Appointment Added ✅';
      this.apptForm.reset();
      this.loadAppointments();
      setTimeout(() => this.message = '', 2000);
    });
  }

  cancelAppt(id: number) {
    if (!confirm('Cancel this appointment?')) return;

    this.service.deleteAppointment(id).subscribe(() => {
      this.message = 'Appointment Cancelled ❌';
      this.loadAppointments();
      setTimeout(() => this.message = '', 2000);
    });
  }
}
