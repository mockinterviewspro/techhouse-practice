const vm=require('vm'),fs=require('fs'),assert=require('assert')
const nodes={},calls=[],timers=[]
let env={location:{hash:'',origin:'https://example.com'},crypto,TextEncoder,AbortSignal,document:{getElementById:id=>nodes[id]??={value:''}},window:{SpeechRecognition:class{start(){calls.push(this);this.onstart()}abort(){this.onend?.()}}},setInterval(){},clearTimeout(){},setTimeout(f){timers.push(f)},fetch:async()=>({ok:true})}
vm.runInNewContext(fs.readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],env)
setTimeout(()=>{nodes.start.onclick();calls[0].onresult({results:[[{transcript:'around six'}]]});calls[0].onend();timers.pop()();calls[1].onresult({results:[[{transcript:'years'}]]});assert.equal(nodes.draft.value,'around six years');nodes.stop.onclick();assert.equal(nodes.draft.readOnly,false);console.log('restart PASS')},100)
