import { Component, ChangeDetectionStrategy, input, effect, ElementRef, inject } from '@angular/core';
import { FeatureSection } from '../../models/feature-section.model';
import gsap from 'gsap';

@Component({
  selector: 'app-feature-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="glass-card rounded-3xl p-8 max-w-xs card-container relative"
         [class]="getPositionClasses()">
      <div class="inner-glow"></div>
      <h3 class="font-heading text-2xl text-primary font-bold tracking-wider">{{ section().title }}</h3>
      <p class="text-xs tracking-[0.3em] uppercase text-secondary mt-1">{{ section().subtitle }}</p>

      <div class="w-12 h-px bg-primary/40 my-4"></div>

      <div class="flex flex-col gap-2">
        @for (desc of section().descriptions; track desc) {
          <p class="text-sm text-muted leading-relaxed">{{ desc }}</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .card-container {
      opacity: 0;
      transform: translateY(30px) scale(0.95);
      filter: blur(8px);
    }
    .inner-glow {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 40%;
      background: linear-gradient(to bottom, rgba(212,175,55,0.05), transparent);
      border-radius: inherit;
      pointer-events: none;
    }

    @media (max-width: 1023px) {
      .card-container {
        position: relative !important;
        left: auto !important;
        right: auto !important;
        top: auto !important;
        bottom: auto !important;
        transform: none;
        margin: 0 auto;
      }
    }
  `]
})
export class FeatureCardComponent {
  readonly section = input.required<FeatureSection>();
  readonly isActive = input.required<boolean>();
  readonly sectionProgress = input<number>(0);

  private readonly el = inject(ElementRef);

  constructor() {
    effect(() => {
      const active = this.isActive();
      const element = this.el.nativeElement.querySelector('.card-container');
      if (!element) return;

      if (active) {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power3.out'
        });
      } else {
        gsap.to(element, {
          opacity: 0,
          y: 30,
          scale: 0.95,
          filter: 'blur(8px)',
          duration: 0.6,
          ease: 'power2.in'
        });
      }
    });
  }

  getPositionClasses(): string {
    const pos = this.section().position;
    if (pos === 'left') {
      return 'absolute left-[5%] top-1/2 -translate-y-1/2';
    } else if (pos === 'right') {
      return 'absolute right-[5%] top-1/2 -translate-y-1/2';
    } else {
      return 'absolute left-1/2 -translate-x-1/2 bottom-[10%]';
    }
  }
}
