const $=s=>document.querySelector(s), id=s=>document.getElementById(s)
const {boxes,products,money,today,message,recommend}=shop
let selected, mode=false
const dialog=$('dialog'), form=$('form')
function show(text){
 id('message').value=text
 id('hint').textContent='Скопируйте текст, вставьте его в чат и отправьте менеджеру.'
 dialog.showModal()
}
function choose(box){
 selected=box
 ;[...id('sizes').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(box===boxes[i])))
 const price=box?money(box.price):''
 const title=box?box.size+' · '+box.count+' ягод':'Нет подходящего набора'
 id('art').innerHTML=art.box(box||boxes[0])
 $('figure').classList.toggle('empty',!box)
 id('total').textContent=box?title:'Минимальная стоимость набора — '+money(boxes[0].price)+'.'
 if(box){
  const n=document.createElement('strong')
  n.textContent=price; n.setAttribute("aria-label",price+" без доставки")
  id('total').append(n); const caption=document.createElement('small'); caption.textContent='без доставки'; n.append(caption)
 }
 id('summary').textContent=title+' '+price
 id('prepare').disabled=!box
 id('next').textContent=box?'Выбрать дату':'Спросить менеджера'
 id('next').href=box?'#order':'https://t.me/Klubnichnaya_fabrika24'
 id('next').target=box?'_self':'_blank'
 id('bar').textContent=title+' · '+price+'  →'
 checkBar()
}
function switchMode(budget){
 mode=budget
 id('byBudget').setAttribute('aria-pressed',String(mode))
 id('bySize').setAttribute('aria-pressed',String(!mode))
 id('sizes').hidden=mode
 id('limit').hidden=!mode
 if(mode) id('budget').focus()
}
boxes.forEach(b=>{
 const button=document.createElement('button')
 button.textContent=b.size
 button.onclick=()=>{
  if(recommend(+id('budget').value)!==b) id('budget').value=b.price
  choose(b)
 }
 id('sizes').append(button)
})
id('byBudget').onclick=()=>switchMode(true)
id('bySize').onclick=()=>switchMode(false)
id('budget').oninput=e=>{
 const input=e.target
 input.value=input.value.replace(/\D/g,'')
 const box=recommend(Number(input.value))
 if(box!==selected) choose(box)
}
function preview(){
 id('preview').textContent=id('card').value.trim()||'С любовью'
}
id('card').oninput=preview
function updateDate(){id('date').min=today()}
function reset(){
 id('budget').value=3000
 choose(recommend(3000))
 switchMode(false)
 updateDate()
 preview()
 id('message').value=''
}
form.onreset=()=>queueMicrotask(reset)
id('date').onfocus=updateDate
window.addEventListener('focus',updateDate)
setInterval(updateDate,30000)
form.onsubmit=e=>{
 e.preventDefault()
 updateDate()
 if(!selected||!form.reportValidity())return
 show(message({box:selected,...Object.fromEntries(['date','time','district','note','card'].map(k=>[k,id(k).value]))}))
}
products.forEach((product,i)=>{
 const el=document.createElement('article')
 el.innerHTML=art.goods(i)+'<h3>'+product+'</h3><button>Уточнить у менеджера ↗</button>'
 el.querySelector('button').onclick=()=>show(message({product}))
 id('goods').append(el)
})
$('.close').onclick=()=>dialog.close()
id('copy').onclick=async()=>{
 const msg=id('message')
 try{
  await navigator.clipboard.writeText(msg.value)
  id('hint').textContent='Скопировано. Вставьте текст в чат и отправьте менеджеру.'
 }catch{
  msg.focus()
  msg.select()
  id('hint').textContent='Текст выделен. Скопируйте его вручную, вставьте в чат и отправьте.'
 }
}
id('menu').onclick=()=>id('menu').setAttribute('aria-expanded',String($('nav').classList.toggle('open')))
$('nav').onclick=()=>{$('nav').classList.remove('open');id('menu').setAttribute('aria-expanded','false')}
function checkBar(){
 const visible=el=>el.getBoundingClientRect().top<innerHeight&&el.getBoundingClientRect().bottom>0
 id('bar').hidden=!selected||innerWidth>760||id('pick').getBoundingClientRect().bottom>0||visible(form)||visible($('footer'))||dialog.open||!!$('input:focus,textarea:focus,select:focus')||(window.visualViewport&&visualViewport.height<innerHeight*.8)
}
for(const ev of ['resize','scroll','focusin','focusout']) window.addEventListener(ev,checkBar)
dialog.onclose=checkBar
reset()
const canvas=$('canvas'), ctx=canvas.getContext('2d')
function seeds(){
 canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight
 ctx.fillStyle='#9f4b372a'
 for(let i=1;i<110;i++){
  const x=canvas.width*((i*.61803)%1),y=canvas.height*((i*i*.377)%1)
  if(x>canvas.width*.08&&x<canvas.width*.49)continue
  ctx.beginPath();ctx.ellipse(x,y,1.6,4,i,0,Math.PI*2);ctx.fill()
 }
}
seeds()
window.addEventListener('resize',seeds)
for(const el of [$('.hero'),...document.querySelectorAll('article')]){
 el.onpointermove=e=>{
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
  const target=el===$('.hero')?id('art'):el
  target.style.transform='perspective(1000px) rotateX('+(-y*7)+'deg) rotateY('+x*8+'deg)'
  if(target!==el)canvas.style.transform='translate('+x*16+'px,'+y*16+'px)'
 }
 el.onpointerleave=()=>{el.style.transform=id('art').style.transform=canvas.style.transform=''}
}

