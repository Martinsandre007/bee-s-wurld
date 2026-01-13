
import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard.component';
import { StudioComponent } from './components/studio.component';
import { WalletComponent } from './components/wallet.component';
import { ProfileComponent } from './components/profile.component';
import { ReaderComponent } from './components/reader.component';
import { PreviewComponent } from './components/preview.component';
import { DiscoverComponent } from './components/discover.component';
import { EditorComponent } from './components/editor.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: DashboardComponent },
  { path: 'discover', component: DiscoverComponent },
  { path: 'studio', component: StudioComponent },
  { path: 'editor/:id', component: EditorComponent },
  { path: 'wallet', component: WalletComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'reader/:id', component: ReaderComponent },
  { path: 'preview/:id', component: PreviewComponent },
  { path: '**', redirectTo: 'home' }
];
