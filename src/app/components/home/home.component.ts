import { AfterViewInit, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-home',
  template: `
    <app-hero [ready]="(ui.ready$ | async) || false"></app-hero>
    <app-about></app-about>
    <app-projects></app-projects>
    <app-experience></app-experience>
    <app-skills></app-skills>
    <app-blog-preview></app-blog-preview>
  `
})
export class HomeComponent implements AfterViewInit {
  constructor(public ui: UiService, private route: ActivatedRoute) {}

  /** Coming back from the blog with #section: scroll once the layout has settled. */
  ngAfterViewInit(): void {
    const id = this.route.snapshot.fragment;
    if (!id) { return; }
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 120);
  }
}
