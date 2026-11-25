import { Component } from '@angular/core';
import { ARTICLES } from '../../data/blog';

@Component({
  selector: 'app-blog-preview',
  templateUrl: './blog-preview.component.html',
  styleUrls: ['../blog-list/blog-list.component.scss']
})
export class BlogPreviewComponent {
  readonly articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
}
