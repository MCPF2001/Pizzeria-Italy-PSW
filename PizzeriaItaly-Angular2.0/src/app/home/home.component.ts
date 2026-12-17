import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProdottoService, Prodotto } from '../services/prodotto.service';
import { CarrelloService } from '../services/carrello.service';
import { NoticeService } from '../shared/notice.service';
import { IconComponent } from '../shared/icon.component';
import { DEMO_MODE, MENU, foodImage } from '../demo/demo-data';

@Component({selector:'app-home', standalone:true, imports:[CommonModule,FormsModule,RouterLink,IconComponent],templateUrl:'./home.component.html',styleUrls:['./home.component.css']})
export class HomeComponent implements OnInit {
  prodotti: Prodotto[]=[];
  isLoading=true; errorMessage=''; query=''; category='Tutte'; sort='popular'; demo=DEMO_MODE;
  amounts:Record<number,number>={}; pending = new Set<number>();
  constructor(private products:ProdottoService, public cart:CarrelloService, private notice:NoticeService){}
  ngOnInit(){this.loadProducts();}
  loadProducts(){this.isLoading=true;this.errorMessage='';this.products.getProdottiDisponibili().subscribe({next:p=>{this.prodotti=p;this.isLoading=false;},error:()=>{this.errorMessage='Non siamo riusciti a caricare il menu. Riprova.';this.isLoading=false;}});}
  get categories(){return ['Tutte',...Array.from(new Set(this.prodotti.map(p=>p.TipoProdotto || 'Altro')))];}
  get filtered(){let items=this.prodotti.filter(p=>(this.category==='Tutte'||(p.TipoProdotto||'Altro')===this.category)&&(p.nome+' '+(p.descrizione||'')+' '+p.TipoProdotto).toLocaleLowerCase().includes(this.query.trim().toLocaleLowerCase()));if(this.sort==='price-asc')items.sort((a,b)=>a.prezzo-b.prezzo);if(this.sort==='price-desc')items.sort((a,b)=>b.prezzo-a.prezzo);if(this.sort==='name')items.sort((a,b)=>a.nome.localeCompare(b.nome));return items;}
  image(p:Prodotto){return foodImage(p.immagine || MENU.find(x=>x.nome.toLowerCase()===p.nome.toLowerCase())?.immagine);}
  amount(p:Prodotto){return this.amounts[p.id]||1;}
  change(p:Prodotto,n:number){this.amounts[p.id]=Math.max(1,Math.min(p.quantita||1,this.amount(p)+n));}
  add(p:Prodotto){if(this.pending.has(p.id))return;this.pending.add(p.id);this.cart.aggiungiAlCarrello(p.id,this.amount(p)).subscribe({next:()=>{this.notice.show(p.nome+' aggiunta al carrello');this.amounts[p.id]=1;this.pending.delete(p.id);},error:e=>{this.notice.show(e.error?.error||'Non è stato possibile aggiungere il prodotto.');this.pending.delete(p.id);}});}
  goMenu(){document.getElementById('menu')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  reset(){this.query='';this.category='Tutte';this.sort='popular';}
}
