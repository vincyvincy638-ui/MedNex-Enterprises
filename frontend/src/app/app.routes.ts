import { Routes } from '@angular/router';
import { LoginComponent } from './modules/auth/login/login.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { PatientListComponent } from './modules/patients/patient-list/patient-list.component';
import { PatientFormComponent } from './modules/patients/patient-form/patient-form.component';
import { CalendarComponent } from './modules/appointments/appointment-calendar.component';
import { ReportComponent } from './modules/reports/report.component';
import { AuthGuard } from './core/guards/auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'patients', component: PatientListComponent },
      { path: 'patients/new', component: PatientFormComponent },
      { path: 'appointments', component: CalendarComponent },
      { path: 'reports', component: ReportComponent }
    ]
  }
];