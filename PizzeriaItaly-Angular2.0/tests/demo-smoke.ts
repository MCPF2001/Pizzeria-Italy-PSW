import '@angular/compiler';
import assert from 'node:assert/strict';
import { HttpRequest, HttpParams, HttpResponse } from '@angular/common/http';
import { createEnvironmentInjector, runInInjectionContext } from '@angular/core';
import { firstValueFrom, throwError, of } from 'rxjs';
const data = new Map<string,string>();
const storage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v),removeItem:(k:string)=>data.delete(k),clear:()=>data.clear()};
Object.defineProperty(globalThis,'location',{value:{hostname:'localhost',search:'?demo=1'},configurable:true});
Object.defineProperty(globalThis,'sessionStorage',{value:storage,configurable:true});
Object.defineProperty(globalThis,'localStorage',{value:storage,configurable:true});
const { DemoStore, demoInterceptor }=await import('../src/app/demo/demo.interceptor');
const { BACKEND_URL }=await import('../src/app/shared/backend.config');
const store=new DemoStore();
const injector=createEnvironmentInjector([{provide:DemoStore,useValue:store}],null as any);
async function call(method:string,path:string,params:Record<string,string>={},body:any=null){
  const request=new HttpRequest(method,BACKEND_URL+path,body,{params:new HttpParams({fromObject:params})});
  const response=await firstValueFrom(runInInjectionContext(injector,()=>demoInterceptor(request,()=>throwError(()=>new Error('Unexpected real network request')))));
  assert.ok(response instanceof HttpResponse);
  return response.body as any;
}
try{
  assert.equal((await call('GET','/prodotto/getall')).length,9);
  await call('POST','/carrello/aggiungi',{idProdotto:'1',quantita:'2'});
  assert.equal((await call('GET','/carrello/items'))[0].quantita,2);
  await call('PUT','/carrello/plus',{idProdotto:'1'});
  await call('PUT','/carrello/minus',{idProdotto:'1'});
  assert.equal((await call('GET','/carrello/items'))[0].quantita,2);
  await assert.rejects(call('POST','/carrello/aggiungi',{idProdotto:'1',quantita:'999'}));
  await assert.rejects(call('POST','/carrello/ordina',{metodoPagamento:'1',indirizzoSpedizione:''}));
  await call('POST','/carrello/ordina',{metodoPagamento:'1',indirizzoSpedizione:'Via Demo 42'});
  assert.equal((await call('GET','/carrello/items')).length,0);
  const orders=await call('GET','/ordine/miei-ordini');
  assert.equal(orders[0].totaleOrdine,17);
  assert.equal(orders[0].stato,'In preparazione');
  await call('POST','/ordine/'+orders[0].idOrdine+'/annulla',{motivo:'Test'});
  assert.equal((await call('GET','/ordine/miei-ordini'))[0].stato,'Annullato');
  await assert.rejects(call('POST','/ordine/1001/annulla',{motivo:'Test'}));
  await call('PUT','/cliente/update',{}, {telefono:'3331234567'});
  assert.equal((await call('GET','/cliente/me')).telefono,'3331234567');
  assert.equal(new DemoStore().state.profile.telefono,'3331234567');
  await call('POST','/aggiungi',{}, {nome:'Pizza test',prezzo:9.5,quantita:5,TipoProdotto:'Classiche',disponibilita:true});
  assert.equal((await call('GET','/prodotto/getall')).length,10);
  await call('POST','/carrello/aggiungi',{idProdotto:'2',quantita:'1'});
  await call('DELETE','/carrello/rimuovi?idProdotto=2');
  assert.equal((await call('GET','/carrello/items')).length,0);
  await call('POST','/carrello/aggiungi',{idProdotto:'3',quantita:'1'});
  await call('DELETE','/carrello/svuota');
  assert.equal((await call('GET','/carrello/items')).length,0);
  store.reset();
  assert.equal((await call('GET','/prodotto/getall')).length,9);
  console.log('PASS: catalogo, aggiunta, quantità, limiti stock, checkout, storico, annullamento, profilo, persistenza, gestione prodotti, rimozione e reset.');
} finally {injector.destroy();}

const { authInterceptor } = await import('../src/app/shared/auth.interceptor');
const { OAuthService } = await import('angular-oauth2-oidc');
let tokenValid=false;
const authInjector=createEnvironmentInjector([{provide:OAuthService,useValue:{hasValidAccessToken:()=>tokenValid,getAccessToken:()=> 'example-test-token'}}],null as any);
const testReq=new HttpRequest('GET', BACKEND_URL+'/prodotto/getall');
const testNext=(request:HttpRequest<unknown>)=>of(new HttpResponse({body:request.headers.get('Authorization')}));
try {
  await assert.rejects(firstValueFrom(runInInjectionContext(authInjector,()=>authInterceptor(testReq,testNext))));
  tokenValid=true;
  const response=await firstValueFrom(runInInjectionContext(authInjector,()=>authInterceptor(testReq,testNext)));
  assert.ok(response instanceof HttpResponse);
  assert.equal(response.body,'Bearer example-test-token');
  console.log('PASS: chiamata backend reale rifiutata senza sessione Keycloak valida; bearer token aggiunto con sessione valida (stub).');
} finally {authInjector.destroy();}
