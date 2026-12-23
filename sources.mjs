import {writeFileSync} from 'node:fs'
import catalog from './data/catalog.json' with {type:'json'}
let queue=catalog.libraries.slice(),sources={}
await Promise.all(Array.from({length:6},async()=>{while(queue.length){let x=queue.shift();try{let d=await fetch('https://registry.npmjs.org/'+encodeURIComponent(x.package)+'/latest').then(r=>r.json());sources[x.slug]={url:d.homepage||x.npm,version:d.version,peers:d.peerDependencies,description:d.description}}catch{console.log(x.slug)}}}))
writeFileSync('data/sources.json',JSON.stringify(sources,null,2))
