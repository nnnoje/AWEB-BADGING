import { App } from './app';
import { Routes } from '@angular/router';
import { About } from './about/about';
import { Partners } from './partners/partners';
import { Joinus } from './joinus/joinus';

export const routes: Routes = [
  { path: '', redirectTo: '/app', pathMatch: 'full' },
  { path: 'app', component: App },
  { path: 'about', component: About },
  { path: 'partners', component: Partners },
  { path: 'joinus', component: Joinus }
];
