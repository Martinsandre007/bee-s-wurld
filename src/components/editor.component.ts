
import { Component, signal, inject, computed, effect } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StateService, Chapter } from '../services/state.service';
import { AIService } from '../services/ai.service';

@Component({
  selector: 'app-editor',
  imports: [FormsModule],
  template: `
    <div class="flex h-screen bg-white dark:bg-[#0a0f12] overflow-hidden relative transition-colors duration-700">
      
      <!-- Professional Left Utility Dock -->
      <aside class="w-16 h-full flex flex-col items-center py-8 border-r border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-[#0d1317] z-50">
        <button (click)="goHome()" class="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-primary transition-all active:scale-90 mb-8">
          <span class="material-symbols-outlined font-light">grid_view</span>
        </button>
        <div class="flex flex-col gap-6">
          <button (click)="toggleChapters()" class="size-10 rounded-xl flex items-center justify-center transition-all active:scale-90"
                  [class]="showChapters() ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:text-primary'">
            <span class="material-symbols-outlined font-light">list_alt</span>
          </button>
          <button class="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-primary transition-all active:scale-90" title="Notes">
            <span class="material-symbols-outlined font-light">sticky_note_2</span>
          </button>
          <button (click)="toggleMuse()" class="size-10 rounded-xl flex items-center justify-center transition-all active:scale-90" 
                  [class]="showMuse() ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-400 hover:text-primary'">
            <span class="material-symbols-outlined">auto_awesome</span>
          </button>
        </div>
        <div class="mt-auto flex flex-col gap-4">
          <button (click)="isDarkMode.set(!isDarkMode())" class="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-primary transition-all">
            <span class="material-symbols-outlined font-light">{{ isDarkMode() ? 'light_mode' : 'dark_mode' }}</span>
          </button>
        </div>
      </aside>

      <!-- Chapter Outline Sidebar -->
      @if (showChapters()) {
        <aside class="w-72 h-full bg-slate-50/80 dark:bg-[#0d1317]/80 backdrop-blur-xl border-r border-slate-100 dark:border-white/5 z-40 p-6 flex flex-col animate-in slide-in-from-left duration-500 shadow-2xl shadow-black/20">
          <div class="flex items-center justify-between mb-8">
            <h3 class="text-sm font-black italic text-primary uppercase tracking-widest">Manuscript</h3>
            <button (click)="addChapter()" class="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <span class="material-symbols-outlined text-sm">add</span>
            </button>
          </div>

          <div class="flex-1 space-y-2 overflow-y-auto no-scrollbar">
            @for (chapter of state.currentWriting().chapters; track chapter.id) {
              <div (click)="selectChapter(chapter)" 
                   class="group p-4 rounded-2xl cursor-pointer border transition-all duration-300 relative overflow-hidden"
                   [class]="activeChapterId() === chapter.id ? 'bg-white dark:bg-white/5 border-primary shadow-lg' : 'bg-transparent border-transparent hover:bg-white/40 dark:hover:bg-white/5'">
                @if (activeChapterId() === chapter.id) {
                  <div class="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                }
                <div class="flex flex-col gap-1">
                  <h4 class="text-sm font-serif italic dark:text-white leading-tight truncate pr-4"
                      [class]="activeChapterId() === chapter.id ? 'font-black' : 'font-medium opacity-60 group-hover:opacity-100'">
                    {{ chapter.title }}
                  </h4>
                  <div class="flex items-center justify-between mt-2">
                    <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest">{{ chapter.wordCount }} Words</p>
                    <span class="material-symbols-outlined text-[14px] text-slate-300 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">drag_indicator</span>
                  </div>
                </div>
              </div>
            }
          </div>

          <div class="pt-6 border-t border-slate-200 dark:border-white/5 mt-auto">
            <div class="flex justify-between items-center px-1">
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Project Progress</p>
              <p class="text-[10px] font-black text-primary">{{ state.currentWriting().progress }}%</p>
            </div>
          </div>
        </aside>
      }

      <!-- Main Canvas -->
      <main class="flex-1 flex flex-col h-full relative z-10 overflow-hidden" 
            [class.pr-80]="showMuse()">
        <!-- Minimalist Header -->
        <header class="h-16 flex items-center justify-between px-10 border-b border-slate-100 dark:border-white/5 backdrop-blur-md">
          <div class="flex items-center gap-4">
            <h2 class="text-sm font-black italic dark:text-white tracking-tight">{{ state.currentWriting().title }}</h2>
            <span class="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ activeChapterTitle() }}</span>
          </div>
          <div class="flex items-center gap-6">
            <p class="text-[10px] font-black tracking-widest text-slate-400 uppercase">{{ wordsCount() }} Words</p>
            <button class="px-5 py-2 bg-primary text-white text-[11px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-all">Export</button>
          </div>
        </header>

        <!-- True Zen Editor Canvas -->
        <div class="flex-1 overflow-y-auto custom-scrollbar bg-white dark:bg-[#0a0f12]">
          <div class="max-w-2xl mx-auto py-24 px-8 md:px-0">
            <div class="mb-16 space-y-3 opacity-30 hover:opacity-100 transition-opacity duration-500 cursor-default">
              <p class="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Drafting Layer 1.0</p>
              <h1 class="text-5xl font-serif italic dark:text-white tracking-tight">{{ activeChapterTitle() }}</h1>
            </div>

            <textarea [(ngModel)]="content" 
                      (input)="updateWordCount()"
                      class="w-full min-h-[60vh] bg-transparent border-none focus:ring-0 text-xl md:text-2xl leading-[2] dark:text-slate-200 resize-none font-reader placeholder-slate-200 dark:placeholder-slate-800 transition-all caret-primary"
                      placeholder="The story begins here..."></textarea>
          </div>
        </div>

        <!-- Toolstrip Footer -->
        <footer class="h-12 flex items-center justify-between px-10 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-[#0d1317]">
          <div class="flex items-center gap-6">
            <button class="text-slate-400 hover:text-primary transition-colors"><span class="material-symbols-outlined text-xl">text_format</span></button>
            <button class="text-slate-400 hover:text-primary transition-colors"><span class="material-symbols-outlined text-xl">history</span></button>
            <button class="text-slate-400 hover:text-primary transition-colors"><span class="material-symbols-outlined text-xl">spellcheck</span></button>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Last Synced to IPFS: Just now</span>
            <div class="size-2 rounded-full bg-emerald-500"></div>
          </div>
        </footer>
      </main>

      <!-- The Muse Sidebar (unchanged visually, but stays as peer) -->
      @if (showMuse()) {
        <aside class="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-[#0d1317] border-l border-slate-100 dark:border-white/5 z-40 p-8 shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col">
          <div class="flex items-center justify-between mb-10">
            <div class="flex items-center gap-3">
              <div class="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined text-xl">auto_awesome</span>
              </div>
              <h3 class="text-base font-black italic dark:text-white font-serif">The Muse</h3>
            </div>
            <button (click)="showMuse.set(false)" class="size-8 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <div class="flex-1 space-y-8 overflow-y-auto no-scrollbar">
            <!-- Assistant Content -->
            <div class="space-y-4">
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assistant</p>
              <div class="p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 italic">
                @if (isThinking()) {
                  <div class="flex gap-1.5 items-center justify-center py-4">
                    <span class="size-2 rounded-full bg-primary animate-bounce"></span>
                    <span class="size-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></span>
                    <span class="size-2 rounded-full bg-primary animate-bounce [animation-delay:-0.5s]"></span>
                  </div>
                } @else {
                  <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {{ museText() || 'Your narrative flow is strong. Should we explore a plot twist for this chapter?' }}
                  </p>
                }
              </div>
            </div>
            
            <div class="grid grid-cols-1 gap-3">
              <button (click)="askMuse('plot')" class="p-4 rounded-xl border border-slate-100 dark:border-white/5 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
                <p class="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Narrative</p>
                <p class="text-xs font-bold dark:text-white">Plot Twist</p>
              </button>
              <button (click)="askMuse('character')" class="p-4 rounded-xl border border-slate-100 dark:border-white/5 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
                <p class="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Depth</p>
                <p class="text-xs font-bold dark:text-white">Character Insight</p>
              </button>
              <button (click)="askMuse('world')" class="p-4 rounded-xl border border-slate-100 dark:border-white/5 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
                <p class="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">Immersion</p>
                <p class="text-xs font-bold dark:text-white">Sensory Detail</p>
              </button>
            </div>
          </div>
        </aside>
      }
    </div>
  `,
  styles: [`
    :host { display: block; height: 100vh; }
    textarea { field-sizing: content; outline: none; }
    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(17, 164, 212, 0.2); border-radius: 10px; }
  `]
})
export class EditorComponent {
  private router = inject(Router);
  private ai = inject(AIService);
  state = inject(StateService);

