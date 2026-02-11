import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditService } from '../../../core/services/audit.service';

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>System Audit Logs</h2>
    <table border="1">
      <tr>
        <th>Action</th>
        <th>Message</th>
        <th>Time</th>
      </tr>
      <tr *ngFor="let log of logs">
        <td>{{log.action}}</td>
        <td>{{log.message}}</td>
        <td>{{log.timestamp}}</td>
      </tr>
    </table>
  `
})
export class AuditLogsComponent implements OnInit {

  logs: any[] = [];

  constructor(private audit: AuditService) {}

  ngOnInit() {
    this.audit.getLogs().subscribe(data => {
      this.logs = data;   // ✅ now logs is actual array
    });
  }
}
