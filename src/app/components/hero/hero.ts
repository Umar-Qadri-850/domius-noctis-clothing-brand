import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  viewChild,
  inject,
  afterNextRender,
  OnDestroy,
  NgZone
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { FramePlayerComponent } from '../frame-player/frame-player';
import { FeatureCardComponent } from '../feature-card/feature-card';
import { BackgroundEffectsComponent } from '../background-effects/background-effects';

import { ScrollService } from '../../services/scroll.service';
import { FrameLoaderService } from '../../services/frame-loader.service';
import { FEATURE_SECTIONS } from '../../models/feature-section.model';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
   // FramePlayerComponent,
    FeatureCardComponent,
    //BackgroundEffectsComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,

  template: `

<section
  #heroOuter
  class="relative min-h-screen flex items-center justify-center overflow-hidden"
  aria-label="Hero"
>

  <!-- Hero Content -->
  <div
    #tagline
    class="relative z-30 flex flex-col items-center justify-center text-center px-6"
  >

    <p class="text-primary uppercase tracking-[0.55em] text-xs mb-6 font-body">
      DOMIUS NOCTIS PRESENTS
    </p>

    <h1
      class="font-heading
             text-white
             text-5xl
             md:text-7xl
             lg:text-8xl
             font-bold
             tracking-wide"
    >
      Wear Power.
    </h1>

    <p
      class="mt-8
             uppercase
             tracking-[0.35em]
             text-white/70
             text-sm"
    >
      Scroll To Explore
    </p>

    <div
      class="mt-10
             w-px
             h-14
             bg-gradient-to-b
             from-primary
             to-transparent">
    </div>

  </div>

  <!-- Desktop Cards -->
  <div
    class="absolute inset-0
           hidden lg:block
           pointer-events-none
           z-40"
  >
    @for (section of sections; track section.id; let i = $index) {

      <app-feature-card
        [section]="section"
        [isActive]="activeSection() === i"
        [sectionProgress]="getSectionProgress(i)"
      />

    }
  </div>

  <!-- Mobile Card -->
  <div
    class="absolute bottom-6 left-0 right-0
           flex justify-center
           px-5
           lg:hidden
           z-40"
  >
    @for (section of sections; track section.id; let i = $index) {

      @if(activeSection()===i){

        <app-feature-card
          [section]="section"
          [isActive]="true"
          [sectionProgress]="getSectionProgress(i)"
        />

      }

    }
  </div>

</section>
`,

  styles: [`
    :host{
      display:block;
      position:relative;
    }
  `]
})
export class HeroComponent implements OnDestroy {

  private readonly heroOuter =
    viewChild.required<ElementRef<HTMLElement>>('heroOuter');

  private readonly taglineEl =
    viewChild.required<ElementRef<HTMLElement>>('tagline');

  private readonly scrollService = inject(ScrollService);
  private readonly frameLoader = inject(FrameLoaderService);
  private readonly ngZone = inject(NgZone);

  readonly sections = FEATURE_SECTIONS;
  readonly activeSection = this.scrollService.activeSection;
  readonly heroProgress = this.scrollService.heroProgress;

  private scrollTriggerInstance: ScrollTrigger | null = null;

  constructor() {

    afterNextRender(() => {

      gsap.registerPlugin(ScrollTrigger);

      this.scrollService.startInterpolation();

      this.frameLoader.preloadFrames();

      this.ngZone.runOutsideAngular(() => {

        this.scrollTriggerInstance = ScrollTrigger.create({

        trigger: this.heroOuter().nativeElement,
start: 'top top',
end: 'bottom center',
          scrub: true,

          onUpdate: self => {
            this.scrollService.setHeroProgress(self.progress);
          },

          onEnter: () =>
            this.scrollService.setNavbarSolid(false),

          onLeave: () =>
            this.scrollService.setNavbarSolid(true),

          onEnterBack: () =>
            this.scrollService.setNavbarSolid(false)

        });

      });

      gsap.to(this.taglineEl().nativeElement, {

        opacity: 0,

        scale: 0.85,

        y: -80,

        filter: 'blur(12px)',

        ease: 'none',

        scrollTrigger: {

          trigger: this.heroOuter().nativeElement,

          start: 'top top',

          end: '20% top',

          scrub: true

        }

      });

    });

  }

  getSectionProgress(index: number): number {

    const section = this.sections[index];

    const totalFrames = this.frameLoader.totalFrames;

    const currentFrame =
      this.heroProgress() * totalFrames + 1;

    if (currentFrame < section.startFrame) return 0;

    if (currentFrame > section.endFrame) return 1;

    return (
      (currentFrame - section.startFrame) /
      (section.endFrame - section.startFrame)
    );

  }

  ngOnDestroy(): void {

    this.scrollTriggerInstance?.kill();

    this.scrollService.stopInterpolation();

  }

}