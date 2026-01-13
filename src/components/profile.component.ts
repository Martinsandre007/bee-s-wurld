
import { Component, inject } from '@angular/core';
import { StateService } from '../services/state.service';

@Component({
  selector: 'app-profile',
  template: `
    <div class="relative flex h-auto min-h-screen w-full flex-col max-w-[480px] mx-auto overflow-x-hidden font-manrope">
      <div class="flex items-center p-4 pb-2 justify-between sticky top-0 z-50 bg-background-light dark:bg-background-dark">
        <span class="material-symbols-outlined text-2xl cursor-pointer">arrow_back</span>
        <button class="material-symbols-outlined text-2xl">share</button>
      </div>

      <div class="flex p-4 flex-col gap-4 items-center">
        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full ring-4 ring-primary/20 h-32 w-32 shadow-xl" 
             [style.backgroundImage]="'url(' + state.user().avatar + ')'"></div>
        <div class="flex flex-col items-center justify-center text-center px-4">
          <div class="flex items-center gap-1">
            <p class="text-[24px] font-bold leading-tight">{{ state.user().name }}</p>
            <span class="material-symbols-outlined text-primary text-xl fill-1">verified</span>
          </div>
          <p class="text-slate-500 dark:text-[#9db2b9] text-base mt-2">
            Award-winning novelist specializing in dark fantasy and noir mysteries. Creating worlds since 2012.
          </p>
          <p class="text-slate-400 dark:text-[#9db2b9]/60 text-sm mt-1">New York, NY</p>
        </div>
        <button class="w-full min-w-[140px] cursor-pointer items-center justify-center rounded-xl h-12 px-6 bg-primary text-white font-bold shadow-lg shadow-primary/30 active:scale-95 transition-all">
          Follow
        </button>
      </div>

      <div class="flex flex-wrap gap-3 px-4 py-3">
        <div class="flex-1 flex flex-col gap-1 rounded-xl border border-slate-200 dark:border-[#3b4d54] p-4 items-center text-center bg-white/50 dark:bg-transparent">
          <p class="text-2xl font-bold">{{ state.user().followers }}</p>
          <p class="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Followers</p>
        </div>
        <div class="flex-1 flex flex-col gap-1 rounded-xl border border-slate-200 dark:border-[#3b4d54] p-4 items-center text-center bg-white/50 dark:bg-transparent">
          <p class="text-2xl font-bold">{{ state.user().booksCount }}</p>
          <p class="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Books</p>
        </div>
        <div class="flex-1 flex flex-col gap-1 rounded-xl border border-slate-200 dark:border-[#3b4d54] p-4 items-center text-center bg-white/50 dark:bg-transparent">
          <p class="text-2xl font-bold">{{ state.user().reads }}</p>
          <p class="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Reads</p>
        </div>
      </div>

      <h3 class="text-lg font-bold px-4 pt-6">Genres</h3>
      <div class="flex gap-2 p-4 flex-wrap">
        @for (g of ['Dark Fantasy', 'Noir', 'Sci-Fi', 'Mystery']; track g) {
          <div class="flex h-9 items-center justify-center rounded-lg bg-primary/10 dark:bg-[#283539] px-4 border border-primary/20">
            <p class="text-primary dark:text-white text-sm font-medium">{{ g }}</p>
          </div>
        }
      </div>

      <div class="flex items-center justify-between px-4 pt-6 pb-4">
        <h3 class="text-lg font-bold">Featured Collection</h3>
        <span class="text-primary text-sm font-semibold cursor-pointer">View all</span>
      </div>
      
      <div class="px-4 pb-12 space-y-4">
        @for (b of featured; track b.title) {
          <div class="flex gap-4 p-4 rounded-xl bg-white dark:bg-[#1a2b32] shadow-sm border border-slate-100 dark:border-slate-800">
            <div class="w-24 h-36 shrink-0 bg-slate-200 rounded-lg overflow-hidden shadow-md">
              <div class="w-full h-full bg-cover bg-center" [style.backgroundImage]="'url(' + b.img + ')'"></div>
            </div>
            <div class="flex flex-col justify-between flex-1 py-1">
              <div>
                <p class="font-bold text-lg leading-tight">{{ b.title }}</p>
                <div class="flex items-center gap-1 mt-1 text-primary">
                  <span class="material-symbols-outlined text-sm fill-1">star</span>
                  <span class="text-slate-600 dark:text-[#9db2b9] text-xs font-medium">{{ b.rating }}</span>
                </div>
                <p class="text-slate-500 dark:text-[#9db2b9]/80 text-xs mt-2 line-clamp-2">{{ b.desc }}</p>
              </div>
              <button class="bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all text-xs font-bold py-2 px-4 rounded-lg w-fit">
                Start Reading
              </button>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class ProfileComponent {
  state = inject(StateService);
  featured = [
    { title: 'The Midnight Raven', rating: '4.9 (2.1k reviews)', desc: 'A detective discovers a dark secret hidden in the shadows of London.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1ozySqxzXh3Rnpmt9ZthiKIrmwIxjCk5Iou5Bq2LwsMP1PYEpyrytn8410tQS3PWtEIm2LkzImZUkB7QqwOhTkSAiKDVQ6OUnNWvtEkoM4v5VLU6PC8eroPtV2pttjm6_ZmVp8l_b_u1tZyn8pN_9q-H2pQYTOMKLbVV4Ud3XyuJsqKXvnJ3nT9TXPfeX602N9XoX9-6-ZL7HsfxbwAoj03IzBlkkbuS_FYEGqvzq6NSMnIxlAZUpyo-Z6b3IUVsZvEK1l1-ckf6k' },
    { title: 'Neon Shadows', rating: '4.7 (1.5k reviews)', desc: 'In the year 2099, one woman fights against the corporate overlords.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvkfxWsTLwN91f8TpQnOEcGaXzlxrTQjTjYzR40Xc3B9kvHvaING7Bi95yk2vBksBHLiyfwTdYZt5dlhmrs84HqK2C7QrTLYoLEP7DnDNGRAJqib4CYVRtaceA3_oS07hC_qTlJmu_ZFea_OASZRbW0Bb1wkZida_OLcqsaY0M6UnSCgRVzcdKmu04kAKVMwpV1E4Ftf_c1uD70cXBgiuA0DRAI9wV3OxLaEGVwOz_KAQSZNfATXyuSjyDUZa9J61798LGTgU5ruk9' }
  ];
}
