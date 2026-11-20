import { Component } from '@angular/core';
import { PROFILE } from '../../data/content';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  readonly profile = PROFILE;
}
