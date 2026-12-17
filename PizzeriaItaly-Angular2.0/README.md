# Pizzeria Italy – Restyling Angular 19

Nuova interfaccia italiana per il frontend esistente: menu, ricerca e filtri, gestione del carrello, checkout, storico e annullamento ordini, profilo e aggiunta prodotto. Nessuna nuova dipendenza. Il progetto mantiene Angular 19, routing lazy-loaded, HttpClient e angular-oauth2-oidc.

## Installazione
Richiede una versione di Node.js supportata da Angular 19 (ad esempio Node 22 LTS).
```bash
npm ci
npm start
```

## Due modalità, separate
- **Reale (predefinita):** visita http://localhost:4200 oppure http://localhost:4200/?demo=0. Avvia prima Spring Boot e Keycloak. L'app esegue il login OIDC tramite Keycloak e usa gli endpoint Spring Boot originali con bearer token. Non passa alla demo automaticamente se il server è irraggiungibile.
- **Demo locale:** visita http://localhost:4200/?demo=1. Solo su localhost. Non invia chiamate a Keycloak/Spring Boot: un interceptor risponde alle richieste utilizzando dati finti salvati nel localStorage. La scelta vale per la scheda (sessionStorage); il profilo consente di ripristinare i dati demo oppure uscire dalla demo. Usa la demo per provare senza server e senza pagamenti reali.

## Configurazione reale
Modifica `src/app/shared/backend.config.ts` per adattare i valori al tuo ambiente:
- Spring Boot: `http://localhost:8081`
- Keycloak issuer: `http://localhost:8080/realms/my-realm`
- Client ID: `my-client-id`
- Redirect URI: origine corrente (ad esempio http://localhost:4200)

Il realm nell'issuer originale era `my-realm`, mentre l'endpoint token precedentemente scritto a mano puntava a `my-realm-test`. Il restyling usa la discovery OIDC del realm configurato per eliminare l'incoerenza. Verifica il realm effettivo nel tuo Keycloak. Mantieni il client pubblico e il flusso Authorization Code/PKCE; configura redirect URI e Web Origins per Angular, e CORS sul backend. In deploy usa HTTPS. L'app non deve contenere segreti client. Il backend deve applicare autorizzazione e controlli di ruolo, inclusi quelli di amministrazione prodotto.

API preservate dal sorgente originale:
- GET /home (inizializzazione profilo)
- GET /prodotto/getall
- /carrello/items, /aggiungi, /plus, /minus, /rimuovi, /svuota, /ordina (metodi e parametri originali)
- GET /ordine/miei-ordini e POST /ordine/{id}/annulla
- GET /cliente/me, PUT /cliente/update
- POST /aggiungi

Le proprietà aggiuntive per descrizioni, immagini e indirizzi demo non vengono imposte ai payload reali. Il profilo reale aggiorna il telefono, come nell'originale. Le immagini del catalogo sono illustrative e generate per il restyling; non rappresentano fotografie dei prodotti reali. In modalità reale viene usata una foto illustrativa se non è disponibile la relativa risorsa locale.

## Test automatici

`npm run test:demo` esegue il test del flusso dati demo e dell’interceptor che protegge le chiamate reali (OAuth simulato), senza servizi o browser. `npm test` è la suite Angular/Karma e richiede Chrome.

## Build
```bash
npm run build
```
Il codice di produzione è in dist/angular-pswpizzeria-italy/browser. Non sono incluse node_modules / cache / dist nello ZIP sorgente.
Per hosting SPA, configurare il fallback delle rotte verso index.html.

## Note
Il backend Spring Boot e la configurazione Keycloak non erano nell'archivio ricevuto: gli endpoint e il flusso di autenticazione sono stati conservati, ma occorre collaudare la connessione reale nell'ambiente del progetto. La sezione di checkout riutilizza i metodi di pagamento già previsti dal sorgente; non è stato implementato un gateway di pagamento. Nel demo non si effettuano pagamenti.
