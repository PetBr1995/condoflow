import { HttpInterceptorFn, HttpErrorResponse, HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError, timeout } from 'rxjs';
import { API_CONFIG } from '../config';

let isRefreshing = false;
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

const REQUEST_TIMEOUT_MS = 30000;
const AUTH_TIMEOUT_MS = 60000;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const router = inject(Router);
  const http = inject(HttpClient);

  const isAuthEndpoint = req.url.includes('/token/') || req.url.includes('/token/refresh/');
  const requestTimeout = isAuthEndpoint ? AUTH_TIMEOUT_MS : REQUEST_TIMEOUT_MS;

  let headers = req.headers;
  if (token && !isAuthEndpoint) {
    headers = headers.set('Authorization', `Bearer ${token}`);
  }

  const requisicaoClonada = req.clone({ headers });

  return next(requisicaoClonada).pipe(
    timeout(requestTimeout),
    catchError((erro: HttpErrorResponse) => {
      if (erro.status === 401 && !isAuthEndpoint) {
        const refreshToken = localStorage.getItem('refresh_token');

        if (!refreshToken) {
          localStorage.removeItem('token');
          localStorage.removeItem('refresh_token');
          router.navigate(['/login']);
          return throwError(() => erro);
        }

        if (!isRefreshing) {
          isRefreshing = true;
          refreshTokenSubject.next(null);

          return http
            .post<{ access: string; refresh?: string }>(`${API_CONFIG.baseUrl}token/refresh/`, {
              refresh: refreshToken
            })
            .pipe(
              switchMap((res) => {
                isRefreshing = false;
                localStorage.setItem('token', res.access);
                if (res.refresh) {
                  localStorage.setItem('refresh_token', res.refresh);
                }
                refreshTokenSubject.next(res.access);

                const retryReq = req.clone({
                  headers: req.headers.set('Authorization', `Bearer ${res.access}`)
                });
                return next(retryReq);
              }),
              catchError((refreshErr) => {
                isRefreshing = false;
                localStorage.removeItem('token');
                localStorage.removeItem('refresh_token');
                router.navigate(['/login']);
                return throwError(() => refreshErr);
              })
            );
        }

        // Enfileira requisições concorrentes até o refresh concluir
        return refreshTokenSubject.pipe(
          filter((newToken): newToken is string => newToken !== null),
          take(1),
          switchMap((newToken) => {
            const retryReq = req.clone({
              headers: req.headers.set('Authorization', `Bearer ${newToken}`)
            });
            return next(retryReq);
          })
        );
      }

      return throwError(() => erro);
    })
  );
};
