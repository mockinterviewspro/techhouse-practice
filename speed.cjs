const vm=require('vm'),fs=require('fs'),assert=require('assert')
let sent;const nodes={},calls=[],timers=[]
let env={location:{hash:'',origin:'https://example.com'},crypto,TextEncoder,AbortSignal,document:{getElementById:id=>nodes[id]??={value:''}},window:{SpeechRecognition:class{start(){calls.push(this);this.onstart()}stop(){this.onresult({results:[Object.assign([{transcript:"I use table low and sql"}],{isFinal:true})]});this.onend()}abort(){this.onend?.()}}},setInterval(){},clearTimeout(){},setTimeout(f){timers.push(f)},fetch:async(u,opt)=>{sent=JSON.parse(opt.body);return {ok:true}}}
vm.runInNewContext(fs.readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],env)
setTimeout(async()=>{
for(const k of ["pace","terms","fixes"])env.document.getElementById(k);nodes.pace.value='steady';nodes.terms.value='SQL';nodes.fixes.value='table low = Tableau'
nodes.start.onclick()
const r=calls[0]
r.onresult({results:[[{transcript:'I use table low and sequel'}]]})
r.onresult({results:[[{transcript:'I use table low and sql'}]]})
assert.equal(nodes.draft.value,'I use Tableau and SQL')
nodes.stop.onclick()
assert.equal(sent.text,'I use Tableau and SQL')
console.log('PASS final flush and correction')
},100)
