import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  VisitorDataService,
  VisitorDay,
} from '../services/visitor-data.service';
import { VisitorStatsComponent } from '../components/visitor-stats.component';
import { ChartSwitcherComponent } from '../components/chart-switcher.component';
import { Navigation } from './navigation/navigation';

@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    VisitorStatsComponent,
    ChartSwitcherComponent,
    Navigation
  ],
  template: `
   <app-navigation></app-navigation>
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4 md:px-8">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-slate-900 mb-2">Analytics</h1>
          <p class="text-slate-600">
            Comprehensive visitor statistics and visualization
          </p>
        </div>

        <!-- View Selector Tabs -->
        <div class="flex gap-4 mb-8 border-b border-slate-200">
          <button
            (click)="setView('table')"
            [class.border-blue-600]="currentView === 'table'"
            [class.text-blue-600]="currentView === 'table'"
            [class.border-slate-300]="currentView !== 'table'"
            [class.text-slate-600]="currentView !== 'table'"
            class="px-4 py-3 border-b-2 font-medium transition"
          >
            Table View
          </button>
          <button
            (click)="setView('chart')"
            [class.border-blue-600]="currentView === 'chart'"
            [class.text-blue-600]="currentView === 'chart'"
            [class.border-slate-300]="currentView !== 'chart'"
            [class.text-slate-600]="currentView !== 'chart'"
            class="px-4 py-3 border-b-2 font-medium transition"
          >
            Charts
          </button>
        </div>

        <!-- Content -->
        <div class="bg-white rounded-xl shadow-lg p-8">
          <!-- Table View -->
          <div *ngIf="currentView === 'table'">
            <app-visitor-stats [data]="visitorData"></app-visitor-stats>
          </div>

          <!-- Chart View -->
          <div *ngIf="currentView === 'chart'">
            <app-chart-switcher [data]="visitorData"></app-chart-switcher>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AnalyticsPageComponent implements OnInit {
  visitorData: VisitorDay[] = [];
  currentView: 'table' | 'chart' = 'table';

  constructor(private visitorDataService: VisitorDataService) {}

  ngOnInit() {
    this.visitorDataService.getVisitorData().subscribe((data) => {
      this.visitorData = data;
    });
  }

  setView(view: 'table' | 'chart') {
    this.currentView = view;
  }
}