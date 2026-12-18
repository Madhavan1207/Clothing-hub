'use client'
import {useSearchParams,useRouter,usePathname} from 'next/navigation';import {useState} from 'react'
import {PRODUCTS,P,tot} from '@/lib/data';import {Grid} from '@/components'
const sorts:Record<string,(a:P,b:P)=>number>={recommended:(a,b)=>a.rank-b.rank,newest:(a,b)=>b.releasedAt.localeCompare(a.releasedAt),'price-asc':(a,b)=>a.pricePaise-b.pricePaise,'price-desc':(a,b)=>b.pricePaise-a.pricePaise,discount:(a,b)=>(1-b.pricePaise/b.mrpPaise)-(1-a.pricePaise/a.mrpPaise)}
export default function Shop(){
 const sp=useSearchParams(),r=useRouter(),path=usePathname();const[open,so]=useState(false)
 const g=(k:string)=>sp.get(k)||'',l=(k:string)=>g(k)?g(k).split(','):[]
 const set=(k:string,v:string)=>{const n=new URLSearchParams(sp.toString());v?n.set(k,v):n.delete(k);r.replace(path+'?'+n.toString(),{scroll:false})}
 const tog=(k:string,v:string)=>{const a=l(k);set(k,(a.includes(v)?a.filter(x=>x!==v):[...a,v]).join(','))}
 const dept=g('dept'),cat=l('category'),sz=l('size'),col=l('colour'),stock=g('stock')==='1',disc=+g('disc')||0,q=g('q').toLowerCase(),upto=+g('upto')||0,max=+g('max')||0,tag=g('tag')
 const base=PRODUCTS.filter(p=>(!dept||p.dept===dept)&&(!tag||p.tags.includes(tag)))
 const cats=[...new Set(base.map(p=>p.category))],sizes=[...new Set(base.flatMap(p=>p.sizes))],cols=[...new Set(base.flatMap(p=>p.colours.map(c=>c.n)))]
 const res=PRODUCTS.filter(p=>base.includes(p)&&(!cat.length||cat.includes(p.category))&&(!q||(p.title+p.category+p.colours.map(c=>c.n).join(' ')+p.variants.map(v=>v.sku).join(' ')).toLowerCase().includes(q))
  &&(!upto||p.pricePaise<=upto*100)&&(!max||p.pricePaise<max*100)&&(!disc||(1-p.pricePaise/p.mrpPaise)*100>=disc-.001)
  &&(!(sz.length||col.length||stock)||p.variants.some(v=>(!sz.length||sz.includes(v.size))&&(!col.length||col.includes(v.colourName))&&(!stock||tot(v)>0)))).sort((a,b)=>sorts[g('sort')||'recommended'](a,b)||a.id.localeCompare(b.id))
 const chips:[string,string,string][]=[...(q?[['q','',`“${q}”`]]:[]),...(tag?[['tag','',tag]]:[]),...(max?[['max','',`Under ₹${max}`]]:[]),...(upto?[['upto','',`Up to ₹${upto}`]]:[]),...cat.map(c=>['category',c,c] as [string,string,string]),...sz.map(c=>['size',c,'Size '+c] as [string,string,string]),...col.map(c=>['colour',c,c] as [string,string,string]),...(stock?[['stock','','In stock']]:[]),...(disc?[['disc','',disc+'%+ off']]:[])] as any
 const rm=(k:string,v:string)=>['category','size','colour'].includes(k)?tog(k,v):set(k,'')
 const grp=(t:string,k:string,items:string[],cur:string[])=><fieldset className="mb-4"><legend className="mb-1 text-sm font-bold">{t}</legend><div className="flex flex-wrap gap-1">{items.map(i=><button key={i} aria-pressed={cur.includes(i)} className="chip text-sm" onClick={()=>tog(k,i)}>{i}</button>)}</div></fieldset>
 const F=<div>{grp('Category','category',cats,cat)}<label className="mb-4 block text-sm font-bold">Price up to ₹{upto||2000}<input type="range" min={0} max={2000} step={100} value={upto||2000} onChange={e=>set('upto',+e.target.value===2000?'':e.target.value)} className="w-full"/></label>{grp('Size','size',sizes,sz)}{grp('Colour','colour',cols,col)}
 <label className="mb-4 flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={stock} onChange={e=>set('stock',e.target.checked?'1':'')} className="h-5 w-5"/>In stock only</label>
 <fieldset><legend className="mb-1 text-sm font-bold">Minimum discount</legend>{[10,20,30,50].map(d=><button key={d} aria-pressed={disc===d} className="chip mr-1 text-sm" onClick={()=>set('disc',disc===d?'':String(d))}>{d}%+</button>)}</fieldset></div>
 return <div className="py-6"><p className="text-xs text-neutral-500">Home / Shop{dept&&' / '+dept}</p><div className="flex flex-wrap items-end justify-between gap-3"><h1 className="text-3xl font-bold">{q?`Results for “${q}”`:tag==='new'?'New Arrivals':dept?dept[0].toUpperCase()+dept.slice(1):'Shop All'} <span className="text-base font-normal" aria-live="polite">({res.length} items)</span></h1>
 <div className="flex gap-2"><button className="btn btn2 lg:hidden" onClick={()=>so(!open)}>Filter</button><select aria-label="Sort" className="min-h-11 border px-2" value={g('sort')||'recommended'} onChange={e=>set('sort',e.target.value)}><option value="recommended">Recommended</option><option value="newest">Newest First</option><option value="price-asc">Price Low to High</option><option value="price-desc">Price High to Low</option><option value="discount">Highest Discount</option></select></div></div>
 <div className="my-3 flex flex-wrap gap-2">{chips.map(([k,v,t])=><button key={k+v} className="border px-3 py-1 text-sm" aria-label={`Remove filter ${t}`} onClick={()=>rm(k,v)}>{t} ✕</button>)}{chips.length>0&&<button className="px-2 text-sm underline" onClick={()=>r.replace(path+(dept?`?dept=${dept}`:''))}>Clear All</button>}</div>
 <div className="grid gap-8 lg:grid-cols-[240px_1fr]"><aside className={(open?'block':'hidden')+' lg:block'}>{F}</aside>
 {res.length?<Grid ps={res}/>:<div className="py-16 text-center"><p className="mb-3">No products match{q&&` “${q}”`}.</p><button className="btn" onClick={()=>r.replace(path)}>Clear search and filters</button></div>}</div></div>}
