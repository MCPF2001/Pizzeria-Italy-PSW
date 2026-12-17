# Pizzeria Italy PSW 🍕

Benvenuto/a nel progetto **Pizzeria Italy PSW**, un'applicazione web realizzata per un esame accademico.

Il progetto simula una piattaforma di gestione e ordinazione online per una pizzeria, ispirata ai servizi di food delivery come Just Eat.

L'interfaccia è stata completamente riprogettata per offrire un'esperienza moderna, intuitiva e responsive.

---

## 🛠️ Tecnologie utilizzate

- **Backend:** [Spring Boot](https://spring.io/projects/spring-boot) – logica di business e API REST.
- **Frontend:** [Angular 19](https://angular.dev/) – interfaccia dinamica con componenti standalone.
- **Database:** [PostgreSQL](https://www.postgresql.org/) – gestione e archiviazione dei dati.
- **Autenticazione:** [Keycloak](https://www.keycloak.org/) – autenticazione e autorizzazione tramite OAuth 2.0 e OpenID Connect.

---

## 📂 Struttura del progetto

### Backend

Il backend è sviluppato in Java utilizzando Spring Boot.

Funzionalità principali:

- Gestione degli utenti.
- Gestione dei prodotti.
- Gestione del carrello.
- Gestione degli ordini.
- Integrazione con Keycloak.
- Comunicazione mediante API REST.

### Frontend

L'interfaccia utente è sviluppata in Angular e presenta:

- Design moderno e responsive.
- Catalogo dei prodotti con ricerca e filtri.
- Carrello interattivo.
- Checkout.
- Storico e gestione degli ordini.
- Profilo utente.
- Gestione dei prodotti.
- Modalità demo con dati fittizi.
- Integrazione con Spring Boot e Keycloak.

### Database

Il database PostgreSQL gestisce la persistenza degli utenti, dei prodotti e degli ordini.

---

## 📸 Screenshots

Di seguito sono riportate alcune schermate del frontend nella modalità dimostrativa.

### Homepage

![Homepage](docs/screenshots/homepage.png)

### Menu e catalogo prodotti

![Menu](docs/screenshots/homepage2.png)

### Carrello e checkout

![Carrello](docs/screenshots/carrello.png)

### Storico ordini

![Ordini](docs/screenshots/ordine2.png)

### Profilo utente

![Profilo](docs/screenshots/profilo.png)

---

## 🚀 Come eseguire il progetto

### Prerequisiti

- Java 17+
- Node.js 22 LTS
- Angular CLI
- PostgreSQL
- Keycloak

### 1. Clonare il repository

```bash
git clone https://github.com/MCPF2001/pizzeria-italy-psw.git
```

### 2. Configurare il database

- Creare un database PostgreSQL chiamato `pizzeria_db`.
- Configurare le credenziali nel file `application.yml`.

### 3. Configurare Keycloak

- Importare la configurazione, se disponibile, oppure creare un realm.
- Configurare il client Angular.
- Configurare le autorizzazioni e gli URI di reindirizzamento.

### 4. Avviare il backend

Dalla directory del backend:

```bash
./mvnw spring-boot:run
```

### 5. Avviare il frontend

Dalla directory del frontend Angular:

```bash
npm ci
npm start
```

---

## 🌐 Modalità di funzionamento

| Modalità | URL | Descrizione |
|---|---|---|
| Reale | http://localhost:4200/?demo=0 | Integrazione con Spring Boot e Keycloak |
| Demo | http://localhost:4200/?demo=1 | Funzionamento con dati fittizi |

La modalità demo permette di esplorare l'interfaccia e testare le principali funzionalità senza avviare il backend o il server di autenticazione.

---

## 👥 Contribuire

Sono benvenuti contributi, suggerimenti, segnalazioni di bug e proposte di miglioramento.

---

## 📬 Contatti

Per domande o suggerimenti, contattare:

- Telegram: [@MCPF2001](https://t.me/MCPF2001)