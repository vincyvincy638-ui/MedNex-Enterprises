import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppointmentService } from '../../../core/services/appointment.service';

@Component({
  selector: 'app-appointment-modal',
  standalone: true,   // ⭐ IMPORTANT
  imports: [CommonModule, ReactiveFormsModule],  // ⭐ THIS FIXES *ngFor & *ngIf
  templateUrl: './appointment-modal.component.html',
  styleUrls: ['./appointment-modal.component.css']
})
export class AppointmentModalComponent implements OnInit {
  @Input() appointmentData: any = null;
  @Input() patients: any[] = [];
  @Output() onSave: EventEmitter<any> = new EventEmitter();

  appointmentForm!: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.appointmentForm = this.fb.group({
      patientId: [this.appointmentData?.patientId || '', Validators.required],
      date: [this.appointmentData?.date || '', Validators.required],
      time: [this.appointmentData?.time || '', Validators.required],
      reason: [this.appointmentData?.reason || '', Validators.required],
      duration: [this.appointmentData?.duration || 30, [Validators.required, Validators.min(5)]]
    });
  }

  save(): void {
    if (this.appointmentForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }

    const payload = this.appointmentForm.value;

    if (this.appointmentData?.id) {
      this.appointmentService.updateAppointment(this.appointmentData.id, payload)
        .subscribe({
          next: (res: any) => this.onSave.emit(res),
          error: (err: any) => this.errorMessage = err.error?.message || 'Error updating appointment.'
        });
    } else {
      this.appointmentService.addAppointment(payload)
        .subscribe({
          next: (res: any) => this.onSave.emit(res),
          error: (err: any) => this.errorMessage = err.error?.message || 'Error creating appointment.'
        });
    }
  }

  close(): void {
    this.onSave.emit(null);
  }
}
