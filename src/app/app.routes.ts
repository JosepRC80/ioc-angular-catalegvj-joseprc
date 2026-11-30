import { Routes } from '@angular/router';
import { CatalegPage } from './pages/cataleg-page/cataleg-page.component';
import { DetallVideojoc } from './pages/detall-videojoc/detall-videojoc.component';
import { Login } from './pages/login/login.component';
import { Administracio } from './pages/administracio/administracio.component';
import { autenticacioGuard } from './guards/autenticacio.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'cataleg', pathMatch: 'full' }, // 1.4
    { path: 'cataleg', component: CatalegPage, title: 'Catàleg' }, // 1.5
    { path: 'videojoc/:id', component: DetallVideojoc, title: 'Detall del videojoc' },
    { path: 'login', component: Login, title: 'Login' },
    { path: 'administracio', component: Administracio, title: 'Administració', canActivate: [autenticacioGuard] },
    { path: 'preferits',
        loadComponent: () => import('./pages/preferits/preferits.component').then(m => m.Preferits),
        title: 'Preferits' }, // 1.3
    { path: '**', redirectTo: 'cataleg' }, // 1.4
];