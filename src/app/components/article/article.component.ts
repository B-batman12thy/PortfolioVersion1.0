import { Component, OnDestroy, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Article, ARTICLES } from '../../data/blog';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss']
})
export class ArticleComponent implements OnInit, OnDestroy {
  article?: Article;
  next?: Article;
  progress = 0;
  private subs: Subscription[] = [];
  private onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress = max > 0 ? window.scrollY / max : 0;
  };

  constructor(private route: ActivatedRoute, private title: Title, private i18n: TranslationService) {}

  ngOnInit(): void {
    const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
    this.subs.push(this.route.paramMap.subscribe(params => {
      const i = sorted.findIndex(a => a.slug === params.get('slug'));
      this.article = sorted[i];
      this.next = i >= 0 ? sorted[(i + 1) % sorted.length] : undefined;
      this.updateTitle();
    }));
    this.subs.push(this.i18n.currentLanguage$.subscribe(() => this.updateTitle()));
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
    window.removeEventListener('scroll', this.onScroll);
    this.title.setTitle('Djiby Thioub — Tech Lead & Senior Backend Engineer');
  }

  private updateTitle(): void {
    if (this.article) {
      this.title.setTitle(`${this.i18n.translate(this.article.title)} — Djiby Thioub`);
    }
  }
}
