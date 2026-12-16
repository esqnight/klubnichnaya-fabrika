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
 updateLook()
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
 const fields=Object.fromEntries(['date','time','district','note','card'].map(k=>[k,id(k).value]))
 if(id('look').value) fields.note=referenceText()+' '+fields.note
 show(message({box:selected,...fields}))
}
products.forEach((product,i)=>{
 const el=document.createElement('article')
 el.innerHTML='<img loading="lazy" alt="" src="photos/'+['612-3','619-1','659-1'][i]+'.jpg">'+'<h3>'+product+'</h3><button>Уточнить у менеджера ↗</button>'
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
 ctx.fillStyle='#ffbec821'
 for(let i=1;i<64;i++){
  const x=canvas.width*((i*.61803)%1),y=canvas.height*((i*i*.377)%1)
  if(x>canvas.width*.15&&x<canvas.width*.85)continue
  ctx.beginPath();ctx.ellipse(x,y,1.6,4,i,0,Math.PI*2);ctx.fill()
 }
}
seeds()
window.addEventListener('resize',seeds)
const hero=$('.hero'), bow=$('.bow')
hero.onpointermove=e=>{
 if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
 bow.style.transform='perspective(1000px) rotateX('+(-y*7)+'deg) rotateY('+x*8+'deg)'
 canvas.style.transform='translate('+x*16+'px,'+y*16+'px)'
}
hero.onpointerleave=()=>{bow.style.transform=canvas.style.transform=''}
function referenceText(){
 const select=id('look')
 const link=['652','667','634'][select.selectedIndex-1]
 return 'По мотивам «'+select.value+'» (https://t.me/klubnichnaya_fabrika/'+link+').'
}
function updateLook(){
 const look=id('look')
 id('reference').hidden=!look.value
 id('reference').textContent=look.value?'Вы выбрали «'+look.value+'». Возможность такого оформления и цену уточнит менеджер.':''
}
id('look').onchange=updateLook
for(const button of document.querySelectorAll('[data-look]')){
 button.onclick=()=>{
  id('look').selectedIndex=Number(button.dataset.look)+1
  updateLook()
  location.hash='pick'
 }
}
const slider=$('.slider')
let slide=0, slideTimer
const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
let paused=motion.matches
function scheduleSlide(){
 clearTimeout(slideTimer)
 if(!paused && !document.hidden) slideTimer=setTimeout(()=>moveSlide(1),5000)
}
function setPaused(value){
 paused=value
 id('playback').setAttribute('data-paused',String(paused))
 id('playback').setAttribute('aria-label',paused?'Включить смену фотографий':'Приостановить смену фотографий')
 id('counter').setAttribute('aria-live',paused?'polite':'off')
 scheduleSlide()
}
id('playback').onclick=()=>setPaused(!paused)
document.addEventListener('visibilitychange',scheduleSlide)
motion.addEventListener('change',e=>setPaused(e.matches))
setPaused(paused)
function moveSlide(delta){
 slide=(slide+delta+2)%2
 slider.classList.toggle('second',slide===1)
 id('slide').setAttribute('aria-hidden',String(slide===1))
 id('alternate').setAttribute('aria-hidden',String(slide===0))
 id('counter').textContent='0'+(slide+1)+'　/　02'
 scheduleSlide()
}
id('prev').onclick=()=>moveSlide(-1)
id('forward').onclick=()=>moveSlide(1)
let startX
slider.ontouchstart=e=>{startX=e.touches[0].clientX}
slider.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-startX
 if(Math.abs(dx)>55)moveSlide(dx<0?1:-1)
}
const milkText=id('tasteText').textContent
function flavour(white){
 id('flavour').src=white?'photos/661-1.jpg':'photos/661-0.jpg'
 id('flavour').alt=white?'Ягоды в белом шоколаде':'Ягоды в молочном шоколаде'
 id('tasteText').textContent=white?'Белый шоколад слаще и мягче по вкусу. К нему можно подобрать светлый декор или добавить немного розового.':milkText
 id('white').setAttribute('aria-pressed',String(white))
 id('milk').setAttribute('aria-pressed',String(!white))
}
id('milk').onclick=()=>flavour(false)
id('white').onclick=()=>flavour(true)
