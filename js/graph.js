import {F,lim,s} from './math.js';

/* ---------- wykres ---------- */
const K=30,X=x=>180+x*K,Y=y=>180-y*K;
let uid=0;
export function graph(box,form,o,{goal,ctrl=[],on}={}){
 const id='g'+(++uid);let g='';
 for(let i=-5;i<=5;i++)g+=`<path d="M${X(i)} 0V360M0 ${Y(i)}H360" stroke="var(--grid)" stroke-width="1.5"/>`;
 g+='<path d="M0 180H352M180 360V8" stroke="var(--ink)" stroke-width="2"/><path d="M352 174l8 6-8 6zM174 8l6-8 6 8z" fill="var(--ink)"/><text x="346" y="200">x</text><text x="192" y="14">y</text>';
 for(const i of[-4,-2,2,4])g+=`<text x="${X(i)}" y="197" text-anchor="middle">${s(i)}</text><text x="172" y="${Y(i)+5}" text-anchor="end">${s(i)}</text>`;
 const d=q=>{let r='';for(let x=-6.5;x<=6.501;x+=.1)r+=(r?'L':'M')+X(x).toFixed(1)+' '+lim(Y(F[form].f(q,x)),4000).toFixed(1);return r};
 const pts=()=>form==='k'?[[o.p,o.q]]:form==='c'?[[1,o.c-1]]:[[o.u,0],[o.v,0]];
 const free=ctrl.length>0;
 box.innerHTML=`<svg class="graph" viewBox="0 0 360 360" role="img" aria-label="Wykres funkcji kwadratowej"><clipPath id="${id}"><rect width="360" height="360" rx="24"/></clipPath><g clip-path="url(#${id})">${g}${goal?`<path d="${d(goal)}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 7"/>`:''}<path class="c" fill="none" stroke="var(--red)" stroke-width="5"/>${pts().map((_,i)=>`<g class="${free?'h':''}" data-i="${i}"><circle r="26" fill="transparent"/><circle r="${free?11:7}" fill="var(--red)" stroke="var(--card)" stroke-width="3"/></g>`).join('')}</g></svg>`;
 const svg=box.firstChild,hs=[...svg.querySelectorAll('[data-i]')];
 const draw=()=>{svg.querySelector('.c').setAttribute('d',d(o));pts().forEach((p,i)=>hs[i].setAttribute('transform',`translate(${X(p[0])} ${Y(p[1])})`))};
 if(free)hs.forEach((h,i)=>{
  h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);e.preventDefault()};
  h.onpointermove=e=>{if(!h.hasPointerCapture(e.pointerId)||box.dataset.lock)return;
   const b=svg.getBoundingClientRect(),x=lim(Math.round(((e.clientX-b.left)/b.width*360-180)/K),5),y=lim(Math.round((180-(e.clientY-b.top)/b.height*360)/K),5);
   if(form==='k'){o.p=x;o.q=y}else if(form==='c')o.c=y+1;else o[i?'v':'u']=x;
   draw();on&&on()}});
 draw();return draw}
