const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const {today,recommend,boxes,products,message}=require('./data.js')
for(const [n,s] of [[0],[1699],[1700,'XS'],[2499,'XS'],[2500,'S'],[3000,'S'],[3100,'M'],[5600,'2XL'],[9000,'2XL']]) assert.equal(recommend(n)?.size,s)
assert.equal(today(new Date('2026-12-31T16:59:59Z')),'2026-12-31')
assert.equal(today(new Date('2026-12-31T17:00:00Z')),'2027-01-01')
const read=f=>fs.readFileSync(f,'utf8')
const html=read('index.html')
for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(url.startsWith('#'))assert(html.includes('id="'+url.slice(1)+'"'))
 else if(url.startsWith('https'))assert(['https://t.me/klubnichnaya_fabrika','https://t.me/Klubnichnaya_fabrika24'].includes(url))
 else assert(fs.existsSync(url.split("?")[0]))
}
for(const [,url] of read('fonts.css').matchAll(/url\((.+?)\)/g))assert(fs.existsSync(url.split("?")[0]))
const element=()=>({children:[],value:'',classList:{toggle(){}},append(el){this.children.push(el)},focus(){},setAttribute(k,v){this[k]=v},getBoundingClientRect(){return {bottom:100}},querySelector(){return this},getContext(){return {beginPath(){},ellipse(){},fill(){}}},reportValidity:()=>true,showModal(){this.open=true}})
const nodes={},get=k=>nodes[k]??=element()
let tick,visibility
const document={addEventListener(k,f){visibility=f},getElementById(k){assert(html.includes('id="'+k+'"'),k);return get(k)},querySelector:get,querySelectorAll:()=>[],createElement:element}
vm.runInNewContext(['data.js','art.js','app.js'].map(read).join('\n;\n'),{document,window:{addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})},setTimeout(f,ms){assert.equal(ms,5000);tick=f},clearTimeout(){tick=null},innerWidth:1000,setInterval(){},queueMicrotask:fn=>fn()})
for(const [i,b] of boxes.entries()){
 get('sizes').children[i].onclick()
 assert.equal(get('art').innerHTML.match(/class="lay"/g).length,b.count)
 assert.equal(b.count/b.cols,[2,3,4,4,5,5][i])
 assert.equal(get('sizes').children[i]['aria-pressed'],'true')
 get('byBudget').onclick()
 assert.equal(recommend(+get('budget').value),b)
 get('bySize').onclick()
}
for(const n of [1699,3000]){
 get('budget').value=String(n)
 get('budget').oninput({target:get('budget')})
 assert.equal(get('prepare').disabled,n===1699)
}
get('date').value='2027-01-01'
get('card').value='<b>С праздником!</b>'
get('card').oninput()
assert.equal(get('preview').textContent,get('card').value)
get('form').onsubmit({preventDefault(){}})
assert.match(get('message').value,/12 ягод.*2\s500.*без доставки.*\nДата: 01.01.2027/)
products.forEach((product,i)=>{
 get('goods').children[i].onclick()
 assert.equal(get('message').value,message({product}))
})
for(const k of ['date','card','note','district','time'])get(k).value=''
get('form').onreset()
assert.equal(get('preview').textContent,'С любовью')
assert.equal(get('message').value,'')
assert.equal(get('sizes').children[1]['aria-pressed'],'true')
console.log('OK: budgets, dates, links, fonts, SVG grids, mode, messages, reset (mock DOM)')
assert.match(read('style.css'),/\.slider img\{[^}]*width:100%;height:100%;object-fit:cover/)
tick()
assert.equal(get('alternate')['aria-hidden'],'false')
tick()
assert.equal(get('slide')['aria-hidden'],'false')
get('playback').onclick()
assert.equal(tick,null)
get('playback').onclick()
assert.equal(typeof tick,'function')
document.hidden=true
visibility()
assert.equal(tick,null)
document.hidden=false
visibility()
assert.equal(typeof tick,'function')
console.log('OK: cover, autoplay, pause, resume, hidden tab')
const images=new Set([...html.matchAll(/src="(photos\/[^"]+)"/g)].map(m=>m[1]))
for(const step of ['forward','forward','forward','prev']){
 get(step).onclick()
 assert.notEqual(get('slide')['aria-hidden'],get('alternate')['aria-hidden'])
}
assert.equal(get('slide')['aria-hidden'],'false')
for(const k of ['white','milk']){
 get(k).onclick()
 images.add(get('flavour').src)
 assert.equal(get(k)['aria-pressed'],'true')
}
get('goods').children.forEach(el=>images.add(el.innerHTML.match(/src="([^"]+)"/)[1]))
assert.equal(images.size,11)
for(const src of images)assert.equal(fs.readFileSync(src).readUInt16BE(),0xffd8)
get('look').value='Розовое сердце'
get('look').selectedIndex=2
get('look').onchange()
get('note').value='Лента'
get('date').value='2027-01-02'
get('form').onsubmit({preventDefault(){}})
assert.match(get('message').value,/Розовое сердце.*fabrika\/667.*Лента/)
get('goods').children[0].onclick()
assert(!get('message').value.includes('Лента'))
const stack=[]
for(const [token,slash,tag] of html.matchAll(/<(\/?)([a-z0-9]+)\b[^>]*>/gi)){
 if(token.endsWith('/>')||['link','meta','img','br','input'].includes(tag)) continue
 if(slash)assert.equal(stack.pop(),tag)
 else stack.push(tag)
}
assert.deepEqual(stack,[])
console.log('OK: 11 photos, gallery, chocolate, reference links, HTML nesting')
assert(read('style.css').includes('.gallery,#goods{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))'))
assert(read('style.css').includes('.gallery>div,#goods>article{min-width:0'))
assert(!read('app.js').includes("querySelectorAll('article')"))
console.log('OK: shared gallery sizing and fixed cards')
