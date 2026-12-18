'use client'
import {useState,useRef} from 'react';import {PRODUCTS,BY_ID,inr} from '@/lib/data';import {useS} from '@/lib/store';import {Grid,Ph,Picker,Modal} from '@/components'
const OCC=['haldi','mehendi','wedding','reception']
export default function Wedding(){
 const[t,st]=useState('');const ref=useRef<HTMLDivElement>(null);const add=useS(s=>s.add);const[pair,sp]=useState<string[]>([]);const[pk,spk]=useState('')
 const ps=PRODUCTS.filter(p=>!t||p.tags.includes(t));const wed=PRODUCTS.filter(p=>p.tags.some(x=>OCC.includes(x)))
 const groups:[string,typeof ps][]=[['Men’s Kurtas',ps.filter(p=>p.category==='kurtas')],['Kids’ Ethnic Wear',ps.filter(p=>p.dept==='kids')],['Wedding Footwear',ps.filter(p=>p.dept==='footwear')]]
 const A=BY_ID.p24,B=BY_ID.p31
 return <div className="-mx-4 bg-[#f7f1e3] px-4 pb-12 lg:-mx-10 lg:px-10"><section className="relative -mx-4 mb-8 overflow-hidden px-4 py-24 text-center lg:-mx-10"><img src="/images/wedding.jpg" alt="The Wedding Edit (sample image)" className="absolute inset-0 h-full w-full object-cover opacity-35"/><div className="relative"><h1 className="serif text-5xl text-golddk md:text-7xl">THE WEDDING EDIT</h1><div className="mx-auto my-4 h-px w-32 bg-gold"/><p className="serif text-xl">Celebrate every occasion in style.</p><button className="btn mt-5" onClick={()=>ref.current?.scrollIntoView({behavior:'smooth'})}>Explore Collection</button></div></section>
 <div ref={ref} className="mb-8 flex flex-wrap justify-center gap-3">{OCC.map(o=><button key={o} aria-pressed={t===o} className="chip serif capitalize" onClick={()=>st(o)}>{o}</button>)}<button className="chip" onClick={()=>st('')}>Add All / Clear selection</button></div>
 {groups.filter(g=>g[1].length).map(([n,l])=><section key={n} className="mb-10"><h2 className="serif mb-4 text-2xl">{n}</h2><Grid ps={l}/></section>)}
 {!groups.some(g=>g[1].length)&&<p>No pieces for this occasion yet.</p>}
 <section className="border-t border-gold pt-8"><h2 className="serif mb-2 text-2xl">Father &amp; Son matching look</h2><p className="mb-3 text-sm">Pick each size independently. Combined {inr(A.pricePaise+B.pricePaise)}.</p><div className="flex flex-wrap gap-3">{[A,B].map((p,i)=><div key={p.id} className="w-40"><Ph p={p}/><p className="text-sm">{p.title}</p><button className="btn btn2 mt-1 w-full text-xs" onClick={()=>spk(p.id)}>{pair[i]?'Selected ✓':'Choose size'}</button></div>)}</div>
 <button className="btn mt-4" disabled={pair.length<2||!pair[0]||!pair[1]} onClick={()=>{pair.forEach(s=>add(s));sp([])}}>Add Both to Bag</button></section>
 {pk&&<Modal title={BY_ID[pk].title} onClose={()=>spk('')}><Picker p={BY_ID[pk]} cta="Select" onPick={sku=>{const n=[...pair];n[pk===A.id?0:1]=sku;sp(n);spk('')}}/></Modal>}</div>}
