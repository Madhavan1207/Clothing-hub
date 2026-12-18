import assert from 'node:assert';import {totals} from '../lib/pricing';import {PRODUCTS} from '../lib/data'
const sku=(id:string)=>PRODUCTS.find(p=>p.id===id)!.variants[0].sku
const t=(l:any[],c='')=>totals(l,c)
assert.equal(t([{sku:sku('p11'),qty:1}]).total,69900);assert.equal(t([{sku:sku('p11'),qty:2}]).total,119900)
assert.equal(t([{sku:sku('p11'),qty:3}]).total,189800);assert.equal(t([{sku:sku('p11'),qty:4}]).total,239800)
assert.equal(t([{sku:sku('p11'),qty:2}],'MAMBA10').total,107910);assert.equal(t([{sku:sku('p01'),qty:2}]).total,100000)
assert.equal(t([{sku:sku('p01'),qty:3}]).total,120000);assert.equal(t([{sku:sku('p11'),qty:2},{sku:sku('p01'),qty:3}]).total,239900)
assert.equal(t([{sku:sku('p11'),qty:1},{sku:sku('p01'),qty:1}]).combo,0);assert.equal(PRODUCTS.length,40)
console.log('pricing tests passed')
