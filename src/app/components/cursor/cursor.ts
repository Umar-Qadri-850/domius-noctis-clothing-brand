import { Component, ChangeDetectionStrategy, inject, ElementRef, viewChild, afterNextRender, OnDestroy } from '@angular/core';
import { CursorService } from '../../services/cursor.service';

@Component({
  selector: 'app-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (showCursor) {
      <div #ring class="cursor-ring"></div>
      <div #dot class="cursor-dot"></div>
    }
  `,
  styles: [`
    .cursor-dot {
      width: 8px;
      height: 8px;
      background-color: #D4AF37;
      border-radius: 50%;
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 9998;
      will-change: transform;
    }
    .cursor-ring {
      width: 40px;
      height: 40px;
      border: 2px solid rgba(212, 175, 55, 0.4);
      border-radius: 50%;
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 9998;
      transition: opacity 0.3s ease;
      will-change: transform;
    }
  `]
})
export class CursorComponent implements OnDestroy {
  readonly cursor = inject(CursorService);

  private readonly dotRef = viewChild<ElementRef<HTMLElement>>('dot');
  private readonly ringRef = viewChild<ElementRef<HTMLElement>>('ring');

  showCursor = false;
  private rafId: number | undefined;
  private currentScale = 1;

  constructor() {
    if (typeof window !== 'undefined') {
      this.showCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }

    if (this.showCursor) {
      afterNextRender(() => {
        this.cursor.init();
        this.loop();
      });
    }
  }

  private loop = (): void => {
    const dotEl = this.dotRef()?.nativeElement;
    const ringEl = this.ringRef()?.nativeElement;

    if (dotEl && this.cursor.isVisible) {
      const dx = this.cursor.dotX;
      const dy = this.cursor.dotY;
      dotEl.style.transform = 'translate(calc(' + dx + 'px - 50%), calc(' + dy + 'px - 50%))';
    }

    if (ringEl && this.cursor.isVisible) {
      const targetScale = this.cursor.isHovering ? 1.5 : 1;
      this.currentScale += (targetScale - this.currentScale) * 0.15;
      const rx = this.cursor.ringX;
      const ry = this.cursor.ringY;
      ringEl.style.transform = 'translate(calc(' + rx + 'px - 50%), calc(' + ry + 'px - 50%)) scale(' + this.currentScale + ')';
      ringEl.style.opacity = this.cursor.isHovering ? '0.5' : '1';
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  ngOnDestroy(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    if (this.showCursor) {
      this.cursor.destroy();
    }
  }
}
