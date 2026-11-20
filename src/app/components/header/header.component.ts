import { Component, HostListener } from '@angular/core';
import { Language, TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  readonly links = [
    { id: 'about', key: 'nav.about' },
    { id: 'experience', key: 'nav.experience' },
    { id: 'work', key: 'nav.work' },
    { id: 'contact', key: 'nav.contact' }
  ];

  scrolled = false;
  progress = 0;
  active = '';
  spin = false;
  dark = document.documentElement.classList.contains('dark');

  constructor(private i18n: TranslationService) {}

  get lang(): Language {
    return this.i18n.getCurrentLanguage();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled = y > 8;
    this.progress = max > 0 ? Math.min(y / max, 1) : 0;

    // Highlight the section currently in view
    const probe = y + window.innerHeight * 0.35;
    this.active = '';
    for (const { id } of this.links) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= probe) { this.active = id; }
    }
  }

  go(id: string, event: Event): void {
    event.preventDefault();
    if (id === 'top') {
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