  showMuse = signal(false);
  showChapters = signal(false);
  isThinking = signal(false);
  isDarkMode = signal(true);
  
  // Local Editor State
  content = signal('');
  activeChapterId = signal('');
  activeChapterTitle = signal('');

  constructor() {
    // Initialize with the current writing's active chapter
    const writing = this.state.currentWriting();
    const activeId = writing.activeChapterId || (writing.chapters?.[0]?.id ?? '');
    const chapter = writing.chapters?.find(c => c.id === activeId);
    
    if (chapter) {
      this.activeChapterId.set(chapter.id);
      this.activeChapterTitle.set(chapter.title);
      this.content.set(chapter.content);
    }
  }

  wordsCount = computed(() => {
    const text = this.content().trim();
    return text ? text.split(/\s+/).length : 0;
  });

  goHome() {
    this.router.navigate(['/home']);
  }

  toggleMuse() {
    this.showMuse.update(v => !v);
    if (this.showMuse()) this.showChapters.set(false);
  }

  toggleChapters() {
    this.showChapters.update(v => !v);
    if (this.showChapters()) this.showMuse.set(false);
  }

  selectChapter(chapter: Chapter) {
    // Save current content to state before switching
    this.saveCurrentChapter();
    
    // Load new chapter
    this.activeChapterId.set(chapter.id);
    this.activeChapterTitle.set(chapter.title);
    this.content.set(chapter.content);
  }

