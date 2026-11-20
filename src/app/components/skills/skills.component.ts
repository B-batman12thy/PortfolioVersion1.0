import { Component } from '@angular/core';
import { SKILLS } from '../../data/content';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  readonly skills = SKILLS;
}
