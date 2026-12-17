import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { TestBed } from '@angular/core/testing';

import { CarrelloService } from './carrello.service';

describe('CarrelloService', () => {
  let service: CarrelloService;

  beforeEach(() => {
    TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([]), {provide: OAuthService, useValue: {getAccessToken: () => 'test-token', hasValidAccessToken: () => false, logOut: () => {}}}]});
    service = TestBed.inject(CarrelloService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});