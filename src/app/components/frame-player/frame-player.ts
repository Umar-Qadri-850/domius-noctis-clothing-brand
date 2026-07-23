import {
  Component,
  ChangeDetectionStrategy,
  viewChild,
  ElementRef,
  afterNextRender,
  OnDestroy,
  NgZone,
  inject
} from '@angular/core';

import { ScrollService } from '../../services/scroll.service';
import { FrameLoaderService } from '../../services/frame-loader.service';

@Component({
  selector: 'app-frame-player',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <canvas
      #frameCanvas
      class="fixed inset-0 w-full h-full pointer-events-none select-none"
    ></canvas>
  `,
  styles: [`
    :host {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
    }

    canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
  `]
})
export class FramePlayerComponent implements OnDestroy {

  private readonly canvasRef =
    viewChild.required<ElementRef<HTMLCanvasElement>>('frameCanvas');

  private readonly scrollService = inject(ScrollService);
  private readonly frameLoader = inject(FrameLoaderService);
  private readonly ngZone = inject(NgZone);

  private rafId: number | null = null;
  private lastRenderedFrame = -1;

  constructor() {
    afterNextRender(() => {
      this.resizeCanvas();

      window.addEventListener('resize', this.resizeCanvas);

      this.ngZone.runOutsideAngular(() => {
        this.renderLoop();
      });
    });
  }

  private resizeCanvas = () => {
    const canvas = this.canvasRef().nativeElement;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    this.lastRenderedFrame = -1;
  };

  private renderLoop = () => {

    const frame = this.scrollService.currentFrame();

    if (frame !== this.lastRenderedFrame) {

      const img = this.frameLoader.getFrame(frame);

      if (img && img.complete) {

        const canvas = this.canvasRef().nativeElement;
        const ctx = canvas.getContext('2d');

        if (ctx) {

          const cw = canvas.width;
          const ch = canvas.height;

          const iw = img.naturalWidth;
          const ih = img.naturalHeight;

          ctx.clearRect(0, 0, cw, ch);

          // Object-cover scaling
          const scale = Math.max(cw / iw, ch / ih);

          const drawWidth = iw * scale;
          const drawHeight = ih * scale;

          const x = (cw - drawWidth) / 2;
          const y = (ch - drawHeight) / 2;

          ctx.drawImage(
            img,
            x,
            y,
            drawWidth,
            drawHeight
          );

          this.lastRenderedFrame = frame;
        }
      }
    }

    this.rafId = requestAnimationFrame(this.renderLoop);
  };

  ngOnDestroy(): void {

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }

    window.removeEventListener('resize', this.resizeCanvas);
  }
}