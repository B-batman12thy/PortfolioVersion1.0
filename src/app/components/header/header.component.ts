import { Component, HostListener } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Language, TranslationService } from '../../services/translation.service';

const icon = (d: string) =>
  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  readonly links: { id: string; key: string; icon: SafeHtml }[];

  private readonly linkDefs = [
    { id: 'home', key: 'nav.home', icon: icon('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>') },
    { id: 'work', key: 'nav.work', icon: icon('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>') },
    { id: 'journey', key: 'nav.journey', icon: icon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>') },
    { id: 'stack', key: 'nav.stack', icon: icon('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>') },
    { id: 'blog', key: 'nav.blog', icon: icon('<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5M8 8h4"/>') }
  ];

  /** Section anchors on the home page (side rail + scroll-spy). */
  readonly sections = ['home', 'work', 'journey', 'stack', 'blog'];
  private onBlog = false;

  compact = false;
  active = 'home';
  spin = false;
  dark = document.documentElement.classList.contains('dark');

  constructor(private i18n: TranslationService, sanitizer: DomSanitizer, private router: Router) {
    // Static, trusted SVG markup defined above.
    this.links = this.linkDefs.map(l => ({ ...l, icon: sanitizer.bypassSecurityTrustHtml(l.icon) }));
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      this.onBlog = this.router.url.startsWith('/blog');
      if (this.onBlog) { this.active = 'blog'; } else { setTimeout(() => this.onScroll()); }
    });
  }

  get isHome(): boolean {
    return !this.onBlog;
  }

  get lang(): Language {
    return this.i18n.getCurrentLanguage();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const y = window.scrollY;
    this.compact = y < 40;
    if (this.onBlog) { return; }
    const probe = y + window.innerHeight * 0.4;
    this.active = 'home';
    for (const id of [...this.sections, 'contact']) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= probe) { this.active = id; }
    }
  }

  go(id: string, event: Event): void {
    event.preventDefault();
    if (id === 'blog' && (this.onBlog || !(event.currentTarget as HTMLElement)?.closest('.rail'))) {
      this.router.navigateByUrl('/blog');
      return;
    }
    if (this.onBlog && id !== 'contact') {
      this.router.navigate(['/'], id === 'home' ? {} : { fragment: id });
      return;
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  toggleLanguage(): void {
    this.i18n.setLanguage(this.lang === 'fr' ? 'en' : 'fr');
  }

  toggleTheme(): void {
    this.dark = !this.dark;
    this.spin = true;
    setTimeout(() => (this.spin = false), 500);
    document.documentElement.classList.toggle('dark', this.dark);
    try { localStorage.setItem('theme', this.dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }
}
