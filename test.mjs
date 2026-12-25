import {DatabaseSync} from 'node:sqlite'
import app from './dist/server/index.js'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
const env={DB:{prepare(s){const q=db.prepare(s);return {run:()=>q.run(),bind:(...a)=>({run:()=>q.run(...a),first:()=>q.get(...a)})}}}}
const k=crypto.randomUUID(),id=Buffer.from(await crypto.subtle.digest('SHA-256',Buffer.from(k))).toString('hex')
const call=(method,secret=k)=>app.fetch(new Request('https://example.org/data/'+id,{method,headers:{'X-Writer':secret},body:method==='POST'?JSON.stringify({text:'test'}):undefined}),env)
let t=Date.now();Date.now=()=>t
assert.equal((await call('POST')).status,200)
assert.equal((await call('POST','wrong')).status,403)
t+=7199000;assert.equal((await (await call('GET')).json()).text,'test')
t+=1000;assert.equal((await call('GET')).status,410)
assert.equal((await call('DELETE')).status,200)
console.log('PASS')


