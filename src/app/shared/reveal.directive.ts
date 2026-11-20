import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';

/**
 * Fades/slides an element in when it enters the viewport.
 * Usage: <div reveal [revealDelay]="i * 80"></div>
 * Elements with the `section` class get a self-drawing top divider instead.
 */
@Directive({ selector: '[reveal]' })
export class RevealDirective implements AfterViewInit, OnDestroy {
  @Input() revealDelay = 0;
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    const isSection = node.classList.contains('section');
    const done = isSection ? 'drawn' : 'in';

    if (!isSection) {
      node.classList.add('reveal');
      node.style.setProperty('--d', `${this.revealDelay}ms`);
    }

    if (!('IntersectionObserver' in window)) {
      node.classList.add(done);
      return;
    }

    this.observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        node.classList.add(done);
        this.observer?.disconnect();
      }
    }, { threshold: isSection ? 0 : 0.15, rootMargin: '0px 0px -40px 0px' });

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
