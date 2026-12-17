import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrdineService, Ordine } from '../services/ordine.service';
import { NoticeService } from '../shared/notice.service';
import { IconComponent } from '../shared/icon.component';
@Component({selector:'app-ordine',standalone:true,imports:[CommonModule,FormsModule,RouterLink,IconComponent],templateUrl:'./ordine.component.html',styleUrls:['./ordine.component.css']})
export class OrdineComponent implements OnInit {
  ordini:Ordine[]=[];isLoading=true;errorMessage='';filter='Tutti';cancelId:number|null=null;motivo='';busy=false;
  constructor(private service:OrdineService,private notice:NoticeService){}
  ngOnInit(){this.load();}
  load(){this.isLoading=true;this.service.getMieiOrdini().subscribe({next:o=>{this.ordini=o;this.isLoading=false;},error:()=>{this.errorMessage='Impossibile caricare gli ordini.';this.isLoading=false;}});}
  status(o:Ordine){return o.stato.toLowerCase();}
  canCancel(o:Ordine){return !/annull|consegn|complet|rifiut/i.test(o.stato);}
  get filtered(){return this.ordini.filter(o=>this.filter==='Tutti'||(this.filter==='In corso'?this.canCancel(o):this.filter==='Conclusi'?!this.canCancel(o)&&!this.status(o).includes('annull'):this.status(o).includes('annull')));}
  total(o:Ordine){return o.totaleOrdine??o.prodotti.reduce((s,p)=>s+p.prezzo*p.quantita,0);}
  open(o:Ordine){this.cancelId=o.idOrdine;this.motivo='';this.errorMessage='';}
  cancel(o:Ordine){if(!this.motivo.trim()||this.busy)return;this.busy=true;this.service.annullaOrdine(o.idOrdine,this.motivo.trim()).subscribe({next:()=>{this.busy=false;this.cancelId=null;this.notice.show('Ordine annullato.');this.load();},error:()=>{this.busy=false;this.errorMessage='Impossibile annullare questo ordine.';}});}
}
