'use client'
import Link from 'next/link';import {useEffect,useState,ReactNode} from 'react';import {useRouter} from 'next/navigation'
import {P,PRODUCTS,BY_ID,BRANCHES,CATS,inr,off,tot} from '@/lib/data';import {useS} from '@/lib/store';import {totals} from '@/lib/pricing'
export const useMounted=()=>{const[m,s]=useState(false);useEffect(()=>s(true),[]);return m}
const IMG:Record<string,string[]>={shirts:['cat-shirts','men-1','men-2','men-3'],'cargo-pants':['cat-cargo','men-1','men-3','look-cargo'],'track-pants':['cat-track','men-2','men-3','men-1'],jeans:['cat-jeans','men-3','men-1','men-2'],zippers:['cat-zippers','men-2','men-1','men-3'],kurtas:['cat-kurtas','look-kurta','wedding','cat-kurtas'],'kids-wear':['kids-1','kids-2','look-kids','kids-1'],footwear:['cat-footwear','look-cargo','cat-footwear','cat-footwear'],caps:['cat-caps','men-1','cat-caps','men-2']}
export const pimg=(p:P,v=0)=>{const l=IMG[p.category]||IMG.shirts;const n=parseInt(p.id.slice(1));return '/images/'+(v===0&&n%3===0?l[0]:l[(n+v)%l.length])+'.jpg'}
export function Ph({p,hex,view=0,cls='',src}:{p:P;hex?:string;view?:number;cls?:string;src?:string}){
 const tint=hex&&hex!==p.colours[0].h
 return <div className={'relative aspect-[4/5] overflow-hidden bg-soft '+cls}>
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img src={src||pimg(p,view)} alt={`${p.title}, ${['front','back','model','fabric'][view]} view (sample image)`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" onError={e=>{(e.target as HTMLImageElement).style.display='none'}}/>
 {tint&&<div aria-hidden style={{background:hex}} className="absolute inset-0 opacity-25 mix-blend-multiply"/>}
 <span className="absolute bottom-2 left-2 bg-white/80 px-1 text-[10px] uppercase tracking-wide">{['Front','Back','Model','Fabric'][view]}</span></div>}
export function Modal({title,onClose,children,wide}:{title:string;onClose:()=>void;children:ReactNode;wide?:boolean}){
 useEffect(()=>{const k=(e:KeyboardEvent)=>e.key==='Escape'&&onClose();const f=document.activeElement as HTMLElement;addEventListener('keydown',k);return()=>{removeEventListener('keydown',k);f?.focus?.()}},[onClose])
 return <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" onClick={onClose}><div role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.stopPropagation()} className={'max-h-[92vh] w-full overflow-auto bg-white p-5 '+(wide?'max-w-3xl':'max-w-md')}>
 <div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-bold">{title}</h2><button autoFocus aria-label="Close" className="chip" onClick={onClose}>✕</button></div>{children}</div></div>}
export function Price({p,qty=1}:{p:P;qty?:number}){const d=off(p);return <span className="flex flex-wrap items-baseline gap-2"><b>{inr(p.pricePaise*qty)}</b>{d>0&&<><s className="text-sm text-neutral-500">{inr(p.mrpPaise*qty)}</s><span className="text-sm font-semibold text-red">{d}% off</span></>}</span>}
export function Picker({p,onPick,cta='Add to Bag',init}:{p:P;onPick:(sku:string)=>void;cta?:string;init?:{c?:string;s?:string}}){
 const[c,sc]=useState(init?.c||p.colours[0].n);const[s,ss]=useState(init?.s||'');const[err,se]=useState(false)
 const vs=p.variants.filter(v=>v.colourName===c)
 return <div><p className="mb-1 text-sm font-semibold">Colour: {c}</p><div className="mb-3 flex gap-2">{p.colours.map(x=><button key={x.n} aria-label={x.n} aria-pressed={c===x.n} title={x.n} onClick={()=>{sc(x.n);const v=p.variants.find(v=>v.colourName===x.n&&v.size===s);if(!v||!tot(v))ss('')}} style={{background:x.h}} className={'h-11 w-11 rounded-full border-2 '+(c===x.n?'border-gold ring-2 ring-black':'border-neutral-300')}/>)}</div>
 <p className="mb-1 flex gap-3 text-sm font-semibold">Size {err&&<span className="text-red" role="alert">Choose a size</span>}</p>
 <div className="mb-3 flex flex-wrap gap-2">{vs.map(v=><button key={v.size} disabled={!tot(v)} title={tot(v)?'':'Sold out in this colour (sample stock)'} aria-pressed={s===v.size} className="chip" onClick={()=>{ss(v.size);se(false)}}>{v.size}</button>)}</div>
 <button className="btn w-full" onClick={()=>{const v=vs.find(v=>v.size===s);if(!v)return se(true);onPick(v.sku)}}>{cta}</button></div>}
export function Card({p}:{p:P}){
 const{wish,toggleWish,add}=useS();const m=useMounted();const[q,sq]=useState(false);const saved=m&&wish.includes(p.id)
 return <div className="group relative"><Link href={`/products/${p.slug}`} className="block"><div className="relative"><Ph p={p} cls="group-hover:opacity-0 absolute inset-0 z-10 bg-soft"/><Ph p={p} view={1}/></div>
 {p.tags.includes('new')&&<span className="absolute left-2 top-2 z-20 bg-black px-2 py-0.5 text-xs text-white">NEW</span>}
 <h3 className="mt-2 text-sm font-semibold">{p.title}</h3></Link><Price p={p}/>
 <div className="mt-1 flex gap-1">{p.colours.map(c=><span key={c.n} title={c.n} style={{background:c.h}} className="h-3 w-3 rounded-full border"/>)}</div>
 <button aria-label={saved?`Remove ${p.title} from wishlist`:`Save ${p.title} to wishlist`} onClick={()=>toggleWish(p.id)} className="absolute right-1 top-1 z-20 h-11 w-11 text-xl">{saved?'♥':'♡'}</button>
 <button className="btn btn2 mt-2 w-full" onClick={()=>sq(true)}>Quick Add</button>
 {q&&<Modal title={p.title} onClose={()=>sq(false)}><Picker p={p} onPick={sku=>{if(add(sku))sq(false)}}/></Modal>}</div>}
export const Grid=({ps}:{ps:P[]})=><div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{ps.map(p=><Card key={p.id} p={p}/>)}</div>
const ANN=[['Buy Any 2 Track Pants for Just ₹1,199','/combos?offer=tracks'],['Pick Any 3 Shirts for ₹1,200','/combos?offer=shirts'],['Visit Us at Vartak Nagar, Thane','#stores']]
export function Stores({close}:{close?:()=>void}){return <div className="grid gap-4 sm:grid-cols-2" id="stores">{BRANCHES.map(b=><div key={b.id} className="border p-4">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/store-thane.jpg" alt="Clothing Hub store front, Vartak Nagar, Thane" className="mb-3 h-48 w-full object-cover"/><h3 className="font-bold">Clothing Hub, {b.name}</h3><p className="text-sm text-neutral-600">Shop No. 2, Matrupitru Chaya Apartment, Near Vartak Nagar Naka Police Chauki, Thane, Maharashtra 400606</p><p className="mt-1 text-xs text-neutral-500">Address and phone are provisional. Verify before publishing.</p><div className="mt-2 flex flex-wrap gap-2"><a className="btn btn2 text-xs" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Shop+No.+2+Matrupitru+Chaya+Apartment+Near+Vartak+Nagar+Naka+Police+Chauki+Thane+Maharashtra+400606">Get Directions</a><a className="btn btn2 text-xs" href="tel:+919594186405">Call +91 95941 86405</a><a className="btn btn2 text-xs" target="_blank" rel="noreferrer" href="https://www.instagram.com/clothing_hub_thanee/">Instagram</a></div></div>)}</div>}
export function Header(){
 const r=useRouter();const{lines,wish}=useS();const m=useMounted();const[a,sa]=useState(0);const[pause,sp]=useState(false);const[menu,sm]=useState(false);const[srch,ss]=useState(false);const[st,sst]=useState(false);const[q,sq]=useState('')
 useEffect(()=>{if(pause)return;const t=setInterval(()=>sa(x=>(x+1)%3),4000);return()=>clearInterval(t)},[pause])
 const units=m?lines.reduce((n,l)=>n+l.qty,0):0,w=m?wish.length:0
 const res=q?PRODUCTS.filter(p=>(p.title+p.category+p.colours.map(c=>c.n).join(' ')+p.variants.map(v=>v.sku).join(' ')).toLowerCase().includes(q.toLowerCase())):PRODUCTS.filter(p=>p.tags.includes('new'))
 const L=[['New Arrivals','/shop?tag=new'],['Men','/shop?dept=men'],['Kids','/shop?dept=kids'],['Footwear','/shop?dept=footwear']]
 return <header className="sticky top-0 z-40 bg-white shadow-sm">
 <div className="flex h-9 items-center justify-center gap-3 bg-black px-3 text-xs text-white"><button aria-label="Previous announcement" onClick={()=>sa((a+2)%3)}>‹</button>{ANN[a][1].startsWith('#')?<button onClick={()=>st||sst(true)}>{ANN[a][0]}</button>:<Link href={ANN[a][1]}>{ANN[a][0]}</Link>}<button aria-label="Next announcement" onClick={()=>sa((a+1)%3)}>›</button><button aria-label={pause?'Play announcements':'Pause announcements'} onClick={()=>sp(!pause)}>{pause?'▶':'❚❚'}</button></div>
 <div className="mx-auto flex h-16 max-w-site items-center gap-4 px-4 lg:px-10">
 <button className="chip border-0 lg:hidden" aria-label="Menu" onClick={()=>sm(!menu)}>☰</button>
 <Link href="/" className="hd flex-1 text-center text-lg font-extrabold tracking-[.2em] lg:flex-none lg:text-left">CLOTHING HUB</Link>
 <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-semibold lg:flex">{L.map(x=><Link key={x[0]} href={x[1]} className="hover:underline">{x[0]}</Link>)}<Link href="/wedding" className="text-golddk">Wedding Special</Link><Link href="/combos" className="text-red">Combos</Link></nav>
 <div className="flex items-center">{[['Search','🔍',()=>ss(true),0],['Stores','📍',()=>sst(true),0]].map(x=><button key={x[0] as string} className="chip hidden border-0 sm:block lg:block" aria-label={x[0] as string} onClick={x[2] as any}>{x[1] as string}</button>)}
 <Link href="/wishlist" className="chip relative flex items-center border-0" aria-label={`Wishlist, ${w} saved`}>♡{w>0&&<sup>{w}</sup>}</Link><Link href="/cart" className="chip relative flex items-center border-0" aria-label={`Bag, ${units} items`}>🛍{units>0&&<sup>{units}</sup>}</Link></div></div>
 {menu&&<nav className="border-t bg-white p-4 lg:hidden">{[...L,['Wedding Special','/wedding'],['Combos','/combos'],['Shop All','/shop']].map(x=><Link key={x[0]} href={x[1]} onClick={()=>sm(false)} className="block py-3 font-semibold">{x[0]}</Link>)}</nav>}
 <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-white text-center text-xs lg:hidden" aria-label="Quick navigation">{[['Home','/'],['Categories','/shop'],['Search','#s'],['Wishlist','/wishlist'],['Bag','/cart']].map(x=>x[1]==='#s'?<button key="s" className="py-3" onClick={()=>ss(true)}>Search</button>:<Link key={x[0]} href={x[1]} className="py-3">{x[0]}</Link>)}</nav>
 {srch&&<Modal title="Search" onClose={()=>ss(false)} wide><form onSubmit={e=>{e.preventDefault();ss(false);r.push('/shop?q='+encodeURIComponent(q))}} className="flex gap-2"><input autoFocus value={q} onChange={e=>sq(e.target.value)} placeholder="Search shirts, colours, SKU…" className="min-h-11 flex-1 border px-3" aria-label="Search products"/>{q&&<button type="button" className="chip" onClick={()=>sq('')}>Clear</button>}</form>
 <p className="mt-3 text-sm font-semibold">{q?'Results':'Suggestions: new arrivals'}</p>{q&&!res.length&&<p className="py-4">No matches for “{q}”. <button className="underline" onClick={()=>sq('')}>Clear search</button></p>}
 {res.slice(0,6).map(p=><Link key={p.id} href={`/products/${p.slug}`} onClick={()=>ss(false)} className="flex items-center gap-3 py-2"><Ph p={p} cls="w-12"/><span className="flex-1 text-sm">{p.title}</span><b className="text-sm">{inr(p.pricePaise)}</b></Link>)}</Modal>}
 {st&&<Modal title="Our Stores" onClose={()=>sst(false)} wide><Stores/></Modal>}</header>}
export function Footer(){return <footer className="mt-16 bg-black px-4 pb-24 pt-10 text-sm text-white lg:pb-10"><div className="mx-auto grid max-w-site gap-8 md:grid-cols-4"><div><b className="hd tracking-widest">CLOTHING HUB</b><p className="mt-2 text-neutral-400">Men’s &amp; kids’ clothing, footwear and accessories.</p></div>
 <div><b>Shop</b>{[['Men','/shop?dept=men'],['Kids','/shop?dept=kids'],['Footwear','/shop?dept=footwear'],['Combos','/combos'],['Wedding','/wedding']].map(x=><Link key={x[0]} className="block py-1 text-neutral-300" href={x[1]}>{x[0]}</Link>)}</div>
 <div><b>Help</b><Link href="/#stores" className="block py-1 text-neutral-300">Store locator</Link><Link href="/products/premium-relaxed-fit-track-pants" className="block py-1 text-neutral-300">Size guide</Link><ResetBtn/></div>
 <div><b>Follow us</b><a href="https://www.instagram.com/clothing_hub_thanee/" target="_blank" rel="noreferrer" className="block py-1 text-neutral-300">@clothing_hub_thanee</a><b className="mt-3 block">Preview disclosure</b><p className="mt-1 text-neutral-400">Demo only. Stock, prices and checkout are samples. No payment or real order is processed. Images are placeholders.</p></div></div></footer>}
function ResetBtn(){const{reset,say}=useS();return <button className="block py-1 text-neutral-300 underline" onClick={()=>{reset();say('Demo reset')}}>Reset demo data</button>}
export function Toast(){const t=useS(s=>s.toast);return <div aria-live="polite" role="status" className={'fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 bg-black px-4 py-2 text-sm text-white lg:bottom-6 '+(t?'':'hidden')}>{t}</div>}
export function Shell({children}:{children:ReactNode}){return <><Header/><main className="mx-auto min-h-[60vh] max-w-site px-4 lg:px-10">{children}</main><Footer/><Toast/></>}
export {totals}
