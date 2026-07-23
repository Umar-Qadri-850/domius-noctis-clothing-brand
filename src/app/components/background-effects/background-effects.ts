import { Component, ChangeDetectionStrategy, viewChild, ElementRef, afterNextRender, OnDestroy, NgZone, inject } from '@angular/core';

@Component({
  selector: 'app-background-effects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <!-- Smoke Effects -->
      <div class="absolute inset-0 smoke-bg">
        <div class="smoke-1"></div>
        <div class="smoke-2"></div>
        <div class="smoke-3"></div>
      </div>

      <!-- Canvas Particles -->
      <canvas #particlesCanvas class="absolute inset-0 w-full h-full"></canvas>

      <!-- Overlays -->
      <div class="noise-overlay"></div>
      <div class="vignette-overlay"></div>
    </div>
  `,
  styles: [`
    .smoke-bg {
      filter: blur(60px);
    }
    .smoke-1, .smoke-2, .smoke-3 {
      position: absolute;
      width: 150vw;
      height: 150vh;
      border-radius: 50%;
      animation: smokeAnim 25s alternate infinite ease-in-out;
    }
    .smoke-1 {
      top: -25%; left: -25%;
      background: radial-gradient(circle, rgba(212,175,55,0.03) 0%, transparent 70%);
      animation-delay: 0s;
    }
    .smoke-2 {
      top: 10%; right: -30%;
      background: radial-gradient(circle, rgba(184,134,11,0.02) 0%, transparent 70%);
      animation-delay: -7s;
    }
    .smoke-3 {
      bottom: -40%; left: 10%;
      background: radial-gradient(circle, rgba(255,255,255,0.015) 0%, transparent 60%);
      animation-delay: -14s;
    }
    @keyframes smokeAnim {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(3%, 3%) scale(1.08); }
    }
  `]
})
export class BackgroundEffectsComponent implements OnDestroy {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('particlesCanvas');
  private readonly ngZone = inject(NgZone);
  private rafId: number | null = null;
  private particles: Array<{x: number; y: number; size: number; speed: number; opacity: number}> = [];

  constructor() {
    afterNextRender(() => {
      this.initParticles();
      this.ngZone.runOutsideAngular(() => {
        this.animate();
      });
    });
  }

  private initParticles(): void {
    const canvas = this.canvasRef().nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.2 + 0.1,
        opacity: Math.random() * 0.15 + 0.05
      });
    }

    window.addEventListener('resize', this.onResize);
  }

  private onResize = (): void => {
    const canvas = this.canvasRef().nativeElement;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  };

  private animate = (): void => {
    const canvas = this.canvasRef().nativeElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of this.particles) {
      p.y -= p.speed;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }

      ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    this.rafId = requestAnimationFrame(this.animate);
  };

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    window.removeEventListener('resize', this.onResize);
  }
}
