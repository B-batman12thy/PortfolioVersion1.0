import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { PROFILE, ROLES } from '../../data/content';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
  @Input() ready = false;
  @ViewChild('avatar') avatar?: ElementRef<HTMLElement>;

  readonly profile = PROFILE;
  /** Optional dark-mode avatar (src/assets/avatar-dark.png); hidden automatically if the file is missing. */
  hasDark = true;
  words: string[] = [];
  private index = 0;
  private timer?: ReturnType<typeof setInterval>;
  private sub?: Subscription;
  private key = 0;

  constructor(private i18n: TranslationService) {}

  ngOnInit(): void {
    this.sub = this.i18n.currentLanguage$.subscribe(() => this.render());
    this.timer = setInterval(() => {
      this.index = (this.index + 1) % ROLES.length;
      this.render();
    }, 3200);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    this.sub?.unsubscribe();
  }

  /** Split role into words; a new key forces re-creation so the animation replays. */
  private render(): void {
    this.key++;
    this.words = this.i18n.translate(ROLES[this.index]).split(' ').map(w => w);
  }

  trackWord = (i: number, w: string) => `${this.key}-${i}-${w}`;

  scrollTo(id: string, event: Event): void {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  tilt(e: MouseEvent): void {
    const el = this.avatar?.nativeElement;
    if (!el) { return; }
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  }

  resetTilt(): void {
    if (this.avatar) { this.avatar.nativeElement.style.transform = ''; }
  }
}
