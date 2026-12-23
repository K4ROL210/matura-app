/* ---------- zapis wzorów ---------- */
export const s=n=>(n<0?'−':'')+String(Math.abs(n)).replace('.',',');
export const co=a=>a===1?'':a===-1?'−':s(a);
export const br=p=>p===0?'x':`(x ${p>0?'−':'+'} ${s(Math.abs(p))})`;
export const plus=n=>n?` ${n<0?'−':'+'} ${s(Math.abs(n))}`:'';
export const F={
 k:{f:(o,x)=>o.a*(x-o.p)**2+o.q,t:o=>`y = ${co(o.a)}${br(o.p)}²${plus(o.q)}`},
 i:{f:(o,x)=>o.a*(x-o.u)*(x-o.v),t:o=>`y = ${co(o.a)}${br(o.u)}${br(o.v)}`},
 c:{f:(o,x)=>x*x-2*x+o.c,t:o=>`y = x² − 2x${plus(o.c)}`}
};
export const poly=(a,b,c)=>`${co(a)}x²${b?` ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}x`:''}${plus(c)}`;
export const f=t=>`<span class="f">${t}</span>`;
export const NAME={a:'a',p:'p',q:'q',u:'x₁',v:'x₂',c:'c'};

/* przycina n do przedziału [−m, m] */
export const lim=(n,m)=>Math.max(-m,Math.min(m,n));
