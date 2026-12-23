import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read = name => JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'))
const {categories,libraries:l}=read('catalog.json'), q=read('questions.json')
assert.equal(l.length,100)
assert.equal(Object.keys(categories).length,10)
for(const key of ['slug','package','rank']) assert.equal(new Set(l.map(x=>x[key])).size,100,key)
for(const c of Object.keys(categories)) assert.equal(l.filter(x=>x.category===c).length,10,c)
l.forEach((x,i)=>assert(x.rank===i+1 && [1,2,3].includes(x.tier) && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.slug) && x.name && x.package,x.slug))
const seen=new Set()
for(const [id,rows] of Object.entries(q)){
 assert(l.some(x=>x.slug===id),id)
 assert.equal(rows.length,3,id)
 for(const {question,answer} of rows){
  assert(question.trim() && answer.trim() && !seen.has(question.trim().toLowerCase()),id)
  seen.add(question.trim().toLowerCase())
 }
}
console.log('100 packages, 10 categories. Tiers:',[1,2,3].map(t=>l.filter(x=>x.tier===t).length),'Questions:',seen.size,'/ 300')
if(process.argv.includes('--release')) assert.equal(seen.size,300,'Complete questions.json before release')
