import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment'; // <-- FIXED PATH

@Component({
  selector: 'app-bed-occupancy',
  templateUrl: './bed-occupancy.component.html'
})
export class BedOccupancyComponent implements OnInit {
  report: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get(`${environment.apiUrl}/reports/bed-occupancy`).subscribe(res => this.report = res);
  }
}
