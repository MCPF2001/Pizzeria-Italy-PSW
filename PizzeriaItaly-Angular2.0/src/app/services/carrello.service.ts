import { BACKEND_URL } from '../shared/backend.config';
import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { Observable, tap } from 'rxjs';

export interface CarrelloProdottoDTO {
  idProdotto: number;
  nomeProdotto: string;
  prezzoProdotto: number;
  quantita: number;
  immagine?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CarrelloService {

  private baseUrl = BACKEND_URL + '/carrello';

  readonly count = signal(0);
  readonly total = signal(0);
  refresh(): void { this.getCartItems().subscribe({error: () => {}}); }

  constructor(private httpClient: HttpClient, private oauthService: OAuthService) { }

  private getHeaders(): HttpHeaders {
    const token = this.oauthService.getAccessToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getCartItems(): Observable<CarrelloProdottoDTO[]> {
    return this.httpClient.get<CarrelloProdottoDTO[]>(`${this.baseUrl}/items`, { headers: this.getHeaders() }).pipe(tap(items => { this.count.set(items.reduce((sum,i)=>sum+i.quantita,0)); this.total.set(items.reduce((sum,i)=>sum+i.quantita*i.prezzoProdotto,0)); }));
  }

  aggiungiAlCarrello(idProdotto: number, quantita: number): Observable<any> {
    const params = { idProdotto: idProdotto.toString(), quantita: quantita.toString() };
    return this.httpClient.post(`${this.baseUrl}/aggiungi`, null, { headers: this.getHeaders(), params }).pipe(tap(() => this.refresh()));
  }

  plusAdding(idProdotto: number): Observable<any> {
    const params = { idProdotto: idProdotto.toString() };
    return this.httpClient.put(`${this.baseUrl}/plus`, null, { headers: this.getHeaders(), params }).pipe(tap(() => this.refresh()));
  }

  minusRemoving(idProdotto: number): Observable<any> {
    const params = { idProdotto: idProdotto.toString() };
    return this.httpClient.put(`${this.baseUrl}/minus`, null, { headers: this.getHeaders(), params }).pipe(tap(() => this.refresh()));
  }

  rimuoviDalCarrello(idProdotto: number): Observable<any> {
    const url = `${this.baseUrl}/rimuovi?idProdotto=${idProdotto}`;  // Includi l'idProdotto come parametro nella URL
    return this.httpClient.delete(url, { headers: this.getHeaders() }).pipe(tap(() => this.refresh()));
  }

  svuotaCarrello(): Observable<any> {
    return this.httpClient.delete(`${this.baseUrl}/svuota`, { headers: this.getHeaders() }).pipe(tap(() => this.refresh()));
  }

  ordina(metodoPagamento: number, indirizzoSpedizione: string): Observable<any> {
    const params = { metodoPagamento: metodoPagamento.toString(), indirizzoSpedizione };
    return this.httpClient.post(`${this.baseUrl}/ordina`, null, { headers: this.getHeaders(), params }).pipe(tap(() => this.refresh()));
  }
}
