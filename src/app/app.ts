import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  afterNextRender,
  OnDestroy,
  NgZone
} from '@angular/core';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { NavbarComponent } from './components/navbar/navbar';
import { PreloaderComponent } from './components/preloader/preloader';
import { CursorComponent } from './components/cursor/cursor';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { CollectionsComponent } from './components/collections/collections';
//import { JournalComponent } from './components/journal/journal';
import { FooterComponent } from './components/footer/footer';
import { FramePlayerComponent } from './components/frame-player/frame-player';
import { BackgroundEffectsComponent } from './components/background-effects/background-effects';

import { FrameLoaderService } from './services/frame-loader.service';
import { ScrollService } from './services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    PreloaderComponent,
    CursorComponent,
    FramePlayerComponent,
    BackgroundEffectsComponent,
    HeroComponent,
    CollectionsComponent,
    AboutComponent,
    //JournalComponent,
    FooterComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {

  private readonly frameLoader = inject(FrameLoaderService);
  private readonly scrollService = inject(ScrollService);
  private readonly ngZone = inject(NgZone);

  readonly preloaderVisible = signal(true);

  private pageScrollTrigger: ScrollTrigger | null = null;

  constructor() {

    afterNextRender(async () => {

      gsap.registerPlugin(ScrollTrigger);

      // Start frame interpolation once for the entire app
      this.scrollService.startInterpolation();

      // Preload all frames
      await this.frameLoader.preloadFrames();

      // Hide preloader
      setTimeout(() => {
        this.preloaderVisible.set(false);
      }, 400);

      // Global page scroll controller
      this.ngZone.runOutsideAngular(() => {

        this.pageScrollTrigger = ScrollTrigger.create({

          trigger: document.documentElement,

          start: 'top top',

          end: 'bottom bottom',

          scrub: true,

          onUpdate: (self) => {

            this.scrollService.setHeroProgress(self.progress);

          }

        });

      });

    });

  }

  ngOnDestroy(): void {

    this.pageScrollTrigger?.kill();

    this.scrollService.stopInterpolation();

  }

}