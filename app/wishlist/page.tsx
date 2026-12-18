'use client'
import Link from 'next/link';import {useState} from 'react';import {BY_ID} from '@/lib/data';import {useS} from '@/lib/store';import {Ph,Price,Picker,Modal,useMounted} from '@/components'
export default function W(){const{wish,toggleWish,add}=useS();const m=useMounted();const[o,so]=useState('')
 if(!m)return null
 if(!wish.length)return <div className="py-20 text-center"><h1 className="mb-3 text-2xl font-bold">Save your favourites here</h1><Link className="btn" href="/shop?tag=new">Shop New Arrivals</Link></div>
 return <div className="py-8"><h1 className="mb-5 text-3xl font-bold">Wishlist ({wish.length})</h1><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{wish.map(i=>{const p=BY_ID[i];return <div key={i}><Link href={`/products/${p.slug}`}><Ph p={p}/><b className="mt-1 block text-sm">{p.title}</b></Link><Price p={p}/><button className="btn mt-2 w-full" onClick={()=>so(i)}>Choose size</button><button className="mt-1 w-full text-sm underline" onClick={()=>toggleWish(i)}>Remove</button></div>})}</div>
 {o&&<Modal title={BY_ID[o].title} onClose={()=>so('')}><Picker p={BY_ID[o]} cta="Move to Bag" onPick={sku=>{if(add(sku)){toggleWish(o);so('')}}}/></Modal>}</div>}
