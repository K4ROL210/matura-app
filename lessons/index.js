/* ---------- LEKCJE: treść jest w plikach w podfolderach ----------
 drag   – wykres do ustawienia: form (k kanoniczna, i iloczynowa, c wyraz wolny), from, goal, ctrl
 choice – pytanie: opts [[tekst, wyjaśnienie błędu]], ok = numer poprawnej
 num    – odpowiedź liczbowa: ans, trap {typowy błąd: podpowiedź}
 say    – teoria: rule
 why    – wyjaśnienie po poprawnej odpowiedzi, g – wykres pokazywany razem z nim */

/* Kolejność na tej liście to kolejność lekcji na ekranie głównym. */
import kanoniczna from './funkcja-kwadratowa/kanoniczna.js';
import iloczynowa from './funkcja-kwadratowa/iloczynowa.js';
import delta from './funkcja-kwadratowa/delta.js';

export const LESSONS=[kanoniczna,iloczynowa,delta];
