import { Component } from '@angular/core';
import { EDUCATION, EXPERIENCES } from '../../data/content';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCES;
  readonly education = EDUCATION;
  readonly fullTime = { fr: 'Temps plein', en: 'Full-time' };
  open: number | null = null;

  toggle(i: number): void {
    this.open = this.open === i ? null : i;
  }
}
