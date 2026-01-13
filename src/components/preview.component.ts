
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-preview',
  template: `
    <header class="sticky top-0 z-50 flex items-center bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 justify-between border-b border-slate-200 dark:border-slate-800 font-manrope">
      <div class="flex items-center gap-3">
        <span (click)="goBack()" class="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">arrow_back_ios</span>
        <div>
          <h1 class="text-lg font-bold leading-tight">Book Preview</h1>
          <p class="text-xs text-slate-500">The Silent Echo • Fiction</p>
        </div>
      </div>
      <button (click)="goBack()" class="text-primary text-sm font-bold tracking-wide hover:opacity-80">SAVE DRAFT</button>
    </header>

    <main class="flex flex-col pb-32 font-manrope">
      <div class="relative w-full aspect-[4/5] flex items-center justify-center bg-gradient-to-b from-slate-200 to-slate-300 dark:from-[#1a2b32] dark:to-background-dark overflow-hidden py-10 px-6">
        <div class="relative transition-transform hover:scale-105 duration-500">
          <div class="relative w-56 h-80 bg-slate-100 rounded-r-lg shadow-[20px_20px_60px_rgba(0,0,0,0.5)] transform -rotate-2 overflow-hidden">
            <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDq_8JG6MFobFM_CMYtmAVNZvE24IrDKKC-h93wa1HrHB-PqGpC1H0BjJAqyi4PCR9DE3XGn5UE93tzwOth6eGoM6cN-w6hqno_pSxzhIA4_LS2wW5HAOs866ZONdzcnrBHEEoObmERyUaOBJndMFyraaUXtwJVO7jYQl7hFfNZjuiA_57MJZHzq_jt9pHjXqxs9qKnxH-x7-4ZiqPKlU4qR0UzDAtGX0azwbP6uGidomvrCQU73AVtEwN8GjoL303wCPrP2wbdmJS0');"></div>
            <div class="absolute left-0 top-0 bottom-0 w-4 bg-black/20 blur-[2px]"></div>
          </div>
          <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-4 bg-background-dark/60 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
            <div class="text-[10px] text-center">
              <p class="text-slate-400 uppercase">Pages</p>
              <p class="font-bold">324</p>
            </div>
            <div class="w-[1px] bg-white/10 self-stretch"></div>
            <div class="text-[10px] text-center">
              <p class="text-slate-400 uppercase">Spine</p>
              <p class="font-bold">0.82"</p>
            </div>
          </div>
        </div>
      </div>

      <div class="px-4 py-6 space-y-8">
        <section>
          <div class="flex items-center gap-2 mb-3 text-primary">
            <span class="material-symbols-outlined text-xl">straighten</span>
            <h3 class="text-slate-900 dark:text-white text-base font-semibold">Trim Size</h3>
          </div>
          <div class="flex h-11 items-center justify-center rounded-xl bg-slate-200 dark:bg-[#283539] p-1.5 shadow-inner">
            <button class="flex-1 h-full rounded-lg bg-white dark:bg-background-dark text-slate-900 dark:text-white shadow-md text-sm font-medium">6 x 9 in</button>
            <button class="flex-1 h-full rounded-lg text-slate-500 text-sm font-medium">5 x 8 in</button>
            <button class="flex-1 h-full rounded-lg text-slate-500 text-sm font-medium">A5 Standard</button>
          </div>
        </section>

        <section>
          <div class="flex items-center gap-2 mb-4 text-primary">
            <span class="material-symbols-outlined text-xl">format_paint</span>
            <h3 class="text-slate-900 dark:text-white text-base font-semibold">Chapter Styling</h3>
          </div>
          <div class="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            <div class="flex-shrink-0 w-32 aspect-square rounded-xl bg-slate-100 dark:bg-[#1a2b32] border-2 border-primary p-3 flex flex-col justify-between">
              <div class="w-8 h-1 bg-primary"></div>
              <div class="text-[10px] font-serif italic">Chapter One</div>
              <p class="text-[8px] text-slate-400">Classic Drop Cap</p>
            </div>
            <div class="flex-shrink-0 w-32 aspect-square rounded-xl bg-slate-100 dark:bg-[#1a2b32] border-2 border-transparent p-3 flex flex-col items-center justify-center text-center">
              <div class="text-base font-bold underline decoration-primary underline-offset-4">01</div>
              <p class="text-[8px] text-slate-400 mt-2">Modern Minimalist</p>
            </div>
          </div>
        </section>

        <section>
          <div class="flex items-center gap-2 mb-4 text-primary">
            <span class="material-symbols-outlined text-xl">font_download</span>
            <h3 class="text-slate-900 dark:text-white text-base font-semibold">Font Pairings</h3>
          </div>
          <div class="space-y-3">
            <div class="flex items-center justify-between p-4 rounded-xl bg-primary/10 border border-primary">
              <div>
                <p class="text-sm font-bold">Playfair Display & Lora</p>
                <p class="text-xs text-slate-500">Elegant and High-end</p>
              </div>
              <span class="material-symbols-outlined text-primary">check_circle</span>
            </div>
          </div>
        </section>
      </div>
    </main>

    <div class="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent">
      <button (click)="goHome()" class="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95">
        <span class="material-symbols-outlined">rocket_launch</span>
        Publish to Audience
      </button>
    </div>
  `
})
export class PreviewComponent {
  private router = inject(Router);
  
  goBack() {
    this.router.navigate(['/studio']);
  }
  
  goHome() {
    this.router.navigate(['/home']);
  }
}
