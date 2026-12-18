'use client'
import Link from 'next/link';import {useSearchParams} from 'next/navigation';import {useState,useRef} from 'react'
import {BY_ID,VAR,BRANCHES,inr} from '@/lib/data';import {useS} from '@/lib/store';import {totals} from '@/lib/pricing';import {Ph,useMounted} from '@/components'
const F0={name:'',phone:'',street:'',city:'',state:'',pin:''},SAMPLE={name:'Demo Customer',phone:'9000000000',street:'12 Sample Road',city:'Mumbai',state:'Maharashtra',pin:'400081'}
export default function Cart(){
 const{lines,coupon,msg,apply,removeCoupon,setQty,remove,toggleWish,add,clearBag,say}=useS();const m=useMounted();const sp=useSearchParams()
 const[co,sco]=useState(sp.get('checkout')==='1');const[code,sc]=useState('');const[f,sf]=useState(F0);const[mode,sm]=useState('delivery');const[br,sb]=useState('');const[pay,spay]=useState('upi');const[er,se]=useState<Record<string,string>>({});const[done,sd]=useState(false);const busy=useRef(false);const[undo,su]=useState<any>(null)
 if(!m)return null
 if(done)return <div className="py-20 text-center"><h1 className="text-3xl font-bold">Demo Order Successful!</h1><p className="my-2">Thank you for shopping with Mamba Boutique.</p><p className="font-bold">Order ID — DEMO-1024</p><Link href="/shop" className="btn mt-4">Continue Shopping</Link></div>
 const live=lines.filter(l=>VAR[l.sku]);const t=totals(live,coupon)
 if(!live.length)return <div className="py-20 text-center"><h1 className="mb-3 text-2xl font-bold">Your bag is empty</h1><Link className="btn" href="/shop?tag=new">Shop New Arrivals</Link></div>
 const short=(b:string)=>live.filter(l=>VAR[l.sku].stock[b]<l.qty)
 const place=()=>{if(busy.current)return;const e:Record<string,string>={};if(!f.name.trim())e.name='Required';if(!/^\d{10}$/.test(f.phone))e.phone='Enter 10 digits'
  if(mode==='delivery'){['street','city','state'].forEach(k=>!f[k].trim()&&(e[k]='Required'));if(!/^\d{6}$/.test(f.pin))e.pin='Enter 6-digit PIN'}else{if(!br)e.br='Choose a branch';else if(short(br).length)e.br='Not all items are available at this branch. Choose delivery instead.'}
  se(e);if(Object.keys(e).length)return;busy.current=true;setTimeout(()=>{clearBag();sd(true);busy.current=false},400)}
 const inp=(k:string,l:string)=><label className="block text-sm">{l}<input value={f[k]} onChange={e=>sf({...f,[k]:e.target.value})} className="mt-1 block min-h-11 w-full border px-2"/>{er[k]&&<span role="alert" className="text-xs text-red">{er[k]}</span>}</label>
 const sum=<aside className="h-fit bg-soft p-4"><h2 className="mb-2 font-bold">Summary</h2>{[['Subtotal',t.subtotal],...(t.combo?[['Combo savings',-t.combo]]:[]),...(t.coupon?[['MAMBA10',-t.coupon]]:[]),['Delivery',0]].map(([a,b]:any)=><p key={a} className="flex justify-between text-sm"><span>{a}</span><span>{b<0?'−'+inr(-b):b===0&&a==='Delivery'?'₹0 (demo)':inr(b)}</span></p>)}<p className="mt-2 flex justify-between border-t pt-2 text-lg font-bold"><span>Total</span><span>{inr(t.total)}</span></p>{t.combo>0&&<p className="text-sm font-semibold text-green">You save {inr(t.combo+t.coupon)}</p>}</aside>
 const tracks=t.per.tracks||0
 return <div className="py-8"><h1 className="mb-5 text-3xl font-bold">{co?'Checkout':'Your Bag'}</h1>
 <div className="grid gap-8 lg:grid-cols-[1fr_340px]"><div>
 {!co&&<>{tracks%2===1&&<p className="mb-3 font-semibold text-green">You’re one item away from saving ₹199! <Link className="underline" href="/combos?offer=tracks">Complete Your Combo</Link></p>}
 {live.map(l=>{const v=VAR[l.sku],p=BY_ID[v.productId];return <div key={l.sku} className="flex gap-3 border-b py-3"><Ph p={p} hex={v.colourHex} cls="w-20"/><div className="flex-1 text-sm"><Link href={`/products/${p.slug}`} className="font-semibold">{p.title}</Link><p>{v.colourName} · {v.size}</p><p>{inr(p.pricePaise*l.qty)}</p><div className="mt-1 flex items-center gap-2"><button className="chip" aria-label="Decrease" disabled={l.qty<2} onClick={()=>setQty(l.sku,l.qty-1)}>−</button>{l.qty}<button className="chip" aria-label="Increase" onClick={()=>setQty(l.sku,l.qty+1)}>+</button></div>
 <button className="mr-3 underline" onClick={()=>{remove(l.sku);su(l)}}>Remove</button><button className="underline" onClick={()=>{toggleWish(p.id);remove(l.sku)}}>Move to wishlist</button></div></div>})}
 {undo&&<p className="py-2 text-sm">Item removed. <button className="underline" onClick={()=>{add(undo.sku,undo.qty);su(null)}}>Undo</button></p>}
 <div className="my-4 flex gap-2"><input value={code} onChange={e=>sc(e.target.value)} placeholder="Coupon code (MAMBA10)" aria-label="Coupon code" className="min-h-11 flex-1 border px-2"/><button className="btn" onClick={()=>apply(code)}>Apply</button>{coupon&&<button className="btn btn2" onClick={removeCoupon}>Remove</button>}</div>{msg&&<p className="text-sm" role="status">{msg}</p>}
 <Link href="/shop" className="underline">Continue shopping</Link></>}
 {co&&<div className="space-y-3"><p className="bg-black p-2 text-center text-sm text-white">Demo checkout • No payment or order will be processed</p><button className="btn btn2" onClick={()=>sf(SAMPLE)}>Use Sample Details</button>
 {inp('name','Full name')}{inp('phone','Contact number')}<div className="flex gap-2">{['delivery','pickup'].map(x=><button key={x} aria-pressed={mode===x} className="chip" onClick={()=>sm(x)}>{x==='delivery'?'Home Delivery':'Store Pickup'}</button>)}</div>
 {mode==='delivery'?<>{inp('street','Street address')}{inp('city','City')}{inp('state','State')}{inp('pin','PIN code')}</>:<div>{BRANCHES.map(b=><label key={b.id} className="block py-1 text-sm"><input type="radio" name="br" checked={br===b.id} onChange={()=>sb(b.id)} className="mr-2"/>{b.name} {short(b.id).length?'(some items unavailable)':'(all available)'}</label>)}{er.br&&<p role="alert" className="text-xs text-red">{er.br}</p>}</div>}
 <div className="flex gap-2">{[['upi','UPI (simulated)'],['cod','Cash on Delivery (simulated)']].map(([k,l])=><button key={k} aria-pressed={pay===k} className="chip text-sm" onClick={()=>spay(k)}>{l}</button>)}</div><p className="text-xs">No card numbers, UPI IDs, PINs or OTPs are requested.</p>
 <button className="btn w-full" onClick={place}>Place Demo Order</button><button className="underline" onClick={()=>sco(false)}>← Back to bag</button></div>}</div>
 <div>{sum}{!co&&<button className="btn mt-3 w-full" onClick={()=>sco(true)}>Proceed to Checkout</button>}</div></div></div>}
