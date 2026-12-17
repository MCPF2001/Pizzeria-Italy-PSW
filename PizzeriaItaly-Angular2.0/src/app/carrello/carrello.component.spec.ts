import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrelloComponent } from './carrello.component';

describe('CarrelloComponent', () => {
  let component: CarrelloComponent;
  let fixture: ComponentFixture<CarrelloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrelloComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([]), {provide: OAuthService, useValue: {getAccessToken: () => 'test-token', hasValidAccessToken: () => false, logOut: () => {}}}]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrelloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});