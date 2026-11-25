import { Component } from '@angular/core';
import { CATEGORIES, Category, Project, PROJECTS } from '../../data/content';

type Filter = Category | 'all';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  readonly categories = CATEGORIES;
  filter: Filter = 'all';
  visible: Project[] = PROJECTS;
  switching = false;

  count(id: Filter): number {
    return id === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.category === id).length;
  }

  categoryLabel(id: Category) {
    return CATEGORIES.find(c => c.id === id)!.label;
  }

  setFilter(id: Filter): void {
    if (id === this.filter) { return; }
    this.filter = id;
    this.switching = true;
    setTimeout(() => {
      this.visible = id === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === id);
      this.switching = false;
    }, 250);
  }

  trackTitle = (_: number, p: Project) => p.title;
}
