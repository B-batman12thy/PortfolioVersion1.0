import { Component, NgZone, OnDestroy } from '@angular/core';
import { CATEGORIES, Category, Project, PROJECTS } from '../../data/content';

type Filter = Category | 'all';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnDestroy {
  readonly categories = CATEGORIES;
  readonly projects = PROJECTS;
  filter: Filter = 'all';
  visible: Project[] = PROJECTS;
  switching = false;

  active: Project | null = null;
  previewTransform = 'translate3d(-9999px, -9999px, 0)';

  // Cursor target vs. eased preview position
  private tx = 0; private ty = 0; private x = 0; private y = 0;
  private raf = 0;

  constructor(private zone: NgZone) {}

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
  }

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

  hover(p: Project | null): void {
    if (p && !this.active) {
      // start the preview where the cursor is, without easing in from far away
      this.x = this.tx; this.y = this.ty;
    }
    this.active = p;
    if (p) { this.loop(); }
  }

  move(e: MouseEvent): void {
    this.tx = e.clientX;
    this.ty = e.clientY;
  }

  /** Smoothly eases the preview towards the cursor. */
  private loop(): void {
    cancelAnimationFrame(this.raf);
    this.zone.runOutsideAngular(() => {
      const step = () => {
        this.x += (this.tx - this.x) * 0.16;
        this.y += (this.ty - this.y) * 0.16;
        const el = document.querySelector<HTMLElement>('.preview');
        if (el) { el.style.transform = `translate3d(${this.x + 28}px, ${this.y - 110}px, 0)`; }
        if (this.active) { this.raf = requestAnimationFrame(step); }
      };
      this.raf = requestAnimationFrame(step);
    });
  }

  trackTitle = (_: number, p: Project) => p.title;
}
