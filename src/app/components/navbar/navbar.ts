import {
  Component,
  ChangeDetectionStrategy,
  inject,
  ElementRef,
  viewChild,
  afterNextRender,
} from '@angular/core';
import { ScrollService } from '../../services/scroll.service';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      #nav
      [class]="
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 ' +
        (scroll.navbarSolid()
          ? ' '
          : 'bg-transparent backdrop-blur-sm')
      "
      aria-label="Main Navigation"
    >
      <div
        class="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between"
      >
        <!-- Logo -->
        <a
          href="logo.png"
          class="flex items-center"
          aria-label="Home"
        >
          <img
            src="logo.png"
            alt="Brand Logo"
            class="w-20 h-20 rounded-full object-fit border pt-4 "
          />
        </a>

        <!-- Desktop Navigation -->
        <!-- Center Navigation -->
         
<div
  class="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-10"
>
  <a
    href="#collections"
     (click)="scrollToSection($event, 'collections')"
    class="group relative font-body text-[12px] uppercase tracking-[0.35em] text-white/70 transition-all duration-500 hover:text-primary"
  >
    Collections
    <span
      class="absolute -bottom-2 left-0 h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full"
    ></span>
  </a>

  <a
    href="#about"
     (click)="scrollToSection($event, 'about')"
    class="group relative font-body text-[12px] uppercase tracking-[0.35em] text-white/70 transition-all duration-500 hover:text-primary"
  >
    About
    <span
      class="absolute -bottom-2 left-0 h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full"
    ></span>
  </a>

  <!-- <a
    href="#lookbook"
    class="group relative font-body text-[12px] uppercase tracking-[0.35em] text-white/70 transition-all duration-500 hover:text-primary"
  >
    Lookbook
    <span
      class="absolute -bottom-2 left-0 h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full"
    ></span>
  </a>

  <a
    href="#journal"
    class="group relative font-body text-[12px] uppercase tracking-[0.35em] text-white/70 transition-all duration-500 hover:text-primary"
  >
    Journal
    <span
      class="absolute -bottom-2 left-0 h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full"
    ></span>
  </a> -->

  <a
    href="#contact"
    (click)="scrollToSection($event, 'contact')"
    class="group relative font-body text-[12px] uppercase tracking-[0.35em] text-white/70 transition-all duration-500 hover:text-primary"
  >
    Contact
    <span
      class="absolute -bottom-2 left-0 h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full"
    ></span>
  </a>
</div>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden flex flex-col justify-center gap-1.5 p-2"
          aria-label="Toggle Mobile Menu"
        >
          <span class="block w-6 h-[2px] bg-white rounded-full"></span>
          <span class="block w-6 h-[2px] bg-white rounded-full"></span>
          <span class="block w-6 h-[2px] bg-white rounded-full"></span>
        </button>
      </div>
    </nav>
  `,
  styles: [``],
})
export class NavbarComponent {
  readonly scroll = inject(ScrollService);
  private readonly nav = viewChild<ElementRef<HTMLElement>>('nav');
scrollToSection(event: Event, id: string): void {
  event.preventDefault();

  gsap.to(window, {
    duration: 3, // slower = more cinematic
    ease: 'none', // constant speed so frame animation plays smoothly
    scrollTo: {
      y: `#${id}`,
      offsetY: 80
    }
  });
}
 constructor() {
  afterNextRender(() => {

    gsap.registerPlugin(ScrollToPlugin);

    const navEl = this.nav()?.nativeElement;

    if (!navEl) return;

    gsap.fromTo(
      navEl,
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        delay: 0.5,
        ease: 'power3.out',
      }
    );

  });

  }
}