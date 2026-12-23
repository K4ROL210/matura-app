/* ---------- pamięć postępu (ta przeglądarka) ---------- */
const KEY='mwp-1';
export let mem={done:{},days:[]};try{mem={...mem,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}};
export const day=(b=0)=>{const d=new Date();d.setDate(d.getDate()-b);return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
export const streak=()=>{let n=0,b=mem.days.includes(day())?0:1;while(mem.days.includes(day(b))){n++;b++}return n};
