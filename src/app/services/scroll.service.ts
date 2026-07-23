import { Injectable, signal, NgZone, inject, OnDestroy } from '@angular/core';
import { FRAMES_CONFIG } from '../config/frames.config';
import { FEATURE_SECTIONS } from '../models/feature-section.model';

/**
 * Tracks scroll position within the hero section and provides
 * smoothly-interpolated frame indices via Angular Signals.
 *
 * Uses requestAnimationFrame + lerp for buttery 120fps animation.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService implements OnDestroy {
  private readonly ngZone = inject(NgZone);

  private readonly _heroProgress = signal(0);
  private readonly _currentFrame = signal(0);
  private readonly _activeSection = signal(-1);
  private readonly _navbarSolid = signal(false);

  /** Normalized hero scroll progress 0 → 1 */
  readonly heroProgress = this._heroProgress.asReadonly();
  /** Current interpolated frame index (0-based) */
  readonly currentFrame = this._currentFrame.asReadonly();
  /** Index of active feature section (-1 = none) */
  readonly activeSection = this._activeSection.asReadonly();
  /** Whether navbar should be solid (past first viewport) */
  readonly navbarSolid = this._navbarSolid.asReadonly();

  private targetFrame = 0;
  private displayFrame = 0;
  private rafId = 0;
  private running = false;

  /** Called by HeroComponent to set raw scroll progress */
  setHeroProgress(progress: number): void {
    this._heroProgress.set(progress);
    this.targetFrame = progress * (FRAMES_CONFIG.totalFrames - 1);

    // Determine which section is active
    const currentFrameNum = Math.round(this.targetFrame) + 1; // 1-based
    let sectionIdx = -1;
    for (let i = 0; i < FEATURE_SECTIONS.length; i++) {
      const s = FEATURE_SECTIONS[i];
      if (currentFrameNum >= s.startFrame && currentFrameNum <= s.endFrame) {
        sectionIdx = i;
        break;
      }
    }
    this._activeSection.set(sectionIdx);
  }

  /** Called by NavbarComponent or app to update navbar state */
  setNavbarSolid(solid: boolean): void {
    this._navbarSolid.set(solid);
  }

  /** Start the lerp animation loop (call once) */
  startInterpolation(): void {
    if (this.running) return;
    this.running = true;

    this.ngZone.runOutsideAngular(() => {
      const animate = () => {
        // Lerp factor — higher = snappier, lower = smoother
        const lerpFactor = 0.08;
        this.displayFrame += (this.targetFrame - this.displayFrame) * lerpFactor;

        const rounded = Math.round(this.displayFrame);
        if (rounded !== this._currentFrame()) {
          this._currentFrame.set(rounded);
        }

        this.rafId = requestAnimationFrame(animate);
      };
      this.rafId = requestAnimationFrame(animate);
    });
  }

  /** Stop the animation loop */
  stopInterpolation(): void {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  ngOnDestroy(): void {
    this.stopInterpolation();
  }
}
