import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
  <h2>Reports Dashboard</h2>
  <button (click)="export()">Export PDF</button>
  `
})
export class ReportComponent {

  export() {
    window.open('http://localhost:8080/api/reports/export', '_blank');
  }
}