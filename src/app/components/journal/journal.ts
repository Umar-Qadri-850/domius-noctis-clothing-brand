// import { Component, ElementRef, viewChildren, afterNextRender, ChangeDetectionStrategy } from '@angular/core';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// @Component({
//   selector: 'app-journal',
//   changeDetection: ChangeDetectionStrategy.OnPush,
//   template: `
//     <section aria-label="Journal Quotes" class="py-32 overflow-hidden relative">
//       <div class="flex flex-col items-center justify-center space-y-[20vh] mb-32">

//         <div class="flex flex-col items-center justify-center h-[60vh] md:h-[80vh] w-full text-center">
//           <h2 #quote class="font-heading text-6xl md:text-8xl lg:text-9xl text-white/10 tracking-wider">
//             Wear Power.
//           </h2>
//         </div>

//         <div class="w-px h-24 bg-primary/20"></div>

//         <div class="flex flex-col items-center justify-center h-[60vh] md:h-[80vh] w-full text-center">
//           <h2 #quote class="font-heading text-6xl md:text-8xl lg:text-9xl text-primary/10 tracking-wider">
//             Tailored for Legends.
//           </h2>
//         </div>

//         <div class="w-px h-24 bg-primary/20"></div>

//         <div class="flex flex-col items-center justify-center h-[60vh] md:h-[80vh] w-full text-center">
//           <h2 #quote class="font-heading text-6xl md:text-8xl lg:text-9xl text-white/10 tracking-wider">
//             Silence Speaks.
//           </h2>
//         </div>

//       </div>

//       <div class="max-w-5xl mx-auto px-6">
//         <div class="text-center mb-12">
//           <span class="text-xs tracking-[0.4em] text-primary uppercase">FROM THE JOURNAL</span>
//         </div>
//         <div class="flex flex-col md:flex-row gap-8 justify-center items-center md:items-start text-center md:text-left">

//           <div class="flex-1 w-full border border-white/5 p-6 md:border-none md:p-0">
//             <span class="text-muted/50 text-xs tracking-widest uppercase mb-2 block">Vol. XII</span>
//             <h4 class="font-heading text-white text-lg tracking-wider mb-4">The Art of the Perfect Suit</h4>
//             <a href="#" class="text-primary text-xs tracking-widest uppercase hover:tracking-[0.4em] transition-all duration-300">Read &rarr;</a>
//           </div>

//           <div class="flex-1 w-full border border-white/5 p-6 md:border-none md:p-0">
//             <span class="text-muted/50 text-xs tracking-widest uppercase mb-2 block">Vol. XI</span>
//             <h4 class="font-heading text-white text-lg tracking-wider mb-4">Power Dressing: A Manifesto</h4>
//             <a href="#" class="text-primary text-xs tracking-widest uppercase hover:tracking-[0.4em] transition-all duration-300">Read &rarr;</a>
//           </div>

//           <div class="flex-1 w-full border border-white/5 p-6 md:border-none md:p-0">
//             <span class="text-muted/50 text-xs tracking-widest uppercase mb-2 block">Vol. X</span>
//             <h4 class="font-heading text-white text-lg tracking-wider mb-4">Behind the Seams</h4>
//             <a href="#" class="text-primary text-xs tracking-widest uppercase hover:tracking-[0.4em] transition-all duration-300">Read &rarr;</a>
//           </div>

//         </div>
//       </div>
//     </section>
//   `,
//   styles: []
// })
// export class JournalComponent {
//   private readonly quotes = viewChildren<ElementRef>('quote');

//   constructor() {
//     afterNextRender(() => {
//       gsap.registerPlugin(ScrollTrigger);

//       const quoteEls = this.quotes();
//       for (const quoteRef of quoteEls) {
//         const el = quoteRef.nativeElement;
//         gsap.fromTo(el,
//           { opacity: 0.05, scale: 0.9 },
//           {
//             opacity: 0.15,
//             scale: 1.0,
//             ease: 'none',
//             scrollTrigger: {
//               trigger: el,
//               start: 'top 90%',
//               end: 'center center',
//               scrub: true
//             }
//           }
//         );
//       }
//     });
//   }
// }











































