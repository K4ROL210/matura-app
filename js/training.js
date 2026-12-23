import {F,f,poly,s} from './math.js';

/* ---------- losowy trening ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),nz=(a,b)=>R(a,b)||1;
export const GEN=[
 ()=>{const p=nz(-6,6),q=nz(-6,6);return{t:'num',h:`Podaj p, czyli pierwszą współrzędną wierzchołka paraboli ${f(F.k.t({a:nz(-3,3),p,q}))}`,p:'',ans:p,trap:{[-p]:'Znak w nawiasie jest odwrócony.',[q]:'To druga współrzędna wierzchołka.'},hint:'Dla jakiego x nawias jest równy 0?',why:`Nawias zeruje się dla x = ${s(p)}.`}},
 ()=>{const a=nz(-3,3),p=nz(-6,6),q=nz(-9,9),w=a>0?'najmniejszą':'największą';return{t:'num',h:`Podaj ${w} wartość funkcji ${f(F.k.t({a,p,q}))}`,p:'',ans:q,trap:{[p]:'To argument x, a nie wartość funkcji.',[-q]:'Liczba za nawiasem nie zmienia znaku.'},hint:'Wartość w wierzchołku to q.',why:`Wierzchołek to (${s(p)}, ${s(q)}), więc szukana wartość to ${s(q)}.`}},
 ()=>{const a=nz(-3,3),b=nz(-7,7),c=nz(-5,5),d=b*b-4*a*c;return{t:'num',h:`Oblicz deltę dla ${f(poly(a,b,c))}`,p:'',ans:d,trap:{[b*b+4*a*c]:'Sprawdź znak wyrażenia −4ac.',[-b*b-4*a*c]:'Kwadrat liczby ujemnej jest dodatni.'},hint:`a = ${s(a)}, b = ${s(b)}, c = ${s(c)}. Policz b² − 4ac.`,why:`Δ = ${b*b} ${-4*a*c<0?'−':'+'} ${Math.abs(4*a*c)} = ${s(d)}.`}},
 ()=>{const m=nz(-4,5),d=R(1,5),u=m-d,v=m+d;return{t:'num',h:`Miejsca zerowe funkcji kwadratowej to ${s(u)} i ${s(v)}. Oś symetrii ma równanie x = ?`,p:'',ans:m,trap:{[2*m]:'To suma. Podziel ją przez 2.',[d]:'To połowa odległości między miejscami zerowymi.'},hint:'Szukasz środka między miejscami zerowymi.',why:`Suma miejsc zerowych to ${s(2*m)}, a jej połowa to ${s(m)}.`}},
 ()=>{const goal={a:nz(-2,2),p:nz(-4,4),q:nz(-3,3)};return{t:'drag',h:'Dopasuj parabolę do przerywanej',p:'Przeciągnij wierzchołek, a ramiona ustaw przez a.',form:'k',from:{a:1,p:0,q:0},goal,ctrl:['p','q','a'],hint:'Najpierw wierzchołek, potem kierunek i szerokość ramion.',why:`Wzór tej paraboli to ${F.k.t(goal)}.`}}
];
