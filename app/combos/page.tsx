'use client'
import {useSearchParams,useRouter} from 'next/navigation';import {useState} from 'react'
import Link from 'next/link';import {BY_ID,VAR,OFFERS,inr} from '@/lib/data';import {useS} from '@/lib/store';import {Modal,Picker,Ph,useMounted} from '@/components'
export default function Combos(){
 const sp=useSearchParams(),r=useRouter(),m=useMounted();const k=(sp.get('offer')==='shirts'?'shirts':sp.get('offer')==='tracks'?'tracks':'') as ''|'tracks'|'shirts'
 const{add,lines}=useS();const[tray,st]=useState<string[]>([]);const[pk,sp2]=useState(sp.get('product')||'');const[rep,sr]=useState(-1)
 if(!k)return <div className="py-8"><h1 className="mb-5 text-3xl font-bold">Combo Offers</h1><div className="grid gap-4 md:grid-cols-2">{(['tracks','shirts'] as const).map(o=><div key={o} className="bg-soft p-6"><h2 className="bebas text-4xl">{OFFERS[o].title}</h2><Link className="btn mt-3" href={`/combos?offer=${o}`}>Build Your Combo</Link></div>)}</div></div>
 const o=OFFERS[k],reg=tray.reduce((a,s)=>a+BY_ID[VAR[s].productId].pricePaise,0),full=tray.length>=o.k,inBag=m?lines.filter(l=>o.ids.includes(VAR[l.sku]?.productId)).reduce((a,l)=>a+l.qty,0):0
 const used=(s:string)=>tray.filter(x=>x===s).length
 const fill=(sku:string)=>{if(used(sku)+(lines.find(l=>l.sku===sku)?.qty||0)+1>VAR[sku].stock.thane+VAR[sku].stock.mulund)return useS.getState().say('No more stock for that variant');st(rep>=0?tray.map((x,i)=>i===rep?sku:x):[...tray,sku]);sr(-1);sp2('')}
 const commit=()=>{tray.forEach(s=>add(s));st([]);r.push('/cart')}
 const need=o.k-tray.length
 return <div className="py-6"><Link href="/combos" className="text-sm underline">← All combos</Link><h1 className="mt-2 text-3xl font-bold">{o.title}</h1>
 {inBag%o.k>0&&<p className="my-2 font-semibold text-green">{k==='tracks'?'You’re one item away from saving ₹199!':`You’re ${o.k-inBag%o.k} away from your offer.`} Complete Your Combo.</p>}
 <div className="sticky top-24 z-30 my-4 border bg-white p-3"><p className="font-semibold" aria-live="polite">{tray.length} of {o.k} selected {need===1&&'· Select one more to unlock your offer'}</p><div className="my-2 h-2 bg-soft"><div className="h-2 bg-black transition-all duration-300" style={{width:`${Math.min(100,tray.length/o.k*100)}%`}}/></div>
 <div className="flex flex-wrap gap-2">{tray.map((s,i)=>{const v=VAR[s],p=BY_ID[v.productId];return <div key={i} className="flex items-center gap-2 border p-1 text-xs"><Ph p={p} hex={v.colourHex} cls="w-9"/><span>{p.title}<br/>{v.colourName}, {v.size}</span><button className="underline" onClick={()=>{sr(i);sp2(p.id)}}>Replace</button><button aria-label="Remove" className="px-1" onClick={()=>st(tray.filter((_,j)=>j!==i))}>✕</button></div>})}</div>
 {full?<div className="mt-2"><b className="text-green">Combo Unlocked!</b> <s>{inr(reg)}</s> <b>{inr(o.price)}</b> · Save {inr(reg-o.price)}</div>:<p className="mt-2 text-sm">Regular total {inr(reg)} · Save {inr(o.k*(k==='tracks'?69900:50000)-o.price)} when complete</p>}
 <button className="btn mt-2" disabled={!full} onClick={commit}>Add Combo to Bag</button></div>
 <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{o.ids.map(i=>{const p=BY_ID[i];return <button key={i} disabled={full&&rep<0} className="text-left disabled:opacity-40" onClick={()=>sp2(i)}><Ph p={p}/><b className="mt-1 block text-sm">{p.title}</b><span className="text-sm">{inr(p.pricePaise)}</span></button>})}</div>
 {pk&&<Modal title={BY_ID[pk].title} onClose={()=>{sp2('');sr(-1)}}><Picker p={BY_ID[pk]} cta="Fill slot" init={{c:sp.get('colour')||undefined,s:sp.get('size')||undefined}} onPick={fill}/></Modal>}</div>}
