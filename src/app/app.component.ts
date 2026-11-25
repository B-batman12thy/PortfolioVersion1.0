import { UiService } from './services/ui.service';
import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';

interface Star { x: number; y: number; r: number; a: number; s: number; v: number; }

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('stars') starsRef!: ElementRef<HTMLCanvasElement>;

  loading = true;
  leaving = false;
  progress = 0;

  private raf = 0;
  private stars: Star[] = [];
  private onResize = () => this.resize();

  constructor(private zone: NgZone, private ui: UiService) {}

  get progressLabel(): string {
    return String(Math.round(this.progress)).padStart(3, '0');
  }

  ngOnInit(): void {
    document.body.classList.add('loading');
    const start = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      this.progress = (1 - Math.pow(1 - t, 3)) * 100;
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          this.leaving = true;
          this.ui.ready$.next(true);
          document.body.classList.remove('loading');
          setTimeout(() => (this.loading = false), 900);
        }, 250);
      }
    };
    requestAnimationFrame(tick);
  }

  ngAfterViewInit(): void {
    this.resize();
    window.addEventListener('resize', this.onResize);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.zone.runOutsideAngular(() => this.draw());
    } else {
      this.draw(true);
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
  }

  /** Twinkling starfield with a slight parallax on scroll. */
  private resize(): void {
    const c = this.starsRef.nativeElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = window.innerWidth * dpr;
    c.height = window.innerHeight * dpr;
    c.getContext('2d')!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.round((window.innerWidth * window.innerHeight) / 9000);
    this.stars = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.3 + .3,
      a: Math.random(),
      s: Math.random() * .015 + .004,
      v: Math.random() * .4 + .1
    }));
  }

  private draw(once = false): void {
    const c = this.starsRef.nativeElement;
    const ctx = c.getContext('2d')!;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rgb = getComputedStyle(document.documentElement).getPropertyValue('--star').trim() || '255,255,255';
    const scroll = window.scrollY;

    ctx.clearRect(0, 0, w, h);
    for (const st of this.stars) {
      st.a += st.s;
      const alpha = (Math.sin(st.a) + 1) / 2 * .7 + .1;
      const y = ((st.y - scroll * st.v) % h + h) % h;
      ctx.beginPath();
      ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
      ctx.fill();
    }
    if (!once) { this.raf = requestAnimationFrame(() => this.draw()); }
  }
}
