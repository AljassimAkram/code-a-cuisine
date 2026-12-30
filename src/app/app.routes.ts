import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Generate } from './pages/generate/generate';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'generate',
    component: Generate
  }
];