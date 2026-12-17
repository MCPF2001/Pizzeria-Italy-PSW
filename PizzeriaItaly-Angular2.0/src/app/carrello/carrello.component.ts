import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CarrelloService, CarrelloProdottoDTO } from '../services/carrello.service';
import { ClienteService } from '../services/cliente.service';
import { NoticeService } from '../shared/notice.service';
import { IconComponent } from '../shared/icon.component';
import { DEMO_MODE, MENU, foodImage } from '../demo/demo-data';

@Component({selector:'app-carrello',standalone:true,imports:[CommonModule,FormsModule,RouterLink,IconComponent],templateUrl:'./carrello.component.html',styleUrls:['./carrello.component.css']})
export class CarrelloComponent implements OnInit {
  cartItems:CarrelloProdottoDTO[]=[]; isLoading=true; errorMessage=''; busy=false; confirmEmpty=false; demo=DEMO_MODE;
  metodoPagamento=1; indirizzoSpedizione='';
  constructor(private cart:CarrelloService,private profile:ClienteService,private notice:NoticeService,private router:Router){}
  ngOnInit(){this.load();this.profile.getCurrentUser().subscribe({next:p=>this.indirizzoSpedizione=p.indirizzo||'',error:()=>{}});}
  get total(){return this.cartItems.reduce((sum,i)=>sum+i.prezzoProdotto*i.quantita,0);}
  get count(){return this.cartItems.reduce((sum,i)=>sum+i.quantita,0);}
  image(i:CarrelloProdottoDTO){return foodImage(i.immagine||MENU.find(p=>p.nome===i.nomeProdotto)?.immagine);}
  load(){this.isLoading=true;this.cart.getCartItems().subscribe({next:i=>{this.cartItems=i;this.isLoading=false;this.busy=false;},error:()=>{this.errorMessage='Impossibile caricare il carrello.';this.isLoading=false;this.busy=false;}});}
  mutate(action:'plus'|'minus'|'remove'|'empty',id=0){if(this.busy)return;this.busy=true;this.errorMessage='';this.confirmEmpty=false;
    const operation=action==='plus'?this.cart.plusAdding(id):action==='minus'?this.cart.minusRemoving(id):action==='remove'?this.cart.rimuoviDalCarrello(id):this.cart.svuotaCarrello();
    operation.subscribe({next:()=>this.load(),error:e=>{this.errorMessage=e.error?.error||'Operazione non riuscita.';this.busy=false;}});
  }
  placeOrder(){if(this.busy||!this.indirizzoSpedizione.trim()||!this.cartItems.length)return;this.busy=true;this.errorMessage='';this.cart.ordina(this.metodoPagamento,this.indirizzoSpedizione.trim()).subscribe({next:()=>{this.notice.show(this.demo?'Ordine dimostrativo confermato!':'Ordine effettuato con successo!');this.router.navigate(['/ordine']);},error:e=>{this.busy=false;this.errorMessage=e.error?.error||'Impossibile effettuare l’ordine.';}});}
}
