import { Injectable, signal } from '@angular/core';
import { FRAMES_CONFIG } from '../config/frames.config';

/**
 * Preloads and caches all animation frames as HTMLImageElement objects.
 * Uses batch loading with progress tracking via Angular Signals.
 */
@Injectable({ providedIn: 'root' })
export class FrameLoaderService {
  private frames: HTMLImageElement[] = [];
  private readonly _progress = signal(0);
  private readonly _loaded = signal(false);

  /** Loading progress from 0 to 1 */
  readonly progress = this._progress.asReadonly();
  /** Whether all frames have finished loading */
  readonly loaded = this._loaded.asReadonly();

  /**
   * Preload all frames into memory.
   * Resolves when every frame is loaded (or errored).
   */
  preloadFrames(): Promise<void> {
    return new Promise((resolve) => {
      const total = FRAMES_CONFIG.totalFrames;
      let loadedCount = 0;

      this.frames = new Array(total);

      for (let i = 0; i < total; i++) {
        const img = new Image();
        img.src = FRAMES_CONFIG.getFrameUrl(i + 1); // 1-based

        const onComplete = () => {
          loadedCount++;
          this._progress.set(loadedCount / total);

          if (loadedCount >= total) {
            this._loaded.set(true);
            resolve();
          }
        };

        img.onload = onComplete;
        img.onerror = onComplete; // Don't block on broken frames
        this.frames[i] = img;
      }
    });
  }

  /**
   * Get a preloaded frame by 0-based index.
   */
  getFrame(index: number): HTMLImageElement | null {
    const clamped = Math.max(0, Math.min(index, this.frames.length - 1));
    return this.frames[clamped] ?? null;
  }

  /** Total number of frames */
  get totalFrames(): number {
    return FRAMES_CONFIG.totalFrames;
  }
}
