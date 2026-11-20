import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';

/** Animates a number like "30+" from 0 when it scrolls into view. */
@Directive({ selector: '[countUp]' })
export class CountUpDirective implements AfterViewInit, OnDestroy {
  @Input() countUp = '';
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    const match = this.countUp.match(/^(\d+)(.*)$/);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!match || reduced || !('IntersectionObserver' in window)) {
      node.textContent = this.countUp;
      return;
    }

    const target = Number(match[1]);
    const suffix = match[2];
    node.textContent = `0${suffix}`;

    this.observer = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) { return; }
      this.observer?.disconnect();

      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        node.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) { this.frame = requestAnimationFrame(tick); }
      };
      this.frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
