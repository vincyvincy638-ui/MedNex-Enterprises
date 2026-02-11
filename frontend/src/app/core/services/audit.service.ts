import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuditService {

  private baseUrl = '/api/audit';

  constructor(private http: HttpClient) {}

  // ✅ Save audit log to backend
  log(action: string, message: string): Observable<any> {
    return this.http.post(this.baseUrl, {
      action,
      message,
      timestamp: new Date()
    });
  }

  // ✅ Get all audit logs from backend
  getLogs(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
}
