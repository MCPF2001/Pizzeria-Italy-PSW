import { BACKEND_URL } from './shared/backend.config';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { CarrelloService } from './services/carrello.service';
import { NoticeService } from './shared/notice.service';
import { IconComponent } from './shared/icon.component';
import { DEMO_MODE } from './demo/demo-data';
@Component({
  selector:'app-root', standalone:true,
  imports:[CommonModule,RouterOutlet,RouterLink,RouterLinkActive,IconComponent],
  templateUrl:'./app.component.html', styleUrls:['./app.component.css']
})
export class AppComponent implements OnInit {
  title='Pizzeria Italy PSW';
  demo=DEMO_MODE;
  menuOpen=false;
  constructor(public cart:CarrelloService, public notice:NoticeService, private oauth:OAuthService, private http:HttpClient) {}
  ngOnInit(){
    if (this.demo) { this.cart.refresh(); return; }
    if(this.oauth.hasValidAccessToken()) {
      this.http.get(BACKEND_URL + '/home', {headers:new HttpHeaders({Authorization:'Bearer '+this.oauth.getAccessToken()})}).subscribe({next:()=>this.cart.refresh(),error:()=>this.notice.show('Impossibile inizializzare il profilo sul server.')});
    }
  }
  logout(){ this.oauth.logOut(); }
}
