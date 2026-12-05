import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const sindicoGuard: CanActivateFn = () => {
  const router = inject(Router);
  const authService = inject(AuthService);

  if (authService.isTokenValido && authService.isSindico) {
    return true;
  }

  router.navigate(['/dashboard']);
  return false;
};
