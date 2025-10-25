import { Component, OnInit, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VisitorDay, VisitorDataService } from '../services/visitor-data.service';

declare const Highcharts: any;

@Component({
  selector: 'app-chart-switcher',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="w-full space-y-6">
      <!-- Chart Type Selector -->
      <div class="flex justify-between items-center">
        <h2 class="text-2xl font-bold text-slate-900">Analytics Charts</h2>
        <div class="flex gap-2">
          <select
            [(ngModel)]="selectedChartType"
            (change)="renderChart()"
            class="px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 text-sm font-medium cursor-pointer hover:border-slate-400 transition"
          >
            <option value="line">Line Chart</option>
            <option value="column">Column Chart</option>
            <option value="pie">Pie Chart</option>
          </select>
        </div>
      </div>

      <!-- Chart Container -->
      <div
        #chartContainer
        class="bg-white rounded-lg border border-slate-200 p-6 shadow-sm min-h-96"
      ></div>

      <!-- Day Selector for Line and Column Charts -->
      <div *ngIf="selectedChartType !== 'pie'" class="flex flex-wrap gap-2">
        <label class="text-sm font-medium text-slate-700 w-full"
          >Select Day(s):</label
        >
        <button
          (click)="toggleAllDays()"
          class="px-3 py-1 text-sm bg-slate-200 hover:bg-slate-300 rounded text-slate-900 transition"
        >
          {{ allDaysSelected ? 'Deselect All' : 'Select All' }}
        </button>
        <button
          *ngFor="let day of data"
          (click)="toggleDay(day.dayOfWeek)"
          [class.bg-blue-600]="selectedDays.includes(day.dayOfWeek)"
          [class.text-white]="selectedDays.includes(day.dayOfWeek)"
          [class.bg-slate-200]="!selectedDays.includes(day.dayOfWeek)"
          [class.text-slate-900]="!selectedDays.includes(day.dayOfWeek)"
          class="px-3 py-1 text-sm rounded transition cursor-pointer"
        >
          {{ day.dayOfWeek }}
        </button>
      </div>
    </div>
  `,
})
export class ChartSwitcherComponent implements OnInit, AfterViewInit {
  @Input() data: VisitorDay[] = [];
  @ViewChild('chartContainer') chartContainer!: ElementRef;

  selectedChartType: string = 'line';
  selectedDays: string[] = [];
  allDaysSelected = true;
  private chart: any;

  constructor(private visitorDataService: VisitorDataService) {}

  ngOnInit() {
    if (this.data.length === 0) {
      this.visitorDataService.getVisitorData().subscribe((data) => {
        this.data = data;
        this.initializeSelectedDays();
        this.loadHighcharts();
      });
    } else {
      this.initializeSelectedDays();
      this.loadHighcharts();
    }
  }

  ngAfterViewInit() {
    // Ensure chart container is available before rendering
    setTimeout(() => {
      if (this.data.length > 0) {
        this.renderChart();
      }
    }, 100);
  }

  initializeSelectedDays() {
    this.selectedDays = this.data.map((d) => d.dayOfWeek);
  }

  toggleDay(day: string) {
    if (this.selectedDays.includes(day)) {
      this.selectedDays = this.selectedDays.filter((d) => d !== day);
    } else {
      this.selectedDays.push(day);
    }
    this.allDaysSelected = this.selectedDays.length === this.data.length;
    this.renderChart();
  }

  toggleAllDays() {
    if (this.allDaysSelected) {
      this.selectedDays = [];
      this.allDaysSelected = false;
    } else {
      this.selectedDays = this.data.map((d) => d.dayOfWeek);
      this.allDaysSelected = true;
    }
    this.renderChart();
  }

  renderChart() {
    if (!this.chartContainer?.nativeElement || this.selectedDays.length === 0) {
      console.log('Chart container not ready or no days selected');
      return;
    }

    const filteredData = this.data.filter((d) =>
      this.selectedDays.includes(d.dayOfWeek)
    );

    // Destroy existing chart
    if (this.chart) {
      this.chart.destroy();
    }

    switch (this.selectedChartType) {
      case 'line':
        this.renderLineChart(filteredData);
        break;
      case 'column':
        this.renderColumnChart(filteredData);
        break;
      case 'pie':
        this.renderPieChart(filteredData);
        break;
    }
  }

  private getHourLabels(): string[] {
    if (this.data.length === 0) return [];
    return this.data[0].hours.map((h) => this.formatHour(h.hour));
  }

  private formatHour(hourStr: string): string {
    const [hourPart] = hourStr.split(':');
    const hour = parseInt(hourPart);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:00 ${ampm}`;
  }

  private renderLineChart(filteredData: VisitorDay[]) {
    const hours = this.getHourLabels();

    const series = filteredData.map((day) => ({
      name: day.dayOfWeek,
      data: day.hours.map((h) => h.visitorCounts),
    }));

    const options: any = {
      chart: {
        type: 'line',
        backgroundColor: '#ffffff',
      },
      title: { text: 'Hourly Visitor Traffic' },
      xAxis: {
        categories: hours,
        crosshair: true,
      },
      yAxis: {
        title: { text: 'Number of Visitors' },
        min: 0
      },
      tooltip: {
        shared: true,
        valueSuffix: ' visitors',
      },
      series: series,
      credits: { enabled: false },
    };

    this.chart = Highcharts.chart(this.chartContainer.nativeElement, options);
  }

  private renderColumnChart(filteredData: VisitorDay[]) {
    const hours = this.getHourLabels();

    const series = filteredData.map((day) => ({
      name: day.dayOfWeek,
      data: day.hours.map((h) => h.visitorCounts),
    }));

    const options: any = {
      chart: {
        type: 'column',
        backgroundColor: '#ffffff',
      },
      title: { text: 'Daily Hourly Visitor Distribution' },
      xAxis: {
        categories: hours,
      },
      yAxis: {
        title: { text: 'Number of Visitors' },
        min: 0
      },
      tooltip: {
        valueSuffix: ' visitors',
      },
      plotOptions: {
        column: {
          stacking: 'normal'
        }
      },
      series: series,
      credits: { enabled: false },
    };

    this.chart = Highcharts.chart(this.chartContainer.nativeElement, options);
  }

  private renderPieChart(filteredData: VisitorDay[]) {
    // Fixed typo: visistorCounts -> visitorCounts
    const data = filteredData.map((day) => ({
      name: day.dayOfWeek,
      y: day.hours.reduce((sum, hour) => sum + hour.visitorCounts, 0) // Sum all hours for the day
    }));

    const options: any = {
      chart: {
        type: 'pie',
        backgroundColor: '#ffffff',
      },
      title: { text: 'Weekly Visitor Distribution by Day' },
      tooltip: {
        pointFormat: '<b>{point.name}:</b> {point.y} visitors ({point.percentage:.1f}%)',
      },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true,
            format: '<b>{point.name}</b>: {point.percentage:.1f}%',
          },
        },
      },
      series: [
        {
          name: 'Visitors',
          data: data,
        },
      ],
      credits: { enabled: false },
    };

    this.chart = Highcharts.chart(this.chartContainer.nativeElement, options);
  }

  private loadHighcharts() {
    if (typeof Highcharts === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://code.highcharts.com/highcharts.js';
      script.onload = () => {
        setTimeout(() => this.renderChart(), 100);
      };
      document.head.appendChild(script);
    } else {
      setTimeout(() => this.renderChart(), 100);
    }
  }
}