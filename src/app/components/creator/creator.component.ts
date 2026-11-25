import { Component } from '@angular/core';
import { PROFILE } from '../../data/content';

@Component({
  selector: 'app-creator',
  templateUrl: './creator.component.html',
  styleUrls: ['./creator.component.scss']
})
export class CreatorComponent {
  readonly profile = PROFILE;
}
