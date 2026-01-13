
import { Component, inject, signal } from '@angular/core';
import { StateService } from '../services/state.service';
import { Web3Service } from '../services/web3.service';

@Component({
  selector: 'app-wallet',
  template: `
    <div class="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-manrope">
      <header class="flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl p-4 pt-8 pb-6 justify-between sticky top-0 z-20 border-b border-slate-100 dark:border-white/5">
        <div class="flex-1"></div>
        <h2 class="text-lg font-black tracking-tight dark:text-white font-display">Financial Portal</h2>
        <div class="flex-1 flex justify-end">
          <button class="size-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400">
            <span class="material-symbols-outlined font-light text-xl">settings</span>
          </button>
        </div>
      </header>

      <div class="flex flex-col pb-32 max-w-lg mx-auto w-full px-6 space-y-8 mt-6">
        <!-- Main Card: The "Vault" -->
        <section class="animate-in fade-in slide-in-from-top-4 duration-700">
          <div class="relative group">
            <div class="absolute -inset-1 bg-gradient-to-tr from-primary to-accent-purple rounded-[36px] blur-xl opacity-30"></div>
            <div class="relative flex flex-col gap-6 rounded-[32px] p-8 bg-[#0d1317] text-white overflow-hidden shadow-2xl">
              <div class="absolute top-0 right-0 size-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              
              <div class="flex justify-between items-start z-10">
                <div class="space-y-1">
                  <p class="text-primary text-[10px] font-black uppercase tracking-[0.25em]">Vault Status: Active</p>
                  <p class="text-white/60 text-xs font-bold uppercase tracking-widest">Available Royalty Balance</p>
                </div>
                <div class="size-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 backdrop-blur-md">
                  <span class="material-symbols-outlined text-primary text-2xl">account_balance_wallet</span>
                </div>
              </div>
              
              <div class="z-10 flex items-baseline gap-2">
                <p class="text-white tracking-tighter text-6xl font-black leading-tight">
                  {{ web3.connected() ? '$' + web3.balance() : '$0' }}
                </p>
                @if (web3.connected()) {
                  <p class="text-primary text-xl font-bold italic">.00</p>
                }
              </div>
              
              <div class="flex gap-4 z-10">
                <button (click)="web3.connected() ? null : web3.connectWallet()"
                        class="flex-1 py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all">
                  {{ web3.connected() ? 'Withdraw Funds' : 'Connect Wallet' }}
                </button>
                <button class="px-6 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 active:scale-[0.98] transition-all">
                  History
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Analytics Grid -->
        <section class="grid grid-cols-2 gap-4">
          <div class="bg-white dark:bg-[#1c2427] p-5 rounded-[28px] border border-slate-100 dark:border-white/5 shadow-sm space-y-3">
            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest">NFT Royalties</p>
            <div class="flex items-center justify-between">
              <p class="text-xl font-black dark:text-white">$8.2k</p>
              <span class="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">+12%</span>
            </div>
          </div>
          <div class="bg-white dark:bg-[#1c2427] p-5 rounded-[28px] border border-slate-100 dark:border-white/5 shadow-sm space-y-3">
            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Reader Subs</p>
            <div class="flex items-center justify-between">
              <p class="text-xl font-black dark:text-white">$4.2k</p>
              <span class="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">+8%</span>
            </div>
          </div>
        </section>

        <!-- Advanced Performance Chart -->
        <section class="bg-white dark:bg-[#1c2427] rounded-[32px] p-8 border border-slate-100 dark:border-white/5 shadow-sm">
          <div class="flex justify-between items-end mb-10">
            <div class="space-y-1">
              <h3 class="text-lg font-black dark:text-white font-serif italic">Yield Performance</h3>
              <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Monthly projected earnings</p>
            </div>
            <div class="flex gap-1">
              <div class="size-1 rounded-full bg-primary"></div>
              <div class="size-1 rounded-full bg-primary opacity-50"></div>
              <div class="size-1 rounded-full bg-primary opacity-20"></div>
            </div>
          </div>

          <div class="flex items-end justify-between h-40 gap-3 px-2">
            @for (bar of earnings; track bar.month) {
              <div class="flex-1 flex flex-col items-center gap-3 group">
                <div class="relative w-full rounded-t-xl transition-all duration-700 ease-out cursor-pointer"
                     [class]="bar.month === 'JUN' ? 'bg-primary' : 'bg-primary/10 group-hover:bg-primary/30'" 
                     [style.height]="bar.val + '%'">
                  @if (bar.month === 'JUN') {
                    <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded shadow-xl whitespace-nowrap animate-bounce">
                      $12,450
                    </div>
                  }
                </div>
                <p class="text-slate-400 text-[9px] font-black tracking-widest uppercase">{{ bar.month }}</p>
              </div>
            }
          </div>
        </section>

        <!-- Professional Activity Feed -->
        <section class="space-y-6">
          <div class="flex items-center justify-between px-2">
            <h3 class="text-lg font-black dark:text-white font-serif italic">Ledger Activity</h3>
            <button class="text-primary text-[10px] font-black uppercase tracking-widest">View Full Audit</button>
          </div>
          
          <div class="space-y-3">
            @for (item of activity; track item.name) {
              <div class="flex items-center justify-between p-5 bg-white dark:bg-[#1c2427] rounded-[24px] border border-slate-100 dark:border-white/5 shadow-sm hover:translate-x-1 transition-all cursor-pointer group">
                <div class="flex items-center gap-5">
                  <div class="size-12 rounded-2xl overflow-hidden shadow-inner group-hover:scale-105 transition-transform border border-slate-50 dark:border-white/5">
                    <img [src]="item.img" class="size-full object-cover">
                  </div>
                  <div class="space-y-1">
                    <p class="text-sm font-black dark:text-white">{{ item.name }}</p>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <span class="size-1 rounded-full bg-emerald-500"></span>
                      {{ item.type }}
                    </p>
                  </div>
                </div>
                <div class="text-right space-y-1">
                  <p class="text-emerald-500 font-black text-sm tracking-tight">+{{ item.amount }}</p>
                  <p class="text-slate-400 text-[9px] font-bold uppercase">{{ item.date }}</p>
                </div>
              </div>
            }
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class WalletComponent {
  state = inject(StateService);
  web3 = inject(Web3Service);

  earnings = [
    { month: 'JAN', val: 50 },
    { month: 'FEB', val: 35 },
    { month: 'MAR', val: 45 },
    { month: 'APR', val: 65 },
    { month: 'MAY', val: 40 },
    { month: 'JUN', val: 95 }
  ];

  activity = [
    { name: 'Elena Gilbert', type: 'Direct Sale', date: '2h ago', amount: '$4.99', img: 'https://picsum.photos/seed/elena/100/100' },
    { name: 'Marcus Thorne', type: 'Resale Royalty', date: 'Yesterday', amount: '$25.00', img: 'https://picsum.photos/seed/marcus/100/100' },
    { name: 'Aiden Pearce', type: 'Secondary Market', date: 'June 12', amount: '$120.00', img: 'https://picsum.photos/seed/aiden/100/100' }
  ];
}
