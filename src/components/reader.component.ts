
import { Component, inject, signal, effect } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reader',
  template: `
    <div class="relative flex h-screen w-full flex-col overflow-hidden paper-texture">
      <!-- Top Utility Bar -->
      <header class="flex items-center justify-between px-6 py-5 z-20 bg-white/40 dark:bg-black/20 backdrop-blur-sm border-b border-black/5">
        <button (click)="goBack()" class="flex items-center gap-1 text-[#111618] dark:text-gray-300 opacity-60 hover:opacity-100 transition-opacity">
          <span class="material-symbols-outlined text-lg">arrow_back_ios</span>
          <span class="text-xs font-bold uppercase tracking-widest">Back</span>
        </button>
        <div class="flex-1 text-center">
          <p class="text-[11px] uppercase tracking-[0.3em] text-[#111618]/60 dark:text-white/40 font-bold">Chapter Twelve</p>
        </div>
        <div class="flex items-center gap-4">
          <button class="text-[#111618] dark:text-gray-300 opacity-60 hover:opacity-100">
            <span class="material-symbols-outlined">bookmark_add</span>
          </button>
          <button (click)="toggleSettings()" class="text-[#111618] dark:text-gray-300 opacity-60 hover:opacity-100">
            <span class="material-symbols-outlined">format_size</span>
          </button>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 overflow-y-auto px-8 md:px-16 scroll-smooth no-scrollbar z-10">
        <article class="max-w-xl mx-auto py-16">
          <h1 class="text-[#111618] dark:text-gray-100 text-4xl md:text-5xl font-bold leading-tight text-center mb-16 italic font-serif">
            The Silent Horizon
          </h1>
          
          <div class="text-[#1c2124] dark:text-gray-200 text-lg md:text-xl leading-[1.9] text-justify space-y-10 font-reader">
            <p class="first-letter:text-6xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-primary first-letter:font-serif first-letter:mt-2">
              The sun dipped low beneath the jagged peaks of the mountains, casting long, violet shadows across the valley. Elara stood at the edge of the precipice, the wind whipping her hair into a frenzied dance. She had traveled leagues for this moment, chasing whispers of a legend that many believed was nothing more than a ghost story.
            </p>
            
            <p>
              The parchment in her hand was brittle, its ink faded by time, yet the map it contained was as clear as the stars above. Every step had been a trial, every breath a testament to her resolve. Now, as the first stars began to twinkle in the darkening sky, she knew the entrance was close.
            </p>

            <div class="flex justify-center py-6 opacity-40">
              <span class="material-symbols-outlined">blur_on</span>
            </div>

            <p class="highlight-y px-2 py-1 rounded-sm">
              A sudden chill gripped the air, carrying with it the scent of ancient pine and damp earth. She adjusted her cloak, feeling the heavy weight of the locket beneath her tunic—a relic she hadn't dared to open.
            </p>
            
            <p>
              The silence here was absolute, heavy with the weight of untold stories and the presence of things unseen. Elara traced the lines of the rock face with her fingertips. The texture was rough, scarred by centuries.
            </p>

            <p>
              She whispered a words of the old tongue, and for a heartbeat, the world seemed to hold its breath. A faint blue glow emanated from the cracks in the stone, pulsing like a slow, steady heartbeat.
            </p>
          </div>
          
          <div class="h-32"></div>
        </article>
      </main>

      <!-- Floating Progress Footer -->
      <footer class="fixed bottom-0 left-0 right-0 z-20 p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/95 to-transparent">
        <div class="max-w-xl mx-auto">
          <div class="flex justify-between items-center mb-4 px-2">
            <div class="flex items-center gap-2">
              <span class="size-2 rounded-full bg-primary animate-pulse"></span>
              <span class="text-[11px] text-[#111618]/60 dark:text-white/40 font-bold tracking-widest uppercase">Page 42 of 350</span>
            </div>
            <span class="text-[11px] text-[#111618]/60 dark:text-white/40 font-bold tracking-widest">12% READ</span>
          </div>
          
          <div class="relative h-1.5 w-full bg-black/5 dark:bg-white/10 rounded-full overflow-hidden mb-8 shadow-inner">
            <div class="absolute h-full bg-primary transition-all duration-1000 ease-out" style="width: 12%;"></div>
          </div>
          
          <div class="flex justify-between items-center gap-4">
            <button class="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white/80 dark:bg-white/5 border border-black/5 dark:border-white/5 rounded-2xl text-[#111618] dark:text-white font-bold text-sm shadow-sm active:scale-95 transition-all">
              <span class="material-symbols-outlined text-lg">chevron_left</span>
              <span>Previous</span>
            </button>
            <button class="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary/30 active:scale-95 transition-all">
              <span>Next</span>
              <span class="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .highlight-y { background-color: rgba(254, 240, 138, 0.4); }
    .dark .highlight-y { background-color: rgba(254, 240, 138, 0.1); }
    :host { display: block; height: 100vh; }
  `]
})
export class ReaderComponent {
  private router = inject(Router);
  
  goBack() {
    this.router.navigate(['/home']);
  }

  toggleSettings() {
    // Implement settings panel
  }
}
