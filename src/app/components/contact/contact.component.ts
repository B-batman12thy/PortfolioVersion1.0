import { Component } from '@angular/core';
import { PROFILE } from '../../data/content';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();

  toTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
