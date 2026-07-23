import { Injectable, NgZone, inject, OnDestroy } from '@angular/core';

/**
 * Manages custom cursor state: position, hover detection, interpolation.
 * Runs entirely outside Angular zone for zero change-detection overhead.
 */
@Injectable({ providedIn: 'root' })
export class CursorService implements OnDestroy {
  private readonly ngZone = inject(NgZone);

  /** Raw mouse position */
  mouseX = 0;
  mouseY = 0;

  /** Interpolated dot position (fast lerp) */
  dotX = 0;
  dotY = 0;

  /** Interpolated ring position (slow lerp — trailing) */
  ringX = 0;
  ringY = 0;

  /** Whether hovering an interactive element */
  isHovering = false;

  /** Whether cursor is visible (enters viewport) */
  isVisible = false;

  private rafId = 0;
  private running = false;
  private mouseMoveHandler: ((e: MouseEvent) => void) | null = null;
  private mouseOverHandler: ((e: MouseEvent) => void) | null = null;
  private mouseEnterHandler: (() => void) | null = null;
  private mouseLeaveHandler: (() => void) | null = null;

  /**
   * Initialize event listeners and animation loop.
   * Should only be called on devices with fine pointer (not touch).
   */
  init(): void {
    if (this.running) return;

    this.ngZone.runOutsideAngular(() => {
      this.mouseMoveHandler = (e: MouseEvent) => {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
      };

      this.mouseOverHandler = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        this.isHovering = target.closest('a, button, [data-cursor-hover], input, textarea, select') !== null;
      };

      this.mouseEnterHandler = () => { this.isVisible = true; };
      this.mouseLeaveHandler = () => { this.isVisible = false; };

      document.addEventListener('mousemove', this.mouseMoveHandler, { passive: true });
      document.addEventListener('mouseover', this.mouseOverHandler, { passive: true });
      document.addEventListener('mouseenter', this.mouseEnterHandler);
      document.addEventListener('mouseleave', this.mouseLeaveHandler);

      this.running = true;
      this.animate();
    });
  }

  private animate = (): void => {
    // Dot: fast follow
    this.dotX += (this.mouseX - this.dotX) * 0.2;
    this.dotY += (this.mouseY - this.dotY) * 0.2;

    // Ring: slow trailing follow
    this.ringX += (this.mouseX - this.ringX) * 0.08;
    this.ringY += (this.mouseY - this.ringY) * 0.08;

    this.rafId = requestAnimationFrame(this.animate);
  };

  destroy(): void {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.mouseMoveHandler) document.removeEventListener('mousemove', this.mouseMoveHandler);
    if (this.mouseOverHandler) document.removeEventListener('mouseover', this.mouseOverHandler);
    if (this.mouseEnterHandler) document.removeEventListener('mouseenter', this.mouseEnterHandler);
    if (this.mouseLeaveHandler) document.removeEventListener('mouseleave', this.mouseLeaveHandler);
  }

  ngOnDestroy(): void {
    this.destroy();
  }
}
