import {
  Component,
  ViewChild,
  ElementRef,
  OnInit,
  OnDestroy,
  inject,
  NgZone,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="w-full bg-black rounded-lg overflow-hidden shadow-lg">
      <!-- YouTube Player Container -->
      <div #youtubePlayerContainer id="youtube-player" class="w-full"></div>

      <!-- Player Controls -->
      <div class="bg-slate-900 p-4 space-y-3">
        <!-- Timeline -->
        <div class="space-y-1">
          <input
            type="range"
            #timelineInput
            min="0"
            [max]="duration"
            [value]="currentTime"
            (input)="onSeek($event)"
            class="w-full cursor-pointer accent-blue-500 h-1"
          />
          <div class="flex justify-between text-xs text-slate-400">
            <span>{{ formatTime(currentTime) }}</span>
            <span>{{ formatTime(duration) }}</span>
          </div>
        </div>

        <!-- Main Controls -->
        <div class="flex items-center justify-between gap-4">
          <!-- Play/Pause and Skip Buttons -->
          <div class="flex items-center gap-2">
            <!-- Skip Backward Button -->
            <button
              (click)="skipBackward()"
              class="p-2 hover:bg-slate-800 rounded transition"
              title="Skip 10 seconds backward"
            >
              <svg
                class="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M11 17V7l-5 5 5 5zm6 0V7l-5 5 5 5z"/>
              </svg>
            </button>

            <!-- Play/Pause Button -->
            <button
              (click)="togglePlay()"
              class="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition text-white"
              [title]="isPlaying ? 'Pause' : 'Play'"
            >
              <svg
                *ngIf="!isPlaying"
                class="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <svg
                *ngIf="isPlaying"
                class="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            </button>

            <!-- Skip Forward Button -->
            <button
              (click)="skipForward()"
              class="p-2 hover:bg-slate-800 rounded transition"
              title="Skip 10 seconds forward"
            >
              <svg
                class="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7 7v10l5-5-5-5zm6 0v10l5-5-5-5z"/>
              </svg>
            </button>
          </div>

          <!-- Speed Control -->
          <div class="flex items-center gap-2">
            <label for="speed" class="text-sm text-slate-300">Speed:</label>
            <select
              id="speed"
              [(ngModel)]="playbackSpeed"
              (change)="onSpeedChange()"
              class="px-2 py-1 bg-slate-800 text-white text-sm rounded border border-slate-700 cursor-pointer"
            >
              <option value="0.25">0.25x</option>
              <option value="0.5">0.5x</option>
              <option value="1">1x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2x</option>
            </select>
          </div>
        </div>

        <!-- Expandable Frame Indicator -->
        <div class="border-t border-slate-700 pt-3">
          <button
            (click)="toggleFrames()"
            class="text-sm text-blue-400 hover:text-blue-300 mb-2 flex items-center gap-1"
          >
            <svg
              *ngIf="!showFrames"
              class="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 6l6 6 6-6" />
            </svg>
            <svg
              *ngIf="showFrames"
              class="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
            {{ showFrames ? 'Hide' : 'Show' }} Frames / Timestamps
          </button>

          <div *ngIf="showFrames" class="flex gap-2 overflow-x-auto pb-2">
            <button
              *ngFor="let frame of frameTimestamps"
              (click)="jumpToFrame(frame.time)"
              class="flex-shrink-0 px-3 py-2 bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-xs rounded transition font-medium"
              [class.bg-blue-600]="isFrameActive(frame.time)"
              [class.text-white]="isFrameActive(frame.time)"
              [title]="'Jump to ' + frame.label + ' (Pauses video)'"
            >
              {{ frame.label }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host ::ng-deep {
        #youtube-player {
          width: 100%;
        }
      }
    `,
  ],
})
export class VideoPlayerComponent implements OnInit, OnDestroy {
  @ViewChild('youtubePlayerContainer') playerContainer!: ElementRef;
  @ViewChild('timelineInput') timelineInput!: ElementRef<HTMLInputElement>;

  isPlaying = false;
  currentTime = 0;
  duration = 0;
  playbackSpeed = '1';
  showFrames = false;
  frameTimestamps: { time: number; label: string }[] = [];

  private youtubePlayer: any = null;
  private updateInterval: any = null;
  private youtubeVideoId = 'PbYOP8gJY_w';
  private ngZone=inject(NgZone);
  
  ngOnInit() {
    this.loadYouTubeAPI();
  }

  ngOnDestroy() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }

  private loadYouTubeAPI() {
    // Check if YouTube API is already loaded
    if (window.YT && window.YT.Player) {
      this.initializePlayer();
    } else {
      // Load YouTube API script
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);

      window.onYouTubeIframeAPIReady = () => {
        this.initializePlayer();
      };
    }
  }

  private initializePlayer() {
    setTimeout(() => {
      this.youtubePlayer = new window.YT.Player('youtube-player', {
        height: '390',
        width: '100%',
        videoId: this.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          disablekb: 1,
        },
        events: {
          onReady: (event: any) => this.onPlayerReady(event),
          onStateChange: (event: any) => this.onPlayerStateChange(event),
        },
      });
  
      // ✅ Run interval updates inside Angular's zone so the UI refreshes
      this.updateInterval = setInterval(() => {
        this.ngZone.run(() => {
          this.updateCurrentTime();
        });
      }, 500); // every 0.5s is enough
    }, 100);
  }
  
  private onPlayerReady(event: any) {
    this.duration = this.youtubePlayer.getDuration();
    this.generateFrameTimestamps();
  }

  private onPlayerStateChange(event: any) {
    // 0: ended, 1: playing, 2: paused, 3: buffering, 5: cued
    if (event.data === window.YT.PlayerState.PLAYING) {
      this.isPlaying = true;
    } else if (event.data === window.YT.PlayerState.PAUSED) {
      this.isPlaying = false;
    }
  }

  private updateCurrentTime() {
    if (this.youtubePlayer && this.youtubePlayer.getCurrentTime) {
      try {
        this.currentTime = this.youtubePlayer.getCurrentTime();
        this.duration = this.youtubePlayer.getDuration();
      } catch (e) {
        // Ignore errors during update
      }
    }
  }

  togglePlay() {
    if (!this.youtubePlayer) return;

    if (this.isPlaying) {
      this.youtubePlayer.pauseVideo();
      this.isPlaying = false;
    } else {
      this.youtubePlayer.playVideo();
      this.isPlaying = true;
    }
  }

  skipForward() {
    if (!this.youtubePlayer) return;
    const newTime = Math.min(
      this.youtubePlayer.getCurrentTime() + 10,
      this.youtubePlayer.getDuration()
    );
    this.youtubePlayer.seekTo(newTime, true);
  }

  skipBackward() {
    if (!this.youtubePlayer) return;
    const newTime = Math.max(this.youtubePlayer.getCurrentTime() - 10, 0);
    this.youtubePlayer.seekTo(newTime, true);
  }

  onSeek(event: any) {
    if (!this.youtubePlayer) return;
    const newTime = parseFloat(event.target.value);
    this.youtubePlayer.seekTo(newTime, true);
  }

  onSpeedChange() {
    if (!this.youtubePlayer) return;
    const speed = parseFloat(this.playbackSpeed);
    // Get available playback rates and find the closest match
    const availableRates = this.youtubePlayer.getAvailablePlaybackRates();
    let closestRate = availableRates[0];

    for (const rate of availableRates) {
      if (Math.abs(rate - speed) < Math.abs(closestRate - speed)) {
        closestRate = rate;
      }
    }

    this.youtubePlayer.setPlaybackRate(closestRate);
  }

  toggleFrames() {
    this.showFrames = !this.showFrames;
  }

  jumpToFrame(time: number) {
    if (!this.youtubePlayer) return;
    this.youtubePlayer.seekTo(time, true);
    this.youtubePlayer.pauseVideo();
    this.isPlaying = false;
  }

  isFrameActive(time: number): boolean {
    return this.currentTime >= time - 0.5 && this.currentTime < time + 29.5;
  }

  generateFrameTimestamps() {
    this.frameTimestamps = [];
    if (this.duration) {
      // Generate timestamps every 30 seconds for YouTube video
      const interval = 30;
      for (let i = 0; i < this.duration; i += interval) {
        this.frameTimestamps.push({
          time: i,
          label: this.formatTime(i),
        });
      }
    }
  }

  formatTime(seconds: number): string {
    if (!seconds || isNaN(seconds)) return '0:00';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}