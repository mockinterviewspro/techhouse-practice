import http from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import app from './dist/server/index.js'
const sqlite=new DatabaseSync(':memory:')
const env={DB:{prepare(sql){
 const st=sqlite.prepare(sql)
 return {run:()=>st.run(),bind:(...args)=>({run:()=>st.run(...args),first:()=>st.get(...args)})}
}}}
const origin='http://127.0.0.1:8787'
http.createServer(async(req,res)=>{
 try {
  if(req.headers.host!=='127.0.0.1:8787'){res.writeHead(403).end();return}
  const options={method:req.method,headers:req.headers}
  if(req.method==='POST'){options.body=req;options.duplex='half'}
  const result=await app.fetch(new Request(origin+req.url,options),env)
  res.writeHead(result.status,Object.fromEntries(result.headers))
  res.end(Buffer.from(await result.arrayBuffer()))
 }catch(e){console.error(e.message);res.writeHead(500).end()}
}).listen(8787,'127.0.0.1',()=>console.log('Open '+origin+' in Chrome. Ctrl+C stops the server.'))