  addChapter() {
    const writing = this.state.currentWriting();
    const nextNum = (writing.chapters?.length || 0) + 1;
    const newCh: Chapter = {
      id: `ch-${Date.now()}`,
      title: `Chapter ${nextNum}: Untitled`,
      content: '',
      wordCount: 0
    };
    
    this.state.currentWriting.update(w => ({
      ...w,
      chapters: [...(w.chapters || []), newCh]
    }));

    this.selectChapter(newCh);
  }

  saveCurrentChapter() {
    const id = this.activeChapterId();
    const currentContent = this.content();
    const count = this.wordsCount();
    
    this.state.currentWriting.update(w => ({
      ...w,
      chapters: w.chapters?.map(c => c.id === id ? { ...c, content: currentContent, wordCount: count } : c)
    }));

    this.state.saveCurrentBook();
  }

  updateWordCount() {
    // Periodic silent save or just UI update handled by computed
  }

  async askMuse(type: 'plot' | 'character' | 'world') {
    this.isThinking.set(true);
    const result = await this.ai.getMuseSuggestion(this.state.currentWriting().title, this.content(), type);
    this.museText.set(result);
    this.isThinking.set(false);
  }

  async updateHealth() {
    const score = await this.ai.calculateHealthScore(this.content());
    this.state.currentWriting.update(w => ({ ...w, health: score }));
  }

  museText = signal('');
  researchQuery = '';
  researchResult = signal('');

  async research() {
    if (!this.researchQuery) return;
    this.isThinking.set(true);
    const result = await this.ai.researchFact(this.researchQuery);
    this.researchResult.set(result.text);
    this.isThinking.set(false);
  }
}
