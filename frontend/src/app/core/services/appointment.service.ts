import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Appointment {
  id?: number;
  patient: string;
  date: string;
  reason: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {

  private api = '/api/appointments';

  constructor(private http: HttpClient) {}

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.api);
  }

  addAppointment(data: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.api, data);
  }

  updateAppointment(id: number, data: Partial<Appointment>): Observable<any> {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteAppointment(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
