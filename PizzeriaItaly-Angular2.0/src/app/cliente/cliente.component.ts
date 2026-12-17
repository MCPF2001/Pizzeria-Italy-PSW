import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClienteService, cliente } from '../services/cliente.service';
import { NoticeService } from '../shared/notice.service';
import { IconComponent } from '../shared/icon.component';
import { OAuthService } from 'angular-oauth2-oidc';
import { DEMO_MODE } from '../demo/demo-data';
import { DemoStore } from '../demo/demo.interceptor';
import { CarrelloService } from '../services/carrello.service';
@Component({selector:'app-cliente',standalone:true,imports:[CommonModule,FormsModule,RouterLink,IconComponent],templateUrl:'./cliente.component.html',styleUrls:['./cliente.component.css']})
export class ClienteComponent implements OnInit {
  cliente:cliente|null=null;telefono='';indirizzo='';errorMessage='';busy=false;demo=DEMO_MODE;confirmReset=false;
  constructor(private service:ClienteService,private notice:NoticeService,private oauth:OAuthService,private store:DemoStore,private cart:CarrelloService){}
  ngOnInit(){this.load();}
  load(){this.service.getCurrentUser().subscribe({next:p=>{this.cliente=p;this.telefono=p.telefono||'';this.indirizzo=p.indirizzo||'';},error:()=>this.errorMessage='Impossibile caricare il profilo.'});}
  save(){if(this.busy||!this.cliente)return;this.busy=true;this.errorMessage='';const update:Partial<cliente>={telefono:this.telefono.trim()};if(this.demo)update.indirizzo=this.indirizzo.trim();this.service.updateUser(update).subscribe({next:p=>{this.cliente={...this.cliente!,...p};this.busy=false;this.notice.show('Profilo aggiornato.');},error:()=>{this.busy=false;this.errorMessage='Impossibile salvare le modifiche.';}});}
  reset(){this.store.reset();this.cart.refresh();this.confirmReset=false;this.load();this.notice.show('Dati dimostrativi ripristinati.');}
  logout(){this.oauth.logOut();}
}
