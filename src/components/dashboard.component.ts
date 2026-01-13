
import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-500">
      <!-- High-End Sticky Header -->
      <header class="sticky top-0 z-40 bg-white/70 dark:bg-background-dark/70 backdrop-blur-2xl border-b border-slate-100 dark:border-white/5">
        <div class="flex items-center p-4 py-6 justify-between max-w-lg mx-auto">
          <div class="flex items-center gap-4">
            <div class="relative group cursor-pointer">
              <div class="absolute -inset-1 bg-gradient-to-tr from-primary to-accent-purple rounded-full blur opacity-25 group-hover:opacity-60 transition duration-1000"></div>
              <img [src]="state.user().avatar" class="relative size-12 rounded-full border-2 border-white dark:border-slate-800 object-cover shadow-lg" alt="Profile">
            </div>
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Writer Studio</p>
              <h2 class="text-xl font-black tracking-tighter dark:text-white font-display">{{ state.user().name }}</h2>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button class="size-11 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary transition-all active:scale-90">
              <span class="material-symbols-outlined font-light">notifications</span>
            </button>
            <button class="size-11 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 hover:brightness-110 active:scale-90 transition-all">
              <span class="material-symbols-outlined">add</span>
            </button>
          </div>
        </div>
      </header>

      <main class="p-6 space-y-10 max-w-lg mx-auto pb-32">
        <!-- Daily Momentum Card -->
        <section class="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div class="bg-white dark:bg-[#1c2427] rounded-[32px] p-6 border border-slate-100 dark:border-white/5 shadow-xl shadow-black/5">
            <div class="flex justify-between items-center mb-6">
              <div class="flex items-center gap-3">
                <div class="size-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                  <span class="material-symbols-outlined fill-1">bolt</span>
                </div>
                <div>
                  <h3 class="text-sm font-bold dark:text-white">Daily Momentum</h3>
                  <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{{ goalProgress() }}% reached</p>
                </div>
              </div>
              <p class="text-sm font-black text-slate-900 dark:text-white">{{ state.dailyGoal().current }} <span class="text-slate-400 text-xs font-bold">/ {{ state.dailyGoal().target }} wds</span></p>
            </div>
            
            <div class="relative h-2.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden shadow-inner">
              <div class="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(249,115,22,0.4)]"
                   [style.width]="goalProgress() + '%'"></div>
            </div>
          </div>
        </section>

        <!-- Active Project: The "Hero" Card -->
        <section class="space-y-6">
          <div class="flex items-end justify-between px-2">
            <h2 class="text-2xl font-black italic tracking-tighter dark:text-white font-serif">Current Focus</h2>
            <button class="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">All Drafts</button>
          </div>
          
          <div class="relative group cursor-pointer" [routerLink]="['/editor', state.currentWriting().id]">
            <div class="absolute -inset-2 bg-gradient-to-b from-primary/20 to-transparent rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
            
            <div class="relative bg-white dark:bg-[#1c2427] rounded-[36px] overflow-hidden border border-slate-100 dark:border-white/5 shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
              <div class="flex flex-col md:flex-row">
                <div class="w-full md:w-48 aspect-[4/5] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img [src]="state.currentWriting().coverUrl" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                </div>
                <div class="flex-1 p-8 flex flex-col justify-between">
                  <div class="space-y-3">
                    <div class="flex items-center gap-2">
                      <span class="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest">Stable Health</span>
                      <span class="text-[10px] text-slate-400 font-bold uppercase tracking-widest italic">• {{ state.currentWriting().lastEdited }}</span>
                    </div>
                    <h3 class="text-3xl font-black font-serif italic dark:text-white leading-none">{{ state.currentWriting().title }}</h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm font-medium line-clamp-2 leading-relaxed">Continue reading your manuscript</p>
                  </div>
                  
                  <div class="mt-8 space-y-4">
                    <div class="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.15em]">
                      <span class="text-slate-400">Completion</span>
                      <span class="text-primary">{{ state.currentWriting().progress }}%</span>
                    </div>
                    <div class="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                      <div class="h-full bg-primary rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(17,164,212,0.3)]"
                           [style.width]="state.currentWriting().progress + '%'"></div>
                    </div>
                    <div class="flex gap-4 items-center">
                      <div class="flex flex-col">
                        <p class="text-xs font-black dark:text-white">42,102</p>
                        <p class="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Total Words</p>
                      </div>
                      <div class="w-px h-6 bg-slate-100 dark:bg-white/10"></div>
                      <div class="flex flex-col">
                        <p class="text-xs font-black text-primary">88%</p>
                        <p class="text-[8px] font-bold text-slate-400 uppercase tracking-widest">AI Sync</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Quick Access Matrix -->
        <section class="grid grid-cols-2 gap-4">
          <div routerLink="/studio" class="p-6 bg-primary text-white rounded-[32px] shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer group">
            <span class="material-symbols-outlined text-4xl mb-4 group-hover:rotate-12 transition-transform">rocket_launch</span>
            <p class="text-lg font-black italic font-serif">Mint NFT</p>
            <p class="text-[10px] font-bold text-white/60 uppercase tracking-widest mt-1">Publish to Chain</p>
          </div>
          <div routerLink="/wallet" class="p-6 bg-white dark:bg-[#1c2427] rounded-[32px] border border-slate-100 dark:border-white/5 shadow-xl shadow-black/5 hover:bg-slate-50 dark:hover:bg-white/10 active:scale-95 transition-all cursor-pointer group">
            <span class="material-symbols-outlined text-4xl text-emerald-500 mb-4 group-hover:scale-110 transition-transform">payments</span>
            <p class="text-lg font-black italic font-serif dark:text-white">Royalties</p>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Check Balance</p>
          </div>
        </section>

        <!-- Community Feed Mock -->
        <section class="space-y-6">
          <h2 class="text-xl font-black italic tracking-tighter dark:text-white font-serif px-2">Rising Collections</h2>
          <div class="flex gap-6 overflow-x-auto no-scrollbar py-2">
            @for (book of state.discoverBooks(); track book.id) {
              <div class="shrink-0 w-44 space-y-3 group cursor-pointer" [routerLink]="['/reader', book.id]">
                <div class="relative aspect-[3/4.2] rounded-2xl overflow-hidden shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-primary/20">
                  <img [src]="book.coverUrl" class="size-full object-cover">
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div class="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p class="text-[10px] font-black text-white uppercase">{{ book.author }}</p>
                    <p class="text-xs font-bold text-primary">{{ book.price }}</p>
                  </div>
                </div>
                <div>
                  <h4 class="text-sm font-black dark:text-white truncate">{{ book.title }}</h4>
                  <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ book.author }}</p>
                </div>
              </div>
            }
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class DashboardComponent {
  state = inject(StateService);
  
  goalProgress = computed(() => {
    const goal = this.state.dailyGoal();
    return Math.min(Math.round((goal.current / goal.target) * 100), 100);
  });
}
