import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'fr' | 'en';
export type Localized = { fr: string; en: string };

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly lang$ = new BehaviorSubject<Language>(this.initialLanguage());
  readonly currentLanguage$: Observable<Language> = this.lang$.asObservable();

  private readonly dict: Record<string, Localized> = {
    // Navigation
    'nav.about': { fr: 'À propos', en: 'About' },
    'nav.experience': { fr: 'Parcours', en: 'Experience' },
    'nav.work': { fr: 'Projets', en: 'Work' },
    'nav.contact': { fr: 'Contact', en: 'Contact' },

    // Hero
    'hero.status': { fr: 'Disponible pour de nouveaux projets', en: 'Available for new projects' },
    'hero.title': { fr: 'Ingénieur logiciel & Tech Lead', en: 'Software Engineer & Tech Lead' },
    'hero.intro': {
      fr: "Je conçois et développe des applications web et mobiles fiables, performantes et pensées pour leurs utilisateurs — de l'architecture jusqu'à la mise en production.",
      en: 'I design and build reliable, high-performance web and mobile applications with their users in mind — from architecture to production.'
    },
    'hero.cta': { fr: 'Me contacter', en: 'Get in touch' },
    'hero.cv': { fr: 'Télécharger le CV', en: 'Download résumé' },
    'hero.location': { fr: 'Dakar, Sénégal', en: 'Dakar, Senegal' },

    // About
    'about.label': { fr: 'À propos', en: 'About' },
    'about.p1': {
      fr: "Ingénieur backend senior et Tech Lead full-stack, j'accompagne startups et entreprises dans la conception de produits numériques : plateformes SaaS, back-offices, applications mobiles et intégrations d'entreprise.",
      en: 'Senior backend engineer and full-stack Tech Lead, I help startups and companies build digital products: SaaS platforms, back-offices, mobile apps and enterprise integrations.'
    },
    'about.p2': {
      fr: "Aujourd'hui Tech Lead chez Cuberfit, j'ai plus de 7 ans d'expérience sur Node.js, TypeScript, NestJS et PostgreSQL : API REST, modélisation de données, sécurité, paiements (Wave, Orange Money), traitements asynchrones et mise en production. J'attache une importance particulière à la qualité du code et à une collaboration claire avec les équipes produit.",
      en: "Currently Tech Lead at Cuberfit, I have 7+ years of experience with Node.js, TypeScript, NestJS and PostgreSQL: REST APIs, data modelling, security, payments (Wave, Orange Money), async processing and production support. I care deeply about code quality and clear collaboration with product teams."
    },
    'about.stat.years': { fr: "Années d'expérience", en: 'Years of experience' },
    'about.stat.projects': { fr: 'Projets livrés', en: 'Projects shipped' },
    'about.stat.clients': { fr: 'Clients accompagnés', en: 'Clients served' },

    // Experience
    'experience.label': { fr: 'Parcours', en: 'Experience' },
    'experience.more': { fr: 'Détails', en: 'Details' },
    'experience.less': { fr: 'Réduire', en: 'Less' },
    'experience.education': { fr: 'Formation', en: 'Education' },
    'experience.languages': { fr: 'Langues', en: 'Languages' },

    // Skills
    'skills.label': { fr: 'Compétences', en: 'Skills' },

    // Work
    'work.label': { fr: 'Projets choisis', en: 'Selected work' },
    'work.visit': { fr: 'Voir le site', en: 'Visit site' },
    'work.ongoing': { fr: 'En cours', en: 'Ongoing' },

    // Contact
    'contact.label': { fr: 'Contact', en: 'Contact' },
    'contact.title': { fr: 'Un projet en tête ? Parlons-en.', en: "Have a project in mind? Let's talk." },
    'contact.text': {
      fr: 'Je réponds généralement sous 24 heures. Le moyen le plus simple est de m’écrire par e-mail.',
      en: 'I usually reply within 24 hours. The easiest way to reach me is by email.'
    },
    'contact.email': { fr: 'E-mail', en: 'Email' },
    'contact.phone': { fr: 'Téléphone', en: 'Phone' },
    'contact.location': { fr: 'Localisation', en: 'Location' },
    'contact.elsewhere': { fr: 'Ailleurs', en: 'Elsewhere' },

    // Footer
    'footer.built': { fr: 'Conçu et développé avec Angular.', en: 'Designed and built with Angular.' },
    'footer.top': { fr: 'Haut de page', en: 'Back to top' }
  };

  getCurrentLanguage(): Language {
    return this.lang$.value;
  }

  setLanguage(lang: Language): void {
    this.lang$.next(lang);
    document.documentElement.lang = lang;
    try { localStorage.setItem('language', lang); } catch { /* ignore */ }
  }

  /** Accepts a dictionary key or an inline { fr, en } object. */
  translate(value: string | Localized): string {
    const lang = this.lang$.value;
    if (typeof value !== 'string') {
      return value[lang] ?? value.fr;
    }
    const entry = this.dict[value];
    return entry ? entry[lang] : value;
  }

  private initialLanguage(): Language {
    try {
      const saved = localStorage.getItem('language');
      if (saved === 'fr' || saved === 'en') { return saved; }
    } catch { /* ignore */ }
    return navigator.language?.startsWith('en') ? 'en' : 'fr';
  }
}
