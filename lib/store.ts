import {create} from 'zustand';import {persist} from 'zustand/middleware'
import {VAR,tot} from './data';import type {Line} from './pricing'
type S={lines:Line[];wish:string[];recent:string[];coupon:string;msg:string;toast:string;
 add:(sku:string,qty?:number)=>boolean;setQty:(sku:string,q:number)=>void;remove:(sku:string)=>void;toggleWish:(id:string)=>void;seen:(id:string)=>void
 apply:(c:string)=>void;removeCoupon:()=>void;say:(t:string)=>void;clearBag:()=>void;reset:()=>void}
let tm:any
export const useS=create<S>()(persist((set,get)=>({lines:[],wish:[],recent:[],coupon:'',msg:'',toast:'',
 say:t=>{set({toast:t});clearTimeout(tm);tm=setTimeout(()=>set({toast:''}),2500)},
 add:(sku,qty=1)=>{const v=VAR[sku];if(!v)return false;const cur=get().lines.find(l=>l.sku===sku)?.qty||0
  if(cur+qty>tot(v)){get().say(`Only ${tot(v)} available (sample stock)`);return false}
  set({lines:cur?get().lines.map(l=>l.sku===sku?{...l,qty:cur+qty}:l):[...get().lines,{sku,qty}]});get().say('Added to bag');return true},
 setQty:(sku,q)=>{const v=VAR[sku];if(!v)return;set({lines:get().lines.map(l=>l.sku===sku?{...l,qty:Math.max(1,Math.min(q,tot(v)))}:l)})},
 remove:sku=>set({lines:get().lines.filter(l=>l.sku!==sku)}),
 toggleWish:id=>{const w=get().wish;set({wish:w.includes(id)?w.filter(x=>x!==id):[...w,id]});get().say(w.includes(id)?'Removed from wishlist':'Saved to wishlist')},
 seen:id=>set({recent:[id,...get().recent.filter(x=>x!==id)].slice(0,6)}),
 apply:c=>{const x=c.trim().toUpperCase();if(get().coupon)return set({msg:'Coupon already applied'});if(x!=='HUB10')return set({msg:'Invalid coupon code'});set({coupon:x,msg:'HUB10 applied'})},
 removeCoupon:()=>set({coupon:'',msg:'Coupon removed'}),clearBag:()=>set({lines:[],coupon:'',msg:''}),
 reset:()=>set({lines:[],wish:[],recent:[],coupon:'',msg:''})}),
 {name:'clothinghub-demo',partialize:s=>({lines:s.lines,wish:s.wish,recent:s.recent,coupon:s.coupon}),
  merge:(p:any,c)=>({...c,...p,lines:(p?.lines||[]).filter((l:Line)=>VAR[l.sku]).map((l:Line)=>({...l,qty:Math.min(l.qty,tot(VAR[l.sku]))})).filter((l:Line)=>l.qty>0)})}))
