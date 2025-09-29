import { CanActivateFn, Router } from '@angular/router';
import { Guardservice } from './AuthService/guardservice';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const guardService = inject(Guardservice);
  const router = inject(Router);

  const token = guardService.getToken();
  const role = guardService.getRole();


  if (!token) {
    router.navigate(['/login']);
    return false;
  }


  if (!guardService.isTokenValid()) {
    localStorage.clear();
    router.navigate(['/login']);
    return false;
  }


  const expectedRole = route.data['role'] as string;

  if (expectedRole && role !== expectedRole) {
    router.navigate(['/unauthorized']);
    localStorage.clear();
    return false;
  }

  return true;
};
