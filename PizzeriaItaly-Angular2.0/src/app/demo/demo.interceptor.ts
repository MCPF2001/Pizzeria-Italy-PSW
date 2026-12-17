import { BACKEND_URL } from '../shared/backend.config';
import { Injectable, inject } from '@angular/core';
import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { MENU, DEMO_MODE } from './demo-data';
import type { Prodotto } from '../services/prodotto.service';
import type { CarrelloProdottoDTO } from '../services/carrello.service';
import type { Ordine } from '../services/ordine.service';
import type { cliente } from '../services/cliente.service';

const KEY = 'pizzeria-italy-demo-v1';
interface State { menu: Prodotto[]; cart: CarrelloProdottoDTO[]; profile: cliente; orders: Ordine[]; }
const initial = (): State => ({
  menu: MENU.map(p => ({...p})), cart: [],
  profile: { id: 1, nome: 'Giulia', cognome: 'Rossi', email: 'giulia@example.test', telefono: '3201234567', indirizzo: 'Via Roma 12, Rende' },
  orders: [{idOrdine: 1001, data: '2026-12-10', ora: '20:15', stato: 'Consegnato', totaleOrdine: 17, prodotti: [{idProdotto: 1, nome: 'Margherita DOP', prezzo: 8.5, quantita: 2}]}]
});
@Injectable({providedIn: 'root'})
export class DemoStore {
  state: State = initial();
  constructor() { try { const saved = localStorage.getItem(KEY); if (saved) this.state = JSON.parse(saved); } catch {} }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch {} }
  reset() { this.state = initial(); this.save(); }
}
export const demoInterceptor: HttpInterceptorFn = (req, next) => {
  if (!DEMO_MODE || !req.url.startsWith(BACKEND_URL + '/')) return next(req);
  const store = inject(DemoStore), s = store.state;
  const url = new URL(req.url);
  const path = url.pathname;
  const param = (name: string) => req.params.get(name) ?? url.searchParams.get(name);
  const ok = (body: unknown = {message: 'Operazione completata'}) => { store.save(); return of(new HttpResponse({status: 200, body: JSON.parse(JSON.stringify(body))})); };
  const error = (message: string) => throwError(() => new HttpErrorResponse({status: 400, error: {error: message}}));
  if (path === '/home') return ok({message: 'Demo'});
  if (path === '/prodotto/getall') return ok(s.menu.filter(p => p.disponibilita && p.quantita > 0));
  if (path === '/aggiungi' && req.method === 'POST') {
    const p = req.body as Prodotto;
    if (!p.nome?.trim() || !Number.isFinite(p.prezzo) || p.prezzo <= 0 || !Number.isInteger(p.quantita) || p.quantita < 0) return error('Controlla i dati del prodotto.');
    s.menu.push({...p, id: Math.max(...s.menu.map(x => x.id), 0)+1}); return ok({message: 'Prodotto aggiunto al menu.'});
  }
  if (path === '/cliente/me') return ok(s.profile);
  if (path === '/cliente/update') { s.profile = {...s.profile, ...(req.body as Partial<cliente>)}; return ok(s.profile); }
  if (path === '/ordine/miei-ordini') return ok(s.orders);
  if (/^\/ordine\/\d+\/annulla$/.test(path)) {
    const order = s.orders.find(o => o.idOrdine === Number(path.split('/')[2]));
    if (!order || order.stato !== 'In preparazione' || !param('motivo')?.trim()) return error('Ordine non annullabile.');
    order.stato = 'Annullato'; order.motivo = param('motivo') || ''; return ok('Ordine annullato');
  }
  if (path === '/carrello/items') return ok(s.cart);
  if (path === '/carrello/svuota') { s.cart = []; return ok(); }
  if (path === '/carrello/ordina') {
    const address = param('indirizzoSpedizione')?.trim();
    if (!address || !s.cart.length || !['1','2'].includes(param('metodoPagamento') || '')) return error('Completa i dati dell’ordine.');
    if (s.cart.some(i => !s.menu.some(p => p.id === i.idProdotto && p.disponibilita && p.quantita >= i.quantita))) return error('Uno o più prodotti non sono disponibili.');
    const now = new Date();
    s.orders.unshift({idOrdine: Math.max(...s.orders.map(o => o.idOrdine), 1000)+1, data: now.toISOString(), ora: now.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}), stato:'In preparazione', totaleOrdine: Math.round(s.cart.reduce((sum,i)=>sum+i.prezzoProdotto*i.quantita,0)*100)/100, prodotti: s.cart.map(i => ({idProdotto:i.idProdotto,nome:i.nomeProdotto,prezzo:i.prezzoProdotto,quantita:i.quantita})), indirizzo:address});
    s.cart = []; return ok();
  }
  if (path.startsWith('/carrello/')) {
    const id = Number(param('idProdotto')), item = s.cart.find(i=>i.idProdotto===id), product = s.menu.find(p=>p.id===id);
    if (path.endsWith('/rimuovi')) { s.cart=s.cart.filter(i=>i.idProdotto!==id); return ok(); }
    if (path.endsWith('/minus')) { if (item) { item.quantita--; if (item.quantita < 1) s.cart=s.cart.filter(i=>i!==item); } return ok(); }
    if (path.endsWith('/aggiungi') || path.endsWith('/plus')) {
      const quantity = path.endsWith('/plus') ? 1 : Number(param('quantita'));
      if (!product?.disponibilita || !Number.isInteger(quantity) || quantity < 1 || (item?.quantita || 0)+quantity > product.quantita) return error('Quantità non disponibile.');
      if (item) item.quantita += quantity;
      else s.cart.push({idProdotto:id,nomeProdotto:product.nome,prezzoProdotto:product.prezzo,quantita:quantity,immagine:product.immagine});
      return ok();
    }
  }
  return error('Endpoint demo non disponibile.');
};
