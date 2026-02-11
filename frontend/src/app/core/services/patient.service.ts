import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PatientService {

  private api = 'http://localhost:8080/api/patients';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.api);
  }

  save(data: any) {
    return this.http.post(this.api, data);
  }
}