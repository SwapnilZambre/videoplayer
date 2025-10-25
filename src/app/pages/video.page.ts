import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VideoPlayerComponent } from '../components/video-player.component';
import { Navigation } from './navigation/navigation';

@Component({
  selector: 'app-video-page',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent,Navigation],
  template: `
    <app-navigation></app-navigation>
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4 md:px-8">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-slate-900 mb-2">Video Player</h1>
          <p class="text-slate-600">Watch and interact with our sample video content</p>
        </div>

        <!-- Video Player Section -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
          <app-video-player></app-video-player>
        </div>

        <!-- Features Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
            <div class="text-2xl mb-2">▶️</div>
            <h3 class="font-semibold text-slate-900 mb-1">Play/Pause</h3>
            <p class="text-sm text-slate-600">Control video playback with a single click</p>
          </div>
          <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
            <div class="text-2xl mb-2">⏩</div>
            <h3 class="font-semibold text-slate-900 mb-1">Skip</h3>
            <p class="text-sm text-slate-600">Jump forward or backward by 10 seconds</p>
          </div>
          <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
            <div class="text-2xl mb-2">⚙️</div>
            <h3 class="font-semibold text-slate-900 mb-1">Speed Control</h3>
            <p class="text-sm text-slate-600">Adjust playback speed from 0.5x to 2x</p>
          </div>
          <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
            <div class="text-2xl mb-2">📹</div>
            <h3 class="font-semibold text-slate-900 mb-1">Frame Selector</h3>
            <p class="text-sm text-slate-600">Jump to specific timestamps in the video</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class VideoPageComponent {}
