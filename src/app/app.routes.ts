import { Routes } from '@angular/router';
import { MapsComponent } from './features/maps/maps.component';

export const routes: Routes = [
  { path: '', redirectTo: 'maps', pathMatch: 'full' },
  { path: 'maps', component: MapsComponent },
  // (ejemplo de otra ruta futura)
  // { path: 'about', loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent) },
  { path: '**', redirectTo: 'maps' },
];
