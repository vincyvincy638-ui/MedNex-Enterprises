import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = "http://localhost:8080/api/auth";

  constructor(private http: HttpClient) {}

  login(data: any, tenant: string) {

    const headers = new HttpHeaders({
      'X-Tenant-ID': tenant
    });

    return this.http.post(`${this.baseUrl}/login`, data, { headers });
  }
}