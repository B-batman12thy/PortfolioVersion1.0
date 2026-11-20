import { Component } from '@angular/core';
import { PROFILE } from './data/content';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  readonly year = new Date().getFullYear();
  readonly name = PROFILE.name;

  toTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
