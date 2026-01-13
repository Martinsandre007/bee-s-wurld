
import { Injectable, signal, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ApiService } from './api.service';

export interface Chapter {
  id: string;
  title: string;
  content: string;
  wordCount: number;
}

export interface Book {
  id: string;
  title: string;
  activeChapterId?: string;
  chapters?: Chapter[];
  lastEdited: string;
  progress: number;
  coverUrl: string;
  words?: number;
  author?: string;
  price?: string;
  health?: number; // 0-100 AI enhancement score
}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private api = inject(ApiService);
  private router = inject(Router);

  activeRoute = signal<string>('home');
  showNavigation = signal<boolean>(true);

  dailyGoal = signal({ current: 840, target: 1500 });
  
  user = signal({
    name: 'Elena Vance',
    handle: '@evance_write',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbhP_keFy8gamfVb5iT-zZBQtEtHDK3ND1UpHnqBZ8R-dtLE3nczGDdPHvrY45XXtah8zH7rmIIXbE4Te65jGmHNjfBLOXjMnsNGp2TVweVbIRu98HRknPkCvJKtGodjKB26unuye7eFrXS9nvxM9nqbb5wI9BF_zezSy11xg0AWRoPLomavvK6b0YZie4TRfuAc1LEk0-Q8ttCb_uenP1vWBNNEMYI28-W6QGRgQKpIf2VZ-u2jTGgLmKhqKSWpcoS3_slQ6jf4Rg',
    followers: '24.5k',
    booksCount: 12,
    reads: '1.2M'
  });

  currentWriting = signal<Book>({
    id: 'silent-woods',
    title: 'The Silent Woods',
    activeChapterId: 'ch-14',
    chapters: [
      { id: 'ch-12', title: 'Chapter 12: The Whispering Pines', content: 'The pines were taller than any he had seen in the southern reach...', wordCount: 2400 },
      { id: 'ch-13', title: 'Chapter 13: Echoes of the Past', content: 'Deep within the cavern, the sounds of dripping water echoed...', wordCount: 3105 },
      { id: 'ch-14', title: 'Chapter 14: The Hidden Trail', content: 'The sun was setting behind the neon spires of the city, casting long, jagged shadows across the asphalt. Kael gripped the handle of his katana, the haptic sensors vibrating in sync with his quickening heart rate.', wordCount: 1250 }
    ],
    lastEdited: '2 hours ago',
    progress: 65,
    health: 88,
    words: 42102,
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdtzESWcaZq9aJUfT_nWIIjRe1hNJPzvAhfoelrddbSfJIpNwhOyP9CWLVPSJcg7Vqp46Zq4CHn6BzUitKZY4lwM1U5FGpYvEVj6wAwGGr5tOBvnt-CWqCwZ3ZkwIKBlmyp2H8yyeGr3aNOPwxi7x0ek0w0P5igFEqVbp23OaljqRwYQlH56jW9ocmrsCwFPvxmrY_9YbKD9OuicVPDuGwN5D6ABozHjrVjG30RaRiTLtmj0iYnnzVm0KEk6VN4zO1IjIy-D736ha5'
  });

  discoverBooks = signal<Book[]>([
    { id: 'neon-gods', title: 'Neon Gods', lastEdited: '2024', progress: 100, coverUrl: 'https://picsum.photos/seed/neon/400/600', price: '0.5 ETH', author: 'CyberPunk01' },
    { id: 'lost-atlas', title: 'The Lost Atlas', author: 'CartoWriter', lastEdited: '2024', progress: 100, coverUrl: 'https://picsum.photos/seed/map/400/600', price: '0.2 ETH' },
    { id: 'void-walker', title: 'Void Walker', author: 'ZenMaster', lastEdited: '2024', progress: 100, coverUrl: 'https://picsum.photos/seed/void/400/600', price: '1.2 ETH' }
  ]);

  library = signal<Book[]>([
    { id: 'midnight-echoes', title: 'Midnight Echoes', lastEdited: '2023', progress: 100, coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOJesTpJ4l33-o4Qo0tbkHOiu8rxfUI7A7QKgtEA-1u30XteBWmK3NbPJuvCszO9HmgOuE-UNlwEvL1qx0sxiRlRb0xrDWGwSroUD80kO6vnFuPLAGJCZeL1eQow_ax3J6IDsuBrCkCMMYqhfwxsBl3NJqcLmCMKRFCcaZyyCuvePL7lFBbqmZl251YdyaQKbHHChBqWHNP2dv6jV9YtmDFzUgRB2iKHouqrXhrxrER2o-tG8W1BwjVrDGHrWHVDMCFQwIe_Yzf4p3' },
    { id: 'shattered-skies', title: 'Shattered Skies', lastEdited: '2022', progress: 100, coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDq61cywMGyT4qY82MNFfDFYM1z_E7lBSsQEHbOFdhVygc43wNfR6I79E6bS3cE9bcA0x0Yo8DWA8LFVc-kwCzr747RwVFMISphDmhypEpj7S6lZZgozhjw3SCFsJ7DcnsaVlutBvW-X1Vx1xoF-gPfMVJ_q0iUvubZgZ5KPdbzWjgEs6jr_cfg0FUuqY4SYcfFMZ5I-nkEf7ilVBeWGK8j-n9Q_6cG1qh25H9ItQ5jyKHVq4QEQNwGab-ZGDUiOuY9qOgNkjd-kYxq' }
  ]);

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const url = event.urlAfterRedirects;
      this.activeRoute.set(url.split('/')[1] || 'home');
      this.showNavigation.set(!(url.includes('reader') || url.includes('editor') || url.includes('studio')));
    });

    this.loadInitialData();
  }

  async loadInitialData() {
    try {
      const profile = await this.api.getProfile();
      if (profile) this.user.set(profile);

      const books = await this.api.getBooks();
      if (books && books.length > 0) {
        this.library.set(books);
        // Set first book as current if none active
        if (!this.currentWriting().id) {
          this.currentWriting.set(books[0]);
        }
      }
    } catch (e) {
      console.warn('Backend not available, using mock data');
    }
  }

  async saveCurrentBook() {
    try {
      await this.api.saveBook(this.currentWriting());
    } catch (e) {
      console.error('Failed to save book to backend', e);
    }
  }
}
