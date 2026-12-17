import { BACKEND_URL } from '../shared/backend.config';
import { Component } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../shared/icon.component';
import { CATEGORIES, DEMO_MODE } from '../demo/demo-data';
import { NoticeService } from '../shared/notice.service';
@Component({selector:'app-prodotto',standalone:true,imports:[CommonModule,FormsModule,RouterLink,IconComponent],templateUrl:'./prodotto.component.html',styleUrls:['./prodotto.component.css']})
export class ProdottoComponent {
  demo=DEMO_MODE;categories=CATEGORIES.slice(1);prodotto=this.empty();successMessage='';errorMessage='';busy=false;
  constructor(private http:HttpClient,private oauth:OAuthService,private notice:NoticeService){}
  empty(){return {nome:'',prezzo:0,quantita:0,TipoProdotto:'Classiche',disponibilita:true,descrizione:''};}
  aggiungiProdotto(){
    if(this.busy||!this.prodotto.nome.trim()||this.prodotto.prezzo<=0||!Number.isInteger(this.prodotto.quantita)||this.prodotto.quantita<0)return;
    this.busy=true;this.errorMessage='';this.successMessage='';
    const {descrizione,...original}=this.prodotto;
    this.http.post<{message:string}>(BACKEND_URL + '/aggiungi',this.demo?this.prodotto:original,{headers:new HttpHeaders({Authorization:'Bearer '+this.oauth.getAccessToken(),'Content-Type':'application/json'})}).subscribe({next:r=>{this.busy=false;this.successMessage=r.message||'Prodotto aggiunto.';this.prodotto=this.empty();this.notice.show(this.successMessage);},error:e=>{this.busy=false;this.errorMessage=e.error?.error||'Impossibile aggiungere il prodotto.';}});
  }
}
