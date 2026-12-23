import {F,NAME,f,lim,s} from './math.js';
import {graph} from './graph.js';
import {GEN} from './training.js';
import {mem,save,day} from './storage.js';
import {LESSONS} from '../lessons/index.js';

export const $=i=>document.getElementById(i);
/* paski postępu w kształcie kapsułki: k z n wypełnionych */
export const cap=(n,k)=>Array.from({length:n},(_,i)=>`<i class="${i<k?'on':''}"></i>`).join('');

/* ---------- stan otwartej lekcji (null = ekran główny) ---------- */
let st=null;
let goHome=()=>{};
/* app.js podaje tu funkcję rysującą ekran główny */
export const onExit=fn=>{goHome=fn};
export const close=()=>{st=null};
export const currentId=()=>st&&st.id;
export const snapshot=()=>({st});
export const restore=saved=>{st=saved;show()};

export function open(id){
 const l=LESSONS.find(x=>x.id===id);if(!l&&id!=='trening')return goHome();
 const had=l?mem.done[id]||0:0;
 st={id,i:l&&had<l.steps.length?had:0,first:0,asked:0,steps:l?null:GEN.map(g=>g()).sort(()=>Math.random()-.5)};
 fresh();if(location.hash!=='#'+id)location.hash=id;show()}
const steps=()=>st.steps||LESSONS.find(l=>l.id===st.id).steps;
function fresh(){const q=steps()[st.i];Object.assign(st,{wrong:0,ok:false,sel:-1,val:'',o:q&&q.from?{...q.from}:null,msg:''})}

/* ---------- krok lekcji ---------- */
const readout=q=>{let t=f(F[q.form].t(st.o));if(q.form==='c'){const d=4-4*st.o.c;t+=`<br>Δ = ${s(d)}, miejsc zerowych: ${d>0?2:d===0?1:0}`}return t};
function show(){
 $('home').hidden=true;$('lesson').hidden=false;
 const all=steps(),q=all[st.i];$('prog').innerHTML=cap(all.length,st.i+(st.ok?1:0));
 if(!q){$('foot').hidden=true;$('stage').innerHTML=`<div class="end"><div class="cap">${cap(all.length,all.length)}</div><h1>Pigułka przyjęta</h1><p>${st.asked?`Za pierwszym razem: ${st.first} z ${st.asked} zadań.`:'Lekcja ukończona.'}</p><button class="go" id="fin">Wróć do lekcji</button><button class="ghost" id="more">${st.id==='trening'?'Kolejne pięć zadań':'Powtórz tę lekcję'}</button></div>`;
  $('fin').onclick=leave;$('more').onclick=()=>open(st.id);return}
 $('foot').hidden=false;
 const fig=q.t==='drag'||(st.ok&&q.g);
 const ans=q.t==='choice'?q.opts.map((o,i)=>`<button class="opt" data-o="${i}" aria-pressed="${st.sel===i}" ${st.ok?'disabled':''}>${o[0]}</button>`).join('')
  :q.t==='num'?`<label for="num">Twoja odpowiedź</label><input id="num" autocomplete="off" autocapitalize="off" ${st.ok?'disabled':''}>`
  :q.t==='drag'?q.ctrl.map(c=>`<div class="st"><span>${NAME[c]} =</span><button data-c="${c}" data-d="-1" aria-label="Zmniejsz ${NAME[c]}">−</button><output id="o-${c}"></output><button data-c="${c}" data-d="1" aria-label="Zwiększ ${NAME[c]}">+</button></div>`).join(''):'';
 $('stage').innerHTML=`<div class="step ${fig?'':'solo'}">${fig?`<div class="fig"><div id="g"></div><p class="live" id="rd" aria-live="polite"></p></div>`:''}<div class="txt"><div class="ask"><h2>${q.h}</h2>${q.rule?`<div class="rule f">${q.rule}</div>`:''}${q.p?`<p>${q.p}</p>`:''}</div>${ans?`<div class="ans">${ans}</div>`:''}</div></div>`;
 if(q.t==='drag'){
  const up=()=>{$('rd').innerHTML=readout(q);q.ctrl.forEach(c=>$('o-'+c).textContent=s(st.o[c]))};
  const draw=graph($('g'),q.form,st.o,{goal:q.free?null:q.goal,ctrl:q.ctrl,on:()=>{up();clear()}});up();
  if(st.ok)$('g').dataset.lock=1;
  document.querySelectorAll('[data-c]').forEach(b=>{b.disabled=st.ok;b.onclick=()=>{const c=b.dataset.c,m=c==='a'?3:5;let n=st.o[c]+ +b.dataset.d;if(c==='a'&&n===0)n+=+b.dataset.d;st.o[c]=lim(n,m);draw();up();clear()}});
 }else if(fig){graph($('g'),q.g.form,{...q.g.o});$('rd').innerHTML=f(F[q.g.form].t(q.g.o))}
 document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{st.sel=+b.dataset.o;document.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x===b));clear()});
 const n=$('num');if(n){n.value=st.val;n.oninput=()=>{st.val=n.value;clear()};n.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();act()}}}
 foot()}
const clear=()=>{st.msg='';foot()};
function foot(){
 const q=steps()[st.i],ready=st.ok||q.t==='say'||q.t==='drag'||(q.t==='choice'?st.sel>=0:st.val.trim()!=='');
 $('foot').className='foot'+(st.ok?' ok':st.msg?' no':'');
 $('fb').innerHTML=st.ok?`<b>${st.shown?'Tak to działa.':'Dobrze!'}</b> ${q.why}`:st.msg;
 $('act').textContent=st.ok||q.t==='say'?'Dalej':'Sprawdź';$('act').disabled=!ready;$('show').hidden=st.ok||st.wrong<2}
function solved(){st.ok=true;st.asked++;if(!st.wrong)st.first++;show();$('act').focus({preventScroll:true})}
function act(){
 const q=steps()[st.i];
 if(st.ok||q.t==='say'){st.i++;st.shown=false;
  if(!st.steps){mem.done[st.id]=Math.max(mem.done[st.id]||0,st.i)}
  if(st.i>=steps().length&&!mem.days.includes(day()))mem.days.push(day());
  save();fresh();show();scrollTo(0,0);return}
 let ok=false,msg=q.hint;
 if(q.t==='drag'){const k=Object.keys(q.goal);ok=k.every(c=>st.o[c]===q.goal[c])||(q.form==='i'&&st.o.u===q.goal.v&&st.o.v===q.goal.u)}
 if(q.t==='choice'){if(st.sel<0)return;ok=st.sel===q.ok;msg=q.opts[st.sel][1]}
 if(q.t==='num'){const v=st.val.trim().replace(/[−–]/g,'-').replace(',','.').replace(/\s/g,'').replace(/^[a-z]=/i,'');if(!v)return;const n=Number(v);
  if(Number.isNaN(n)){st.msg='Wpisz samą liczbę, na przykład −3 albo 2,5.';foot();return}
  ok=n===q.ans;msg=q.trap[String(n)]||q.hint}
 if(ok)return solved();
 st.wrong++;st.msg='<b>Jeszcze nie.</b> '+msg;foot()}
$('act').onclick=act;
$('show').onclick=()=>{const q=steps()[st.i];st.shown=true;if(q.t==='drag')st.o={...q.goal};if(q.t==='choice')st.sel=q.ok;if(q.t==='num')st.val=s(q.ans);solved()};
const leave=()=>{history.replaceState(null,'','#start');goHome();scrollTo(0,0)};
$('quit').onclick=leave;
