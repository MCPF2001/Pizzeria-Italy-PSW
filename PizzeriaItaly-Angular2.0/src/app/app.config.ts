import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { AuthConfig, OAuthService, provideOAuthClient } from 'angular-oauth2-oidc';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { DEMO_MODE } from './demo/demo-data';
import { demoInterceptor } from './demo/demo.interceptor';
import { authInterceptor } from './shared/auth.interceptor';
import { KEYCLOAK_ISSUER, KEYCLOAK_CLIENT_ID } from './shared/backend.config';

export const authCodeFlowConfig: AuthConfig = {
  issuer: KEYCLOAK_ISSUER,
  redirectUri: window.location.origin,
  clientId: KEYCLOAK_CLIENT_ID,
  responseType: 'code', scope: 'openid profile'
};
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration:'top', anchorScrolling:'enabled'})),
    provideHttpClient(withInterceptors([demoInterceptor, authInterceptor])),
    provideOAuthClient(),
    {provide: APP_INITIALIZER, multi: true, deps: [OAuthService], useFactory: (oauth: OAuthService) => () => {
      if (DEMO_MODE) return Promise.resolve();
      oauth.configure(authCodeFlowConfig); oauth.setupAutomaticSilentRefresh();
      return oauth.loadDiscoveryDocumentAndLogin().catch(error => {
        console.error('Keycloak non raggiungibile:', error);
        // Fail closed; do not fall back to demo or send unauthenticated API requests.
        document.body.innerHTML = '<main style="max-width:520px;margin:12vh auto;padding:24px;font-family:system-ui"><h1>Accesso non disponibile</h1><p>Verifica che Keycloak sia avviato e configurato correttamente.</p><p><a href="/">Riprova</a> · <a href="/?demo=1">Apri la demo locale</a></p></main>';
        return Promise.reject(error);
      });
    }}
  ]
};
