import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitorDay, VisitorDataService } from '../services/visitor-data.service';

interface TableRow {
  hour: string;
  sunday: number;
  monday: number;
  tuesday: number;
  wednesday: number;
  thursday: number;
  friday: number;
  saturday: number;
  average: number;
}

@Component({
  selector: 'app-visitor-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full">
      <!-- Header -->
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-slate-900 mb-2">Visitor Statistics</h2>
        <p class="text-slate-600">Hourly breakdown by day of week</p>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto rounded-lg border border-slate-300 shadow-sm bg-white">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-300">
              <th
                class="px-3 py-3 text-left font-bold text-slate-900 border-r border-slate-300"
              >
                Hour Start
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Sunday
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Monday
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Tuesday
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Wednesday
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Thursday
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Friday
              </th>
              <th
                class="px-3 py-3 text-center font-bold text-slate-900 border-r border-slate-300 w-16"
              >
                Saturday
              </th>
              <th class="px-3 py-3 text-center font-bold text-slate-900 w-16">
                AVERAGE
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              *ngFor="let row of tableRows; let isLast = last"
              [class.border-b-2]="isLast"
              [class.border-b]="!isLast"
              class="border-slate-300"
            >
              <td
                class="px-3 py-2 font-semibold text-slate-900 border-r border-slate-300"
              >
                {{ row.hour }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.sunday > threshold"
                [class.font-bold]="row.sunday > threshold"
                [class.text-blue-900]="row.sunday > threshold"
              >
                {{ row.sunday }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.monday > threshold"
                [class.font-bold]="row.monday > threshold"
                [class.text-blue-900]="row.monday > threshold"
              >
                {{ row.monday }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.tuesday > threshold"
                [class.font-bold]="row.tuesday > threshold"
                [class.text-blue-900]="row.tuesday > threshold"
              >
                {{ row.tuesday }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.wednesday > threshold"
                [class.font-bold]="row.wednesday > threshold"
                [class.text-blue-900]="row.wednesday > threshold"
              >
                {{ row.wednesday }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.thursday > threshold"
                [class.font-bold]="row.thursday > threshold"
                [class.text-blue-900]="row.thursday > threshold"
              >
                {{ row.thursday }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.friday > threshold"
                [class.font-bold]="row.friday > threshold"
                [class.text-blue-900]="row.friday > threshold"
              >
                {{ row.friday }}
              </td>
              <td
                class="px-3 py-2 text-center border-r border-slate-300"
                [class.bg-blue-200]="row.saturday > threshold"
                [class.font-bold]="row.saturday > threshold"
                [class.text-blue-900]="row.saturday > threshold"
              >
                {{ row.saturday }}
              </td>
              <td
                class="px-3 py-2 text-center font-bold"
                [class.bg-blue-200]="row.average > threshold"
                [class.text-blue-900]="row.average > threshold"
              >
                {{ row.average }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Legend -->
      <div class="mt-4 flex gap-6 text-sm">
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 bg-blue-200 border border-blue-400"></div>
          <span class="text-slate-600">Above 15% threshold</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-slate-600 font-bold">Total Weekly Visitors: {{ totalVisitors }}</span>
        </div>
      </div>
    </div>
  `,
})
export class VisitorStatsComponent implements OnInit {
  @Input() data: VisitorDay[] = [];

  tableRows: TableRow[] = [];
  threshold = 0;
  totalVisitors = 0;

  constructor(private visitorDataService: VisitorDataService) {}

  ngOnInit() {
    if (this.data.length === 0) {
      this.visitorDataService.getVisitorData().subscribe((data) => {
        this.data = data;
        this.buildTable();
      });
    } else {
      this.buildTable();
    }
  }

  buildTable() {
    // Calculate threshold (15% of average visitor count)
    const allValues = this.data.flatMap((day) =>
      day.hours.map((h) => h.visitorCounts)
    );
    const total = allValues.reduce((sum, val) => sum + val, 0);
    this.threshold = (total * 0.15) / allValues.length;

    // Get total weekly visitors
    this.totalVisitors = this.data.reduce(
      (sum, day) => sum + day.visistorCounts,
      0
    );

    // Build table rows
    const hourCount = this.data[0]?.hours.length || 0;
    this.tableRows = [];

    // Find the hour start format from data
    const sampleHours = this.data[0]?.hours || [];

    for (let i = 0; i < hourCount; i++) {
      const hourStr = sampleHours[i]?.hour || '';
      const [hourPart] = hourStr.split(':');
      const hour = parseInt(hourPart);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      const hourLabel = `${displayHour}:00 ${ampm}`;

      const row: TableRow = {
        hour: hourLabel,
        sunday: this.data[0]?.hours[i]?.visitorCounts || 0,
        monday: this.data[1]?.hours[i]?.visitorCounts || 0,
        tuesday: this.data[2]?.hours[i]?.visitorCounts || 0,
        wednesday: this.data[3]?.hours[i]?.visitorCounts || 0,
        thursday: this.data[4]?.hours[i]?.visitorCounts || 0,
        friday: this.data[5]?.hours[i]?.visitorCounts || 0,
        saturday: this.data[6]?.hours[i]?.visitorCounts || 0,
        average: 0,
      };

      const dayValues = [
        row.sunday,
        row.monday,
        row.tuesday,
        row.wednesday,
        row.thursday,
        row.friday,
        row.saturday,
      ];
      row.average = Math.round(
        dayValues.reduce((sum, val) => sum + val, 0) / 7
      );

      this.tableRows.push(row);
    }

    // Add average row
    const averageRow: TableRow = {
      hour: 'AVERAGE',
      sunday: Math.round(this.data[0]?.visistorCounts / hourCount || 0),
      monday: Math.round(this.data[1]?.visistorCounts / hourCount || 0),
      tuesday: Math.round(this.data[2]?.visistorCounts / hourCount || 0),
      wednesday: Math.round(this.data[3]?.visistorCounts / hourCount || 0),
      thursday: Math.round(this.data[4]?.visistorCounts / hourCount || 0),
      friday: Math.round(this.data[5]?.visistorCounts / hourCount || 0),
      saturday: Math.round(this.data[6]?.visistorCounts / hourCount || 0),
      average: 0,
    };

    const avgDayValues = [
      averageRow.sunday,
      averageRow.monday,
      averageRow.tuesday,
      averageRow.wednesday,
      averageRow.thursday,
      averageRow.friday,
      averageRow.saturday,
    ];
    averageRow.average = Math.round(
      avgDayValues.reduce((sum, val) => sum + val, 0) / 7
    );

    this.tableRows.push(averageRow);
  }
}
