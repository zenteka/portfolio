import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { ProjectsComponent } from './pages/projects/projects';
import { PublicationsComponent } from './pages/publications/publications';
import { SkillsComponent } from './pages/skills/skills';
import { ConsultingComponent } from './pages/consulting/consulting';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Karol Piera — Data Engineering & Bioinformatics' },
  { path: 'about', component: AboutComponent, title: 'About — Karol Piera' },
  { path: 'projects', component: ProjectsComponent, title: 'Projects — Karol Piera' },
  { path: 'publications', component: PublicationsComponent, title: 'Publications — Karol Piera' },
  { path: 'skills', component: SkillsComponent, title: 'Skills — Karol Piera' },
  { path: 'consulting', component: ConsultingComponent, title: 'Consulting — Karol Piera' },
  { path: '**', redirectTo: '' },
];
