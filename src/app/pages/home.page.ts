// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink, RouterLinkActive } from '@angular/router';

// @Component({
//   selector: 'app-home-page',
//   standalone: true,
//   imports: [CommonModule, RouterLink, RouterLinkActive],
//   template: `
//     <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
//       <!-- Navigation -->
//       <nav class="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
//         <div class="max-w-7xl mx-auto px-4 md:px-8 py-4">
//           <div class="flex justify-between items-center">
//             <div class="flex items-center gap-2">
//               <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg"></div>
//               <span class="text-xl font-bold text-slate-900">MediaHub</span>
//             </div>
//             <div class="hidden md:flex gap-6">
//               <!-- <a
//                 routerLink="/"
//                 routerLinkActive="text-blue-600"
//                 [routerLinkActiveOptions]="{ exact: true }"
//                 class="text-slate-600 hover:text-slate-900 transition font-medium"
//               >
//                 Home
//               </a> -->
//               <a
//                 routerLink="/video"
//                 routerLinkActive="text-blue-600"
//                 class="text-slate-600 hover:text-slate-900 transition font-medium"
//               >
//                 Video Player
//               </a>
//               <a
//                 routerLink="/analytics"
//                 routerLinkActive="text-blue-600"
//                 class="text-slate-600 hover:text-slate-900 transition font-medium"
//               >
//                 Analytics
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       <!-- <div class="max-w-7xl mx-auto px-4 md:px-8 py-20">
//         <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div class="space-y-6">
//             <h1 class="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
//               Your Complete <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Media & Analytics</span> Platform
//             </h1>
//             <p class="text-xl text-slate-600">
//               Experience powerful video playback with advanced controls and comprehensive visitor analytics all in one intuitive platform.
//             </p>
//             <div class="flex flex-col sm:flex-row gap-4 pt-4">
//               <a
//                 routerLink="/video"
//                 class="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg transition text-center"
//               >
//                 Watch Video
//               </a>
//               <a
//                 routerLink="/analytics"
//                 class="px-8 py-3 border-2 border-slate-300 text-slate-900 font-semibold rounded-lg hover:border-slate-400 transition text-center"
//               >
//                 View Analytics
//               </a>
//             </div>
//           </div>

//           <div class="hidden lg:grid grid-cols-2 gap-4">
//             <div class="space-y-4">
//               <div class="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
//                 <div class="text-4xl font-bold text-blue-600 mb-2">4K</div>
//                 <p class="text-slate-600">Video Quality</p>
//               </div>
//               <div class="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
//                 <div class="text-4xl font-bold text-green-600 mb-2">100%</div>
//                 <p class="text-slate-600">Uptime</p>
//               </div>
//             </div>
//             <div class="space-y-4 pt-8">
//               <div class="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
//                 <div class="text-4xl font-bold text-purple-600 mb-2">7d</div>
//                 <p class="text-slate-600">Analytics Data</p>
//               </div>
//               <div class="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
//                 <div class="text-4xl font-bold text-orange-600 mb-2">∞</div>
//                 <p class="text-slate-600">Scalable</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div class="bg-white py-20 border-t border-slate-200">
//         <div class="max-w-7xl mx-auto px-4 md:px-8">
//           <h2 class="text-4xl font-bold text-slate-900 text-center mb-16">
//             Powerful Features
//           </h2>

//           <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div class="p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
//               <div class="text-4xl mb-4">🎬</div>
//               <h3 class="text-2xl font-bold text-slate-900 mb-3">Advanced Video Player</h3>
//               <ul class="space-y-2 text-slate-600 mb-6">
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Play/Pause controls</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Variable speed (0.5x - 2x)</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Skip forward/backward</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Frame jumping</span>
//                 </li>
//               </ul>
//               <a
//                 routerLink="/video"
//                 class="inline-block text-blue-600 font-semibold hover:text-blue-700"
//               >
//                 Try it now →
//               </a>
//             </div>

