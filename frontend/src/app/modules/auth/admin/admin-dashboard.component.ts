import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, registerables, ChartConfiguration } from 'chart.js';

// ✅ Register Chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  template: `
    <div class="dashboard-container">
      <h2>Reports - Bed Occupancy</h2>

      <div class="chart-wrapper">
        <canvas
          baseChart
          [data]="chartData"
          [type]="chartType"
          [options]="chartOptions">
        </canvas>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
    }

    .chart-wrapper {
      max-width: 600px;
    }
  `]
})
export class AdminDashboardComponent {

  // ✅ Strong typing
  chartType: 'bar' = 'bar';

  chartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Ward A', 'Ward B', 'Ward C'],
    datasets: [
      {
        data: [10, 5, 8],
        label: 'Occupied Beds'
      }
    ]
  };

  chartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

}