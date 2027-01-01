import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Generate } from './pages/generate/generate';
import { Cookbook } from './pages/cookbook/cookbook';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'generate',
    component: Generate
  },
  {
    path: 'cookbook',
    component: Cookbook
  }
];