import type { Prodotto } from '../services/prodotto.service';

// Production/default: Keycloak and Spring Boot. Explicit ?demo=1 opts in for this tab.
export const DEMO_MODE = (() => {
  if (!['localhost','127.0.0.1','[::1]'].includes(location.hostname)) return false;
  const requested = new URLSearchParams(location.search).get('demo');
  try {
    if (requested === '1' || requested === '0') sessionStorage.setItem('pizzeria-mode', requested);
    return requested === '1' || (requested !== '0' && sessionStorage.getItem('pizzeria-mode') === '1');
  } catch { return requested === '1'; }
})();

export const MENU: Prodotto[] = [
  { id: 1, nome: 'Margherita DOP', prezzo: 8.5, TipoProdotto: 'Classiche', quantita: 30, disponibilita: true, descrizione: 'Pomodoro San Marzano, fior di latte, basilico fresco e olio EVO.', immagine: 'margherita', etichetta: 'La più amata' },
  { id: 2, nome: 'Diavola calabrese', prezzo: 11, TipoProdotto: 'Classiche', quantita: 30, disponibilita: true, descrizione: 'Pomodoro, fior di latte, salame piccante e peperoncino.', immagine: 'diavola', etichetta: 'Piccante' },
  { id: 3, nome: 'Crudo e burrata', prezzo: 14.5, TipoProdotto: 'Speciali', quantita: 25, disponibilita: true, descrizione: 'Prosciutto crudo, burrata cremosa, rucola e pomodorini.', immagine: 'burrata', etichetta: 'Specialità' },
  { id: 4, nome: 'Quattro formaggi', prezzo: 12, TipoProdotto: 'Classiche', quantita: 20, disponibilita: true, descrizione: 'Fior di latte, gorgonzola, provola affumicata e parmigiano.', immagine: 'formaggi' },
  { id: 5, nome: 'Bosco & tartufo', prezzo: 15, TipoProdotto: 'Speciali', quantita: 15, disponibilita: true, descrizione: 'Funghi, crema al tartufo, mozzarella e prezzemolo.', immagine: 'tartufo' },
  { id: 6, nome: 'Ortolana', prezzo: 10.5, TipoProdotto: 'Vegetariane', quantita: 25, disponibilita: true, descrizione: 'Verdure grigliate, peperoni, zucchine e mozzarella.', immagine: 'ortolana' },
  { id: 7, nome: 'Arancini siciliani', prezzo: 5.5, TipoProdotto: 'Fritti', quantita: 20, disponibilita: true, descrizione: 'Tre arancini croccanti con cuore filante e salsa al pomodoro.', immagine: 'arancini' },
  { id: 8, nome: 'Tiramisù della casa', prezzo: 6, TipoProdotto: 'Dolci', quantita: 12, disponibilita: true, descrizione: 'Savoiardi al caffè, mascarpone e cacao amaro.', immagine: 'tiramisu' },
  { id: 9, nome: 'Limonata artigianale', prezzo: 3.5, TipoProdotto: 'Bevande', quantita: 30, disponibilita: true, descrizione: 'Limoni italiani, acqua frizzante e ghiaccio.', immagine: 'limonata' }
];
export const CATEGORIES = ['Tutte', 'Classiche', 'Speciali', 'Vegetariane', 'Fritti', 'Dolci', 'Bevande'];
export function foodImage(name?: string): string { return 'food/' + (name || 'margherita') + '.webp'; }
