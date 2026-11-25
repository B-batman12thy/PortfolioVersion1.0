import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ARTICLES, UPCOMING } from '../../data/blog';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss']
})
export class BlogListComponent implements OnInit {
  readonly articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  readonly upcoming = UPCOMING;
  readonly tags = ['all', ...Array.from(new Set(ARTICLES.flatMap(a => a.tags)))];
  tag = 'all';

  constructor(private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Blog — Djiby Thioub');
  }

  get visible() {
    return this.tag === 'all' ? this.articles : this.articles.filter(a => a.tags.includes(this.tag));
  }
}
