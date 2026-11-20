import { Component } from '@angular/core';
import { STATS } from '../../data/content';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  readonly stats = STATS;
}
