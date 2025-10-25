import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div class="flex justify-between items-center">
        
          
          <!-- Desktop Navigation -->
          <div class="hidden md:flex gap-6">
            <a
              routerLink="/video"
              routerLinkActive="text-blue-600"
              class="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Video Player
            </a>
            <a
              routerLink="/analytics"
              routerLinkActive="text-blue-600"
              class="text-slate-600 hover:text-slate-900 transition font-medium"
            >
              Analytics
            </a>
          </div>

          <!-- Mobile Menu Button -->
          <button 
            class="md:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            (click)="toggleMobileMenu()"
            aria-label="Toggle menu"
          >
            <svg 
              class="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                *ngIf="!isMobileMenuOpen"
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
              <path 
                *ngIf="isMobileMenuOpen"
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
        
        <!-- Mobile Navigation Menu -->
        <div 
          class="md:hidden mt-4 py-2 border-t border-slate-200 transition-all duration-300 ease-in-out"
          [class.hidden]="!isMobileMenuOpen"
          [class.block]="isMobileMenuOpen"
        >
          <div class="flex flex-col gap-2">
            <a
              routerLink="/video"
              routerLinkActive="text-blue-600 bg-blue-50"
              class="text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition font-medium py-2 px-4 rounded-md"
              (click)="closeMobileMenu()"
            >
              Video Player
            </a>
            <a
              routerLink="/analytics"
              routerLinkActive="text-blue-600 bg-blue-50"
              class="text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition font-medium py-2 px-4 rounded-md"
              (click)="closeMobileMenu()"
            >
              Analytics
            </a>
          </div>
        </div>
      </div>
    </nav>
  `,
})
export class Navigation {
  isMobileMenuOpen = false;

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}