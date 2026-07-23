import {
  Component,
  ElementRef,
  viewChild,
  afterNextRender,
  ChangeDetectionStrategy
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
<section
  id="about"
  #aboutSection
  class="relative overflow-hidden py-40 px-6">

  <!-- Background -->
  <div class="absolute inset-0 pointer-events-none">
    <div
      class="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/5 blur-[180px]">
    </div>
  </div>

  <div class="relative z-10 max-w-7xl mx-auto">

    <div class="text-center">

      <span
        class="tracking-[0.5em] uppercase text-primary text-xs">

        EST. MMXXIV

      </span>

      <h2
        class="mt-6 text-5xl md:text-5xl font-heading text-white">

        THE HOUSE OF DOMIUS NOCTIS
        

      </h2>

 <div class="flex justify-center">
  <p class="max-w-5xl text-center text-neutral-400 text-lg leading-10">
    Born from the shadows of timeless elegance,
    DOMIUS NOCTIS crafts garments inspired by old money,
    mafia culture and modern luxury.

    Every collection represents authority,
    precision and timeless confidence.
  </p>
</div>
      
    
    </div>

    <!-- Stats -->

    <div
      class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

      <div class="stat">
        <h3>25K+</h3>
        <span>Customers</span>
      </div>

      <div class="stat">
        <h3>15</h3>
        <span>Luxury Collections</span>
      </div>

      <div class="stat">
        <h3>40+</h3>
        <span>Countries</span>
      </div>

      <div class="stat">
        <h3>100%</h3>
        <span>Premium Fabric</span>
      </div>

    </div>

    <!-- Partner Cards -->

    <div class="mt-28">

      <h3
        class="text-center text-primary uppercase tracking-[0.35em] mb-12">

        Trusted Fabric Partners

      </h3>

      <div
        class="partners flex gap-8">

        <div class="partner-card">
          <h4>Italian Wool</h4>
          <p>Luxury Suit Fabric</p>
        </div>

        <div class="partner-card">
          <h4>Milano Tailors</h4>
          <p>Premium Craftsmanship</p>
        </div>

        <div class="partner-card">
          <h4>Egyptian Cotton</h4>
          <p>Luxury Shirting</p>
        </div>

        <div class="partner-card">
          <h4>Royal Silk</h4>
          <p>Hand Finished</p>
        </div>

        <div class="partner-card">
          <h4>Black Label Leather</h4>
          <p>Accessories</p>
        </div>

      </div>

    </div>

  </div>

</section>
`,
  styles: [`

:host{
display:block;
}

.stat{

padding:2rem;
text-align:center;
border:1px solid rgba(255,255,255,.08);
background:rgba(255,255,255,.03);
backdrop-filter:blur(18px);
transition:.35s;
}

.stat:hover{

transform:translateY(-8px);
border-color:rgba(212,175,55,.5);

}

.stat h3{

font-size:2rem;
font-weight:700;
color:#d4af37;

}

.stat span{

color:#888;

}

.partners{

overflow-x:auto;
padding-bottom:1rem;

scrollbar-width:none;

}

.partners::-webkit-scrollbar{
display:none;
}

.partner-card{

min-width:290px;
padding:2rem;
border-radius:20px;

background:linear-gradient(
180deg,
rgba(255,255,255,.05),
rgba(255,255,255,.02));

border:1px solid rgba(255,255,255,.08);

transition:.35s;

}

.partner-card:hover{

transform:translateY(-12px) scale(1.03);

border-color:#d4af37;

box-shadow:0 20px 60px rgba(212,175,55,.18);

}

.partner-card h4{

font-size:1.3rem;

color:white;

margin-bottom:.75rem;

}

.partner-card p{

color:#9f9f9f;

}

`]
})
export class AboutComponent {

  private readonly aboutSection =
    viewChild.required<ElementRef>('aboutSection');

  constructor() {

    afterNextRender(() => {

      gsap.registerPlugin(ScrollTrigger);

      const section =
        this.aboutSection().nativeElement;

      // gsap.from(section.querySelectorAll('span,h2,p,.stat'),{

      //   y:70,
      //   opacity:0,
      //   duration:1,
      //   stagger:.15,
      //   ease:'power3.out',

      //   scrollTrigger:{
      //     trigger:section,
      //     start:'top 80%'
      //   }

      // });

      // gsap.from('.partner-card',{

      //   x:120,
      //   opacity:0,
      //   duration:1,

      //   stagger:.2,

      //   ease:'power4.out',

      //   scrollTrigger:{
      //     trigger:'.partners',
      //     start:'top 85%'
      //   }

      // });

      gsap.to('.partners',{

        xPercent:-25,

        ease:'none',

        repeat:-1,

        duration:20

      });
// 1. Grab the container holding all the cards
// 1. Grab the container holding all the cards
// 1. Grab the container holding all cards
const track = section.querySelector('.partner-track') as HTMLElement;

// Duplicate the content once so there's a second identical set to loop into
track.innerHTML += track.innerHTML;

// Width of a single set of cards (half the total track width after duplication)
const setWidth = track.scrollWidth / 2;

gsap.set(track, { x: -setWidth }); // start shifted left by one full set

gsap.to(track, {
  x: 0,
  duration: 25,
  ease: 'none',
  repeat: -1,
  modifiers: {
    x: gsap.utils.unitize((x) => {
      // wrap x between -setWidth and 0 so it never visibly "resets"
      const num = parseFloat(x as unknown as string);
      return gsap.utils.wrap(-setWidth, 0, num) + 'px';
    })
  }
});
    });

  }

}