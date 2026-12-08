import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'fr' | 'en';
export type Localized = { fr: string; en: string };

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly lang$ = new BehaviorSubject<Language>(this.initialLanguage());
  readonly currentLanguage$: Observable<Language> = this.lang$.asObservable();

  private readonly dict: Record<string, Localized> = {
    // Nav
    'nav.home': { fr: 'Accueil', en: 'Home' },
    'nav.work': { fr: 'Projets', en: 'Work' },
    'nav.journey': { fr: 'Parcours', en: 'Journey' },
    'nav.stack': { fr: 'Stack', en: 'Stack' },
    'nav.contact': { fr: 'Contact', en: 'Contact' },
    'nav.blog': { fr: 'Blog', en: 'Blog' },
    'nav.cta': { fr: 'Me contacter', en: 'Get in touch' },

    // Loader
    'loader.label': { fr: 'Chargement', en: 'Loading' },

    // Hero
    'hero.hi': { fr: 'Salut, moi c’est Djiby', en: 'Hi, I’m Djiby' },
    'hero.lead': { fr: 'Je conçois et construis des **produits SaaS**', en: 'I design and build **SaaS products**' },
    'hero.text': {
      fr: 'Des plateformes web et mobiles fiables, de l’architecture backend jusqu’à la mise en production.',
      en: 'Reliable web and mobile platforms, from backend architecture all the way to production.'
    },
    'hero.focus': { fr: 'Node.js · TypeScript · NestJS · PostgreSQL', en: 'Node.js · TypeScript · NestJS · PostgreSQL' },
    'hero.about': { fr: 'Mon parcours', en: 'My journey' },
    'hero.work': { fr: 'Voir mes projets', en: 'See my work' },
    'hero.based': { fr: 'Basé à Dakar, Sénégal', en: 'Based in Dakar, Senegal' },

    // Clients
    'clients.label': { fr: 'Ils m’ont fait confiance', en: 'Trusted by' },

    // Statement
    'statement.text': {
      fr: 'Je conçois des **systèmes backend robustes** et des produits web et mobiles qui **tiennent en production** — de l’architecture des données jusqu’à la livraison.',
      en: 'I design **robust backend systems** and web and mobile products that **hold up in production** — from data architecture all the way to delivery.'
    },
    'stat.years': { fr: 'Années d’expérience', en: 'Years of experience' },
    'stat.projects': { fr: 'Projets livrés', en: 'Projects shipped' },
    'stat.clients': { fr: 'Clients accompagnés', en: 'Clients served' },

    // Work
    'work.title': { fr: 'Projets.', en: 'Works.' },
    'work.all': { fr: 'Tous', en: 'All' },
    'work.role': { fr: 'Rôle', en: 'Role' },
    'work.year': { fr: 'Année', en: 'Year' },
    'work.visit': { fr: 'Voir le site', en: 'Visit site' },
    'work.ongoing': { fr: 'En cours', en: 'Ongoing' },

    // Journey
    'journey.title': { fr: 'Parcours.', en: 'Journey.' },
    'journey.present': { fr: 'Aujourd’hui', en: 'Now' },
    'journey.education': { fr: 'Formation', en: 'Education' },
    'journey.languages': { fr: 'Langues', en: 'Languages' },

    // Stack
    'stack.title': { fr: 'Stack.', en: 'Stack.' },

    // Contact
    'contact.title': { fr: 'Travaillons ensemble.', en: 'Let’s work together.' },
    'contact.text': {
      fr: 'Un projet SaaS, une API à concevoir ou une équipe à renforcer ? Écrivez-moi, je réponds **sous 24 h**.',
      en: 'A SaaS project, an API to design or a team to strengthen? Drop me a line, I reply **within 24h**.'
    },
    'contact.phone': { fr: 'Téléphone', en: 'Phone' },
    'contact.location': { fr: 'Localisation', en: 'Location' },
    'contact.location.value': { fr: 'Dakar, Sénégal', en: 'Dakar, Senegal' },
    'contact.social': { fr: 'Réseaux', en: 'Social' },
    'contact.cv': { fr: 'Télécharger le CV', en: 'Download résumé' },
    // Blog
    'blog.title': { fr: 'Blog.', en: 'Blog.' },
    'blog.home.title': { fr: 'Articles.', en: 'Writing.' },
    'blog.intro': {
      fr: 'Backend, architecture SaaS, paiements mobiles et AI engineering : je partage ce que j’apprends en construisant des **produits en production**.',
      en: 'Backend, SaaS architecture, mobile payments and AI engineering: I share what I learn building **products in production**.'
    },
    'blog.all': { fr: 'Tous les articles', en: 'All articles' },
    'blog.read': { fr: 'min de lecture', en: 'min read' },
    'blog.upcoming': { fr: 'À venir', en: 'Coming soon' },
    'blog.back': { fr: 'Retour au blog', en: 'Back to blog' },
    'blog.next': { fr: 'Article suivant', en: 'Next article' },
    'blog.notfound': { fr: 'Article introuvable.', en: 'Article not found.' },
    'creator.title': { fr: 'Aussi en vidéo.', en: 'Also on video.' },
    'creator.text': {
      fr: 'Des vidéos courtes sur le dev backend et l’AI engineering — dont la série AI Engineering 101, un concept par vidéo.',
      en: 'Short videos on backend dev and AI engineering — including the AI Engineering 101 series, one concept per video.'
    },
    'creator.youtube': { fr: 'S’abonner sur YouTube', en: 'Subscribe on YouTube' },
    'creator.tiktok': { fr: 'Suivre sur TikTok', en: 'Follow on TikTok' },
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
