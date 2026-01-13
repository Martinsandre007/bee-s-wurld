
import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { StateService } from './services/state.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark relative pb-20">
      <router-outlet></router-outlet>

      <!-- Bottom Navigation -->
      @if (state.showNavigation()) {
        <nav class="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-[#101d22]/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 z-50">
          <div class="max-w-md mx-auto flex justify-around items-center h-16 px-4">
            <button routerLink="/home" routerLinkActive="text-primary" [routerLinkActiveOptions]="{exact: true}" 
                    class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500">
              <span class="material-symbols-outlined" [class.fill-1]="state.activeRoute() === 'home'">home</span>
              <span class="text-[10px] font-medium">Home</span>
            </button>
            <button routerLink="/discover" routerLinkActive="text-primary"
                    class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500">
              <span class="material-symbols-outlined" [class.fill-1]="state.activeRoute() === 'discover'">explore</span>
              <span class="text-[10px] font-medium">Discover</span>
            </button>
            <button routerLink="/studio" routerLinkActive="text-primary"
                    class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500">
              <span class="material-symbols-outlined" [class.fill-1]="state.activeRoute() === 'studio'">edit_square</span>
              <span class="text-[10px] font-medium">Studio</span>
            </button>
            <button routerLink="/wallet" routerLinkActive="text-primary"
                    class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500">
              <span class="material-symbols-outlined" [class.fill-1]="state.activeRoute() === 'wallet'">account_balance_wallet</span>
              <span class="text-[10px] font-medium">Wallet</span>
            </button>
            <button routerLink="/profile" routerLinkActive="text-primary"
                    class="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500">
              <span class="material-symbols-outlined" [class.fill-1]="state.activeRoute() === 'profile'">person</span>
              <span class="text-[10px] font-medium">Profile</span>
            </button>
          </div>
          <div class="h-4 w-full bg-transparent"></div>
        </nav>
      }
    </div>
  `
})
export class AppComponent {
  state = inject(StateService);
}
