import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './modules/auth/login/login.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { PatientListComponent } from './modules/patients/patient-list/patient-list.component';
import { CalendarViewComponent } from './modules/appointments/calendar-view/calendar-view.component';
import { BedOccupancyComponent } from './modules/reports/bed-occupancy/bed-occupancy.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'patients', component: PatientListComponent },
      { path: 'appointments', component: CalendarViewComponent },
      { path: 'reports', component: BedOccupancyComponent }
    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]   // <-- இந்த வரியை விட்டால் export error வரும்
})
export class AppRoutingModule {}  // <-- export class, self-import avoid
