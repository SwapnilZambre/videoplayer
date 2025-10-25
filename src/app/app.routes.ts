import { Routes } from '@angular/router';
import { VideoPageComponent } from './pages/video.page';
import { AnalyticsPageComponent } from './pages/analytics.page';

export const routes: Routes = [
  { path: '', component: VideoPageComponent },
  { path: 'video', component: VideoPageComponent },
  { path: 'analytics', component: AnalyticsPageComponent },
  { path: '**', redirectTo: '' },
];
