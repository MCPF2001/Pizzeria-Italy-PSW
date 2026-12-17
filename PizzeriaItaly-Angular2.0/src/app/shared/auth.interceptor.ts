import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { throwError } from 'rxjs';
import { BACKEND_URL } from './backend.config';
export const authInterceptor: HttpInterceptorFn = (req,next) => {
  if (!req.url.startsWith(BACKEND_URL+'/')) return next(req);
  const oauth = inject(OAuthService);
  if (!oauth.hasValidAccessToken()) return throwError(()=>new HttpErrorResponse({status:401,error:{error:'Sessione Keycloak non valida. Accedi nuovamente.'}}));
  return next(req.clone({setHeaders:{Authorization:'Bearer '+oauth.getAccessToken()}}));
};
