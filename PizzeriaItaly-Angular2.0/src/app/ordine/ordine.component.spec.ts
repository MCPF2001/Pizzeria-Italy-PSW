import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { OAuthService } from 'angular-oauth2-oidc';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdineComponent } from './ordine.component';

describe('OrdineComponent', () => {
  let component: OrdineComponent;
  let fixture: ComponentFixture<OrdineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdineComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([]), {provide: OAuthService, useValue: {getAccessToken: () => 'test-token', hasValidAccessToken: () => false, logOut: () => {}}}]
    })
      .compileComponents();

    fixture = TestBed.createComponent(OrdineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
