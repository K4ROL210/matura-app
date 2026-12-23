# Matura w Pigułce

Aplikacja do nauki matematyki do matury. Czysty HTML, CSS i moduły ES: bez frameworków, bez kroku budowania, bez zależności. Hosting: GitHub Pages.

## Uruchomienie

`npx serve` w folderze projektu, potem adres z terminala (zwykle http://localhost:3000). Otwarcie `index.html` dwuklikiem nie działa, bo przeglądarka blokuje moduły ES z `file://`.

Ścieżki muszą być względne (`js/app.js`, nie `/js/app.js`), a importy z rozszerzeniem `.js`. GitHub Pages serwuje stronę z podfolderu `/nazwa-repo/` i rozróżnia wielkość liter w nazwach plików.

## Struktura

| Plik | Zawartość |
|---|---|
| `index.html` | szkielet obu ekranów (`#home`, `#lesson`) |
| `css/style.css` | wszystkie style, kolory jasne i ciemne w `:root` |
| `js/app.js` | wejście: ekran główny, adresy `#id-lekcji` i `#trening` |
| `js/lesson.js` | przebieg lekcji: stan `st`, rysowanie kroku, sprawdzanie odpowiedzi; także `$` i `cap` |
| `js/graph.js` | wykres SVG z przeciąganymi punktami |
| `js/math.js` | formatowanie liczb i wzorów, postacie funkcji `F`, `f()`, `lim()` |
| `js/training.js` | `GEN`: generatory losowych zadań |
| `js/storage.js` | postęp i seria dni w `localStorage` (klucz `mwp-1`) |
| `lessons/index.js` | `LESSONS`: lista lekcji w kolejności wyświetlania |
| `lessons/<dział>/*.js` | po jednym pliku na lekcję |

`app.js` importuje `lesson.js`, nigdy odwrotnie. Powrót na ekran główny idzie przez `onExit(home)`.

## Typy kroków

Pola wspólne: `t` (typ), `h` (nagłówek), `p` (tekst pomocniczy, może być `''`). Poza `say` każdy krok ma też `why` (wyjaśnienie po poprawnej odpowiedzi). `choice` i `num` mogą mieć `g:{form,o}`, czyli wykres pokazywany razem z wyjaśnieniem.

**`drag`**: ustawianie paraboli.
- `form`: `'k'` kanoniczna `{a,p,q}`, `'i'` iloczynowa `{a,u,v}` (u, v to miejsca zerowe), `'c'` tylko `y = x² − 2x + c`, `{c}`
- `from`: stan początkowy, `goal`: cel, `ctrl`: parametry z przyciskami +/−, `hint`: podpowiedź po błędzie
- `free:1` ukrywa przerywaną parabolę z celem
- parametry są całkowite, od −5 do 5, a `a` od −3 do 3 bez zera; cel musi mieścić się w tym zakresie. Parametry spoza `ctrl` muszą mieć w `from` tę samą wartość co w `goal`.

**`choice`**: pytanie z odpowiedziami.
- `opts`: `[tekst, wyjaśnienie błędu]`; poprawna odpowiedź to samo `[tekst]`
- `ok`: numer poprawnej, liczony od 0. Odpowiedzi nie są mieszane.

**`num`**: odpowiedź liczbowa.
- `ans`: liczba, `hint`: podpowiedź ogólna
- `trap`: `{'typowy błąd': 'podpowiedź'}`, np. `{'-7':'…'}` ze zwykłym minusem i kropką dziesiętną. Pole jest wymagane, w razie potrzeby `{}`.
- uczeń może wpisać `−3`, `2,5` albo `x=4`; ułamki typu `1/2` nie są obsługiwane

**`say`**: teoria. `rule` to wyróżniony wzór.

## Dodawanie lekcji

1. Utwórz `lessons/<dział>/<nazwa>.js`:

```js
import {f} from '../../js/math.js';

export default {id:'wzory-viete',name:'Wzory Viète’a',about:'Suma i iloczyn miejsc zerowych',steps:[
 {t:'say',h:'Nagłówek',rule:'x₁ + x₂ = −b/a',p:'Opis.'},
 {t:'num',h:`Podaj sumę miejsc zerowych ${f('x² − 5x + 6')}`,p:'',ans:5,trap:{'-5':'Zgubiony minus we wzorze.'},hint:'Skorzystaj z −b/a.',why:'−(−5)/1 = 5.'}
]};
```

2. Zaimportuj plik w `lessons/index.js` i dopisz go do `LESSONS`.
3. Przejdź lekcję w przeglądarce, także z błędnymi odpowiedziami.

`id` jest adresem i kluczem postępu: musi być unikalne, różne od `trening` i `start`, i nie wolno go później zmieniać. Postęp to numer kroku, więc nowe kroki dopisuj raczej na końcu lekcji.

## Styl

- Teksty po polsku. Minus w treści to `−`, przecinek dziesiętny. Wzory w zdaniach owijaj w `f('…')`.
- Wyjaśnienie błędu mówi, skąd się wziął, a nie tylko że odpowiedź jest zła.
