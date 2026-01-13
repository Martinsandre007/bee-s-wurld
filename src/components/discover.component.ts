
import { Component, inject } from '@angular/core';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-discover',
  imports: [],
  template: `
    <div class="flex flex-col min-h-screen bg-[#0d1518] text-white font-manrope">
      <header class="sticky top-0 z-30 bg-[#0d1518]/80 backdrop-blur-xl p-4 border-b border-white/5">
        <div class="flex items-center justify-between mb-4">
          <h1 class="text-xl font-black italic tracking-tighter">BEE'S DISCOVER</h1>
          <button class="size-10 rounded-full bg-white/5 flex items-center justify-center">
            <span class="material-symbols-outlined">search</span>
          </button>
        </div>
        <div class="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          @for (cat of ['All', 'Fantasy', 'Noir', 'Sci-Fi', 'Poetry', 'Non-Fiction']; track cat) {
            <button class="px-4 py-1.5 rounded-full border border-white/10 text-xs font-bold whitespace-nowrap"
                    [class]="cat === 'All' ? 'bg-primary border-primary' : 'hover:bg-white/5'">
              {{ cat }}
            </button>
          }
        </div>
      </header>

      <main class="flex-1 px-4 py-6 space-y-8 pb-32">
        <!-- Hero Drops -->
        <section>
          <h2 class="text-sm font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
            <span class="size-1.5 rounded-full bg-primary animate-ping"></span>
            Hot Drops
          </h2>
          <div class="flex gap-4 overflow-x-auto no-scrollbar snap-x px-1">
            @for (book of state.discoverBooks(); track book.id) {
              <div class="snap-center shrink-0 w-72 rounded-3xl overflow-hidden bg-white/5 border border-white/10 relative group">
                <img [src]="book.coverUrl" class="w-full aspect-[4/5] object-cover transition-transform group-hover:scale-105 duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div class="absolute bottom-4 left-4 right-4">
                  <p class="text-[10px] font-bold text-primary uppercase mb-1">{{ book.author }}</p>
                  <h3 class="text-lg font-bold italic">{{ book.title }}</h3>
                  <div class="flex justify-between items-center mt-3">
                    <span class="text-sm font-black">{{ book.price }}</span>
                    <button class="px-4 py-2 bg-white text-black text-xs font-black rounded-xl active:scale-95 transition-all">MINT NOW</button>
                  </div>
                </div>
              </div>
            }
          </div>
        </section>

        <!-- Trending grid -->
        <section>
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-sm font-black uppercase tracking-widest text-white/40">Trending Collections</h2>
            <button class="text-xs font-bold text-primary">View Rankings</button>
          </div>
          <div class="grid grid-cols-2 gap-4">
            @for (i of [1,2,3,4]; track i) {
              <div class="space-y-2 group cursor-pointer">
                <div class="aspect-square rounded-2xl bg-white/5 overflow-hidden relative">
                  <img src="https://picsum.photos/seed/{{i+100}}/400/400" class="size-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500">
                  <div class="absolute top-2 left-2 bg-black/60 px-2 py-0.5 rounded-md text-[8px] font-black">#{{i}} TRENDING</div>
                </div>
                <div>
                  <p class="text-[10px] font-bold text-white/60">Collection {{i * 12}}</p>
                  <p class="text-xs font-black">CryptoTales Vol {{i}}</p>
                </div>
              </div>
            }
          </div>
        </section>
      </main>
    </div>
  `
})
export class DiscoverComponent {
  state = inject(StateService);
}