//             <div class="p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
//               <div class="text-4xl mb-4">📊</div>
//               <h3 class="text-2xl font-bold text-slate-900 mb-3">Real-time Analytics</h3>
//               <ul class="space-y-2 text-slate-600 mb-6">
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Visitor statistics</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Hourly breakdown</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Trend analysis</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Custom sorting</span>
//                 </li>
//               </ul>
//               <a
//                 routerLink="/analytics"
//                 class="inline-block text-blue-600 font-semibold hover:text-blue-700"
//               >
//                 View analytics →
//               </a>
//             </div>

//             <div class="p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
//               <div class="text-4xl mb-4">📈</div>
//               <h3 class="text-2xl font-bold text-slate-900 mb-3">Interactive Charts</h3>
//               <ul class="space-y-2 text-slate-600 mb-6">
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Line charts</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Column charts</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Pie charts</span>
//                 </li>
//                 <li class="flex gap-2">
//                   <span class="text-blue-600 font-bold">•</span>
//                   <span>Day filtering</span>
//                 </li>
//               </ul>
//               <a
//                 routerLink="/analytics"
//                 class="inline-block text-blue-600 font-semibold hover:text-blue-700"
//               >
//                 View charts →
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div class="max-w-7xl mx-auto px-4 md:px-8 py-20">
//         <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div class="text-center">
//             <div class="text-5xl font-bold text-blue-600 mb-2">10,250</div>
//             <p class="text-slate-600">Total Visitors</p>
//           </div>
//           <div class="text-center">
//             <div class="text-5xl font-bold text-green-600 mb-2">7</div>
//             <p class="text-slate-600">Days Tracked</p>
//           </div>
//           <div class="text-center">
//             <div class="text-5xl font-bold text-purple-600 mb-2">91</div>
//             <p class="text-slate-600">Total Hours</p>
//           </div>
//           <div class="text-center">
//             <div class="text-5xl font-bold text-orange-600 mb-2">100%</div>
//             <p class="text-slate-600">Uptime</p>
//           </div>
//         </div>
//       </div>

//       <footer class="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
//         <div class="max-w-7xl mx-auto px-4 md:px-8">
//           <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
//             <div>
//               <h4 class="font-bold text-white mb-4">Product</h4>
//               <ul class="space-y-2">
//                 <li>
//                   <a
//                     routerLink="/video"
//                     class="hover:text-white transition"
//                   >
//                     Video Player
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     routerLink="/analytics"
//                     class="hover:text-white transition"
//                   >
//                     Analytics
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 class="font-bold text-white mb-4">Platform</h4>
//               <ul class="space-y-2">
//                 <li>
//                   <a href="#" class="hover:text-white transition">Features</a>
//                 </li>
//                 <li>
//                   <a href="#" class="hover:text-white transition">Security</a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 class="font-bold text-white mb-4">Company</h4>
//               <ul class="space-y-2">
//                 <li>
//                   <a href="#" class="hover:text-white transition">About</a>
//                 </li>
//                 <li>
//                   <a href="#" class="hover:text-white transition">Blog</a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <h4 class="font-bold text-white mb-4">Legal</h4>
//               <ul class="space-y-2">
//                 <li>
//                   <a href="#" class="hover:text-white transition">Privacy</a>
//                 </li>
//                 <li>
//                   <a href="#" class="hover:text-white transition">Terms</a>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div class="border-t border-slate-800 pt-8">
//             <div class="flex justify-between items-center">
//               <p>&copy; 2024 MediaHub. All rights reserved.</p>
//               <div class="flex gap-4">
//                 <a href="#" class="hover:text-white transition">Twitter</a>
//                 <a href="#" class="hover:text-white transition">LinkedIn</a>
//                 <a href="#" class="hover:text-white transition">GitHub</a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div> -->
//   `,
// })
// export class HomePageComponent {}
