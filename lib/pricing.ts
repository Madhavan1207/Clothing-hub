import {BY_ID,VAR,OFFERS} from './data'
export type Line={sku:string;qty:number}
export function totals(lines:Line[],coupon:string){
 const ok=lines.filter(l=>VAR[l.sku]&&l.qty>0);let subtotal=0;const per:Record<string,number>={}
 for(const l of ok){const p=BY_ID[VAR[l.sku].productId];subtotal+=p.pricePaise*l.qty;for(const [k,o] of Object.entries(OFFERS))if(o.ids.includes(p.id))per[k]=(per[k]||0)+l.qty}
 let combo=0;const detail:Record<string,number>={}
 for(const [k,o] of Object.entries(OFFERS)){const n=per[k]||0,g=Math.floor(n/o.k);if(!g)continue
  const prices:number[]=[];for(const l of ok){const p=BY_ID[VAR[l.sku].productId];if(o.ids.includes(p.id))for(let i=0;i<l.qty;i++)prices.push(p.pricePaise)}
  prices.sort((a,b)=>b-a);const d=prices.slice(0,g*o.k).reduce((a,b)=>a+b,0)-g*o.price;detail[k]=d;combo+=d}
 const after=subtotal-combo,cp=coupon==='MAMBA10'?Math.round(after*0.1):0
 return{subtotal,combo,detail,after,coupon:cp,total:after-cp,units:ok.reduce((a,l)=>a+l.qty,0),per}}
