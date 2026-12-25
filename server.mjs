let setup
export default {async fetch(req,env){
const path=new URL(req.url).pathname
const reply=(data,status=200,type='application/json')=>new Response(data,{status,headers:{'content-type':type+'; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer'}})
if(path==='/')return reply(html,200,'text/html')
if(!/^\/data\/[a-f0-9]{64}$/.test(path))return reply('',404)
const id=path.slice(6),db=env.DB,now=Date.now()
if(!setup)setup=db.prepare('CREATE TABLE IF NOT EXISTS practice (id TEXT PRIMARY KEY, msg TEXT, expiry INTEGER)').run()
await setup
if(req.method==='GET'){
let row=await db.prepare('SELECT msg FROM practice WHERE id=? AND expiry>?').bind(id,now).first()
if(!row?.msg)return reply("",410);const data=JSON.parse(row.msg);return reply(JSON.stringify({...data,stale:!!data.at&&now-data.at>18000}))}
const sec=req.headers.get('X-Writer')||''
let hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sec))),b=>b.toString(16).padStart(2,'0')).join('')
if(hash!==id||sec.length!==36)return reply('',403)
if(req.method==='DELETE'){await db.prepare("UPDATE practice SET msg=NULL WHERE id=?").bind(id).run();return reply('{}')}
if(req.method!=='POST')return reply('',405)
let d=await req.json()
if(typeof d.text!=='string'||d.text.length>16000)return reply('',400)
if(!d.text)await db.prepare('DELETE FROM practice WHERE expiry<?').bind(now).run()
let row=await db.prepare('INSERT INTO practice VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET msg=excluded.msg WHERE practice.expiry>? AND practice.msg IS NOT NULL RETURNING id').bind(id,JSON.stringify({text:d.text,live:!!d.live,at:now}),now+7200000,now).first()
return reply('{}',row?200:410)
}}

