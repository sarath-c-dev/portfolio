import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AboutMeComponent } from './components/about-me/about-me.component';
import { ContactComponent } from './components/contact/contact.component';
import { ProjectComponent } from './components/project/project.component';
import { ResumeComponent } from './components/resume/resume.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'aboutme', pathMatch: 'full' },
      { path: 'aboutme', component: AboutMeComponent, data: { animation: 'about' } },
      { path: 'resume', component: ResumeComponent, data: { animation: 'resume' } },
      { path: 'project', component: ProjectComponent, data: { animation: 'project' } },
      { path: 'contact', component: ContactComponent, data: { animation: 'contact' } },
      { path: '**', redirectTo: 'aboutme' },
    ],
  },
];
