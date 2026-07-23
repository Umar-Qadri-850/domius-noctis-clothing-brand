import { Component, ChangeDetectionStrategy, inject, input, effect, ElementRef, viewChild, afterNextRender } from '@angular/core';
import { FrameLoaderService } from '../../services/frame-loader.service';
import gsap from 'gsap';

@Component({
  selector: 'app-preloader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div #container class="fixed inset-0 z-[9999] bg-bg flex items-center justify-center">
      <div class="flex flex-col items-center">
        <p class="text-xs tracking-[0.5em] uppercase text-primary/40 mb-6 font-body">LOADING EXPERIENCE</p>
        <h1 class="font-heading text-4xl md:text-5xl tracking-[0.3em] text-white mb-10">DOMIUS NOCTIS</h1>

        <div class="w-64 h-[1px] bg-white/10 mb-4 relative overflow-hidden">
          <div class="absolute top-0 left-0 h-full bg-primary transition-all duration-100 ease-out"
               [style.width.%]="progress() * 100">
          </div>
        </div>

        <div class="font-body text-sm tracking-[0.1em] text-muted">
          {{ (progress() * 100).toFixed(0) }}%
        </div>
      </div>
    </div>
  `,
  styles: [``]
})
export class PreloaderComponent {
  private readonly frameLoader = inject(FrameLoaderService);

  readonly visible = input<boolean>(true);
  readonly progress = this.frameLoader.progress;
  private readonly container = viewChild<ElementRef<HTMLElement>>('container');

  constructor() {
    afterNextRender(() => {
      // GSAP is ready
    });

    effect(() => {
      if (!this.visible()) {
        const el = this.container()?.nativeElement;
        if (el) {
          gsap.to(el, {
            opacity: 0,
            scale: 1.05,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
              el.style.display = 'none';
            }
          });
        }
      }
    });
  }
}
