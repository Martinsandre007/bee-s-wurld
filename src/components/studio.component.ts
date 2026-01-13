
import { Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AIService } from '../services/ai.service';
import { StateService } from '../services/state.service';
import { Web3Service } from '../services/web3.service';

@Component({
  selector: 'app-studio',
  imports: [FormsModule],
  template: `
    <div class="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-32">
      <header class="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div class="flex items-center p-4 justify-between">
          <button (click)="goBack()" class="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span class="material-symbols-outlined text-2xl">close</span>
          </button>
          <h2 class="text-lg font-bold tracking-tight flex-1 text-center pr-10 font-display">New Manuscript</h2>
        </div>
        
        <div class="px-8 pb-6">
          <div class="flex items-center justify-between relative">
            <div class="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10"></div>
            @for (step of [1, 2, 3]; track step) {
              <div class="size-8 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-all duration-300"
                   [class]="currentStep() >= step ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'">
                @if (currentStep() > step) {
                  <span class="material-symbols-outlined text-sm">check</span>
                } @else {
                  {{ step }}
                }
              </div>
            }
          </div>
        </div>
      </header>

      <main class="flex-1 p-6 space-y-8 max-w-md mx-auto w-full">
        @if (currentStep() === 1) {
          <section class="space-y-6">
            <div class="space-y-1">
              <span class="text-[10px] font-bold uppercase tracking-widest text-primary">Identity</span>
              <h3 class="text-2xl font-bold font-serif italic">What's the soul of your book?</h3>
            </div>
            <div class="space-y-5">
              <div class="space-y-2">
                <label class="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Title</label>
                <input [(ngModel)]="title" 
                       class="w-full bg-white dark:bg-[#1c2427] border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-base focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none shadow-sm" 
                       placeholder="e.g. The Quantum Librarian">
              </div>
              <div class="space-y-2">
                <label class="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-1">Synopsis</label>
                <textarea [(ngModel)]="synopsis" 
                          class="w-full bg-white dark:bg-[#1c2427] border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-base focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none resize-none shadow-sm" 
                          rows="5" 
                          placeholder="Briefly describe the world you're building..."></textarea>
              </div>
            </div>
          </section>
        }

        @if (currentStep() === 2) {
          <section class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div class="space-y-1">
              <span class="text-[10px] font-bold uppercase tracking-widest text-primary">Aesthetics</span>
              <h3 class="text-2xl font-bold font-serif italic">Choose your literary vibe</h3>
            </div>
            
            <div class="flex flex-wrap gap-2">
              @for (g of genres; track g) {
                <button (click)="toggleGenre(g)" 
                        [class]="selectedGenres().includes(g) ? 'bg-primary border-primary text-white shadow-md' : 'bg-white dark:bg-[#1c2427] border-slate-200 dark:border-slate-800 text-slate-500'"
                        class="px-5 py-2.5 rounded-full border text-xs font-bold transition-all active:scale-95">
                  {{ g }}
                </button>
              }
            </div>
            
            <div class="space-y-4">
              <h4 class="text-sm font-bold text-slate-600 dark:text-slate-400">Layout Preset</h4>
              @for (s of styles; track s.name) {
                <label (click)="selectedStyle.set(s.name)" 
                       class="relative flex items-center p-5 rounded-2xl border-2 transition-all cursor-pointer group shadow-sm" 
                       [class]="selectedStyle() === s.name ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-[#1c2427]'">
                  <div class="flex-1">
                    <p class="font-bold text-lg mb-1">{{ s.name }}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{{ s.desc }}</p>
                  </div>
                  <div class="size-6 rounded-full border-2 flex items-center justify-center transition-colors"
                       [class]="selectedStyle() === s.name ? 'border-primary bg-primary' : 'border-slate-200 dark:border-slate-700'">
                    @if (selectedStyle() === s.name) {
                      <span class="material-symbols-outlined text-white text-[16px] font-bold">check</span>
                    }
                  </div>
                </label>
              }
            </div>
          </section>
        }

        @if (currentStep() === 3) {
          <section class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div class="space-y-1">
              <span class="text-[10px] font-bold uppercase tracking-widest text-primary">Finalize</span>
              <h3 class="text-2xl font-bold font-serif italic">Initialize your manuscript</h3>
            </div>
            
            <div class="relative group">
              <input type="file" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10">
              <div class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-10 bg-white dark:bg-slate-900/40 group-hover:border-primary group-hover:bg-primary/5 transition-all shadow-inner">
                <div class="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-4xl">cloud_upload</span>
                </div>
                <p class="text-base font-bold text-center">Tap to select manuscript</p>
                <p class="text-xs text-slate-500 mt-2">Supports .DOCX, .PDF, or .EPUB</p>
              </div>
            </div>

            <div class="p-6 bg-white dark:bg-[#1c2427] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
              <div class="flex justify-between items-center mb-4">
                <div class="flex items-center gap-3">
                  <span class="material-symbols-outlined text-primary text-2xl" [class.animate-spin]="isBusy()">
                    {{ isBusy() ? 'sync' : 'auto_awesome' }}
                  </span>
                  <span class="text-sm font-bold">{{ isBusy() ? 'AI Formatting...' : 'AI Enhanced Ready' }}</span>
                </div>
                <span class="text-xs font-bold text-primary">{{ formattingProgress() }}%</span>
              </div>
              <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden shadow-inner">
                <div class="bg-primary h-full rounded-full transition-all duration-700" [style.width]="formattingProgress() + '%'"></div>
              </div>
              @if (aiMessage()) {
                <p class="text-[12px] leading-relaxed text-slate-500 dark:text-slate-400 mt-4 text-center italic border-t border-slate-50 dark:border-slate-800 pt-4">
                  "{{ aiMessage() }}"
                </p>
              }
            </div>
          </section>
        }
      </main>

      <footer class="fixed bottom-0 left-0 right-0 p-6 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 max-w-md mx-auto z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <button (click)="nextStep()" 
                [disabled]="isBusy() || (currentStep() === 1 && !title)"
                class="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/40 hover:brightness-110 active:scale-[0.98] disabled:opacity-50 disabled:grayscale transition-all flex items-center justify-center gap-3 group">
          <span>{{ currentStep() === 3 ? (web3.connected() ? 'Publish as NFT' : 'Connect Wallet to Publish') : 'Continue' }}</span>
          <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">
            {{ currentStep() === 3 ? 'rocket_launch' : 'arrow_forward' }}
          </span>
        </button>
      </footer>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class StudioComponent {
  private router = inject(Router);
  private aiService = inject(AIService);
  private state = inject(StateService);
  public web3 = inject(Web3Service);

  currentStep = signal(1);
  title = '';
  synopsis = '';
  selectedGenres = signal<string[]>(['Sci-Fi']);
  selectedStyle = signal('Modern Novel');
  formattingProgress = signal(0);
  aiMessage = signal('');
  isBusy = signal(false);

  genres = ['Noir', 'Sci-Fi', 'Romance', 'Fantasy', 'Mystery', 'Cyberpunk'];
  styles = [
    { name: 'Modern Novel', desc: 'Clean margins, geometric sans-serif typography' },
    { name: 'Classic Hardcover', desc: 'Wide gutters, elegant serif typography' },
    { name: 'Digital Serial', desc: 'Optimized for mobile-first reading experiences' }
  ];

  goBack() {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    } else {
      this.router.navigate(['/home']);
    }
  }

  async nextStep() {
    if (this.currentStep() < 3) {
      this.currentStep.update(s => s + 1);
      if (this.currentStep() === 3) {
        this.simulateFormatting();
      }
    } else {
      // Actual publish logic
      if (!this.web3.connected()) {
        await this.web3.connectWallet();
        return;
      }

      this.isBusy.set(true);
      this.aiMessage.set('Deploying to Sui Blockchain...');
      
      const txn = await this.web3.mintNFT(this.title, {
        synopsis: this.synopsis,
        genres: this.selectedGenres(),
        style: this.selectedStyle()
      });

      this.isBusy.set(false);
      this.router.navigate(['/preview', txn]);
    }
  }

  toggleGenre(g: string) {
    this.selectedGenres.update(prev => 
      prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]
    );
  }

  async simulateFormatting() {
    this.isBusy.set(true);
    this.aiMessage.set('AI is analyzing your narrative structure...');
    
    // Start generating AI description in background
    this.aiService.generateFormattingDescription(this.title, this.selectedGenres()[0]).then(msg => {
      this.aiMessage.set(msg);
    });
    
    let p = 0;
    const interval = setInterval(() => {
      p += Math.floor(Math.random() * 15) + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        this.isBusy.set(false);
      }
      this.formattingProgress.set(p);
    }, 500);
  }
}
