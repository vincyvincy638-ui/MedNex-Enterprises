import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { AppointmentService, Appointment } from '../../core/services/appointment.service';

@Component({
  selector: 'app-appointment-calendar',
  standalone: true,
  imports: [CommonModule, FullCalendarModule],
  templateUrl: './appointment-calendar.component.html',
  styleUrls: ['./appointment-calendar.component.css']
})
export class AppointmentCalendarComponent implements OnInit {
  calendarOptions: any = {};
  appointments: Appointment[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    this.appointmentService.getAppointments().subscribe((events: Appointment[]) => {
      this.appointments = events;

      this.calendarOptions = {
        plugins: [dayGridPlugin, interactionPlugin],
        initialView: 'dayGridMonth',
        editable: true,
        selectable: true,
        events: this.mapToCalendarEvents(events),

        eventDrop: (info: any) => {
          const id = Number(info.event.id);

          const updatedData: Partial<Appointment> = {
            date: info.event.start?.toISOString() || ''
          };

          this.appointmentService.updateAppointment(id, updatedData).subscribe(() => {
            alert('Appointment date updated ✅');
            this.loadAppointments();
          });
        }
      };
    });
  }

  mapToCalendarEvents(data: Appointment[]) {
    return data.map(a => ({
      id: a.id,
      title: a.patient + ' - ' + a.reason,
      start: a.date
    }));
  }
}
