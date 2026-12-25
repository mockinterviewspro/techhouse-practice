const vm=require('vm'),fs=require('fs'),assert=require('assert')
let sent;const nodes={},calls=[],timers=[]
let env={location:{hash:'',origin:'https://example.com'},crypto,TextEncoder,AbortSignal,document:{getElementById:id=>nodes[id]??={value:''}},window:{SpeechRecognition:class{start(){calls.push(this);this.onstart()}stop(){this.onresult({results:[Object.assign([{transcript:"I use table low and sql"}],{isFinal:true})]});this.onend()}abort(){this.onend?.()}}},setInterval(){},clearTimeout(){},setTimeout(f){timers.push(f)},fetch:async(u,opt)=>{sent=JSON.parse(opt.body);return {ok:true}}}
vm.runInNewContext(fs.readFileSync('room.html','utf8').split('<script>')[1].split('</script>')[0],env)
setTimeout(async()=>{
for(const k of ["pace","terms","fixes"])env.document.getElementById(k);
nodes.pace.value='steady';nodes.terms.value='Adobe Journey Optimizer, Journey Optimizer, Adobe Experience Platform, AJO, AEP, SQL, Customer Journey Analytics'
nodes.start.onclick()
function test(words,expected,alt){
 const a=[{transcript:words,confidence:.85}]
 if(alt)a.push({transcript:alt,confidence:.8})
 a.isFinal=true
 calls[0].onresult({results:[a]})
 assert.equal(nodes.draft.value,expected)
}
test('I use adobi journey optimiser','I use Adobe Journey Optimizer')
test('I use adobe journy optimizer','I use Adobe Journey Optimizer')
test('a j o and a e p','AJO and AEP')
test('I use adobe Johnny optimizer','I use Adobe Journey Optimizer','I use Adobe Journey Optimizer')
test('customer journy analytics','Customer Journey Analytics')
test('Adobe employee platform','Adobe employee platform')
test('our journey was great','our journey was great')
test('adobe experience platform','Adobe Experience Platform')
console.log('8 technical term tests passed')
},100)