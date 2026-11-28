
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { map, catchError, of } from 'rxjs';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);
  const authService = inject(AuthService);
  const token = localStorage.getItem('token');

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  return authService.verificarSesion().pipe(
    map(() => true),
    catchError(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');

      return of(router.createUrlTree(['/login']));
    })
  );
};

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);
  const token = localStorage.getItem('token');

  const usuario = JSON.parse(
    localStorage.getItem('usuario') || '{}'
  );

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  if (usuario.is_staff === true) {
    return true;
  }

  return router.createUrlTree(['/inicio']);
};

