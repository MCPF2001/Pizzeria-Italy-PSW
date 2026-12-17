import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { TestBed } from '@angular/core/testing';

import { ProdottoService } from './prodotto.service';

describe('ProdottoService', () => {
  let service: ProdottoService;

  beforeEach(() => {
    TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([]), {provide: OAuthService, useValue: {getAccessToken: () => 'test-token', hasValidAccessToken: () => false, logOut: () => {}}}]});
    service = TestBed.inject(ProdottoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});