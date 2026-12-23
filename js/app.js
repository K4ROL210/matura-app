import {F} from './math.js';
import {graph} from './graph.js';
import {mem,streak} from './storage.js';
import {$,cap,open,close,onExit,currentId,snapshot,restore} from './lesson.js';
import {LESSONS} from '../lessons/index.js';

/* ---------- ekran główny ---------- */
const ho={a:1,p:1,q:-3},hf=()=>$('heroF').textContent=F.k.t(ho);
graph($('heroG'),'k',ho,{ctrl:['p'],on:hf});hf();
function home(){
 close();$('lesson').hidden=true;$('home').hidden=false;
 const next=LESSONS.find(l=>(mem.done[l.id]||0)<l.steps.length),any=Object.keys(mem.done).length;
 $('start').textContent=!any?'Zacznij pierwszą lekcję':next?'Kontynuuj: '+next.name:'Losowy trening';
 $('start').onclick=()=>open(next?next.id:'trening');
 const n=streak();$('streak').textContent=n?`Seria: ${n} ${n===1?'dzień':'dni'} z rzędu`:'Ukończ lekcję, żeby zacząć serię dni';
 $('list').innerHTML=LESSONS.map(l=>`<button class="les" data-l="${l.id}"><div><b>${l.name}</b><span>${l.about}</span></div><div class="cap" role="img" aria-label="Ukończono ${mem.done[l.id]||0} z ${l.steps.length}">${cap(l.steps.length,mem.done[l.id]||0)}</div></button>`).join('')+'<button class="les" data-l="trening"><div><b>Losowy trening</b><span>Pięć zadań, za każdym razem innych</span></div><span>Bez limitu</span></button>';
 for(const b of $('list').children)b.onclick=()=>open(b.dataset.l);
}
onExit(home);

/* ---------- adres (#id-lekcji) i start ---------- */
const route=()=>{const h=location.hash.slice(1);if(currentId()&&h===currentId())return;LESSONS.some(l=>l.id===h)||h==='trening'?open(h):home()};
addEventListener('hashchange',route);
const hot=window.claude?.hot,boot=d=>{if(d&&d.st&&(d.st.steps||LESSONS.some(l=>l.id===d.st.id)))restore(d.st);else route()};
hot?.snapshot?.(snapshot);
hot?.ready?hot.ready(boot):boot(hot?.data);
