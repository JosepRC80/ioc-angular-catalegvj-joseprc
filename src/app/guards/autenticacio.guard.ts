import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Autenticacio } from '../services/autenticacio.service';

export const autenticacioGuard: CanActivateFn = (route, state) => {

  // Injectem el servei d'autenticació i el Router
  const autenticacio = inject(Autenticacio);
  const router = inject(Router);

  // Comprovem si l'usuari està autenticat
  if (autenticacio.autenticat()) {
    return true;
  }

  // Redirigim al login conservant la ruta sol·licitada
  return router.createUrlTree(['/login'], {
    queryParams: {
      returnUrl: state.url
    }
  });
};