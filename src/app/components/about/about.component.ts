import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { PROJECTS, STATS } from '../../data/content';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit, OnDestroy {
  @ViewChild('statement', { static: true }) statement!: ElementRef<HTMLElement>;

  readonly stats = STATS;
  /** Logos duplicated so the marquee loops seamlessly. */
  readonly loop = [...PROJECTS, ...PROJECTS].map(p => ({ title: p.title, image: p.image }));

  words: { text: string; bold: boolean }[] = [];
  lit = 0;
  private sub?: Subscription;

  constructor(private i18n: TranslationService) {}

  ngOnInit(): void {
    this.sub = this.i18n.currentLanguage$.subscribe(() => {
      // "**...**" marks the words highlighted in the accent colour
      let bold = false;
      this.words = this.i18n.translate('statement.text').split(' ').map(raw => {
        const opens = raw.startsWith('**');
        const closes = raw.endsWith('**') || /\*\*[^*]*$/.test(raw.slice(2));
        if (opens) { bold = true; }
        const word = { text: raw.replace(/\*\*/g, ''), bold };
        if (closes) { bold = false; }
        return word;
      });
      this.onScroll();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  /** Words light up progressively as the statement scrolls through the viewport. */
  @HostListener('window:scroll')
  onScroll(): void {
    const el = this.statement?.nativeElement;
    if (!el) { return; }
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(Math.max((vh * .85 - r.top) / (r.height * .7), 0), 1);
    this.lit = Math.round(progress * this.words.length);
  }
}
