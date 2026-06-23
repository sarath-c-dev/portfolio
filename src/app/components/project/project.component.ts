import { Component, computed, signal } from '@angular/core';
import { PORTFOLIO, ProjectItem } from '../../data/portfolio.data';

type ProjectFilter = 'all' | 'professional' | 'personal';

@Component({
  selector: 'app-project',
  standalone: true,
  templateUrl: './project.component.html',
  styleUrl: './project.component.css',
})
export class ProjectComponent {
  readonly filters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'professional', label: 'Professional' },
    { id: 'personal', label: 'Personal' },
  ];

  readonly activeFilter = signal<ProjectFilter>('all');

  readonly allProjects: ProjectItem[] = [
    ...PORTFOLIO.projects.professional,
    ...PORTFOLIO.projects.personal,
  ];

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.allProjects;
    }
    return this.allProjects.filter((p) => p.category === filter);
  });

  setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }
}
