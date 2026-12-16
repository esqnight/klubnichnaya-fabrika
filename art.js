const art = (() => {
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const gradient=(id,colors,line=false)=>{
 const tag=line?'linearGradient':'radialGradient'
 return '<'+tag+' id="'+id+'" '+(line?'x2="0.2" y2="1"':'cx=".32" cy=".22" r=".82"')+'>'+colors.split(' ').map((color,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+color+'"/>').join('')+'</'+tag+'>'
}
const fill=id=>'url(#'+id+')'
const defs='<defs>'+
gradient('red','ff6747 de202c a00019 620018')+gradient('leaf','a3ba56 528026 284116')+
gradient('c0','ad7051 85432a 5a291b 35120e 200805')+gradient('c1','fffef6 fff0cd ebc695 b17b56')+
gradient('c2','ffd2ca fa9ca1 e96776 a52f49')+gradient('c3','775044 50261e 321512 170908')+
gradient('cup','33201c 8e614e e3bc98 fff7dc b58a69')+
gradient('wine','b53b50 802038 5e102a 3e0718',true)+gradient('gold','fff3bb c78242 ffe8a0 b87839',true)+
gradient('silk','6e001b b70f32 ff6977 c21538 81001e f0324f 780222',true)+
'<filter id="shadow" x="-60%" y="-60%" width="240%" height="250%"><feGaussianBlur stdDeviation="13"/></filter>'+
'<g id="cup"><circle r="65" fill="#331b16"/><circle r="63" fill="'+fill('cup')+'"/>'+many(60,i=>'<path transform="rotate('+i*6+')" d="M0 -63L4 -48 5 -62" fill="#673f2c" opacity=".44"/><path transform="rotate('+i*6+')" d="M0 -63L-2 -49 -3 -62" fill="#fff6dc" opacity=".75"/>')+'<circle r="50" fill="#391811" opacity=".53"/></g>'+
'<g id="leaves">'+[-76,-48,42,78,-16,15,113].map((r,i)=>'<g transform="rotate('+r+') scale(1 '+(.65+i%3*.15)+')"><path d="M0 4 Q-16 -8 -9 -19L-7 -16 -6 -26 -4 -24 3 -36 7 -23 10 -24 9 -15 12 -16 Q14 -5 0 4" fill="'+fill('leaf')+'" stroke="#2f4215" stroke-width=".7"/><path d="M0 2L2 -29M1 -8L-6 -16M1 -12L7 -18" fill="none" stroke="#cede84" opacity=".6"/></g>').join('')+'</g></defs>'
function fruit(i){
 const c=[0,1,3,2,1,0,2,0,3,2,0,1][i%12], stripe=['#f7d4a3','#873e2c','#f6acac','#fff4d8'][c]
 const d=['M-46 -14C-52 -54 -18 -54 0 -45C35 -58 55 -34 44 -1C37 24 13 54 0 55C-17 55 -44 15 -46 -14Z','M-44 -9Q-53 -52 -7 -47C22 -52 50 -46 43 -9Q36 34 6 54C-12 63 -39 21 -44 -9Z','M-49 -12C-49 -48 -25 -53 -2 -44C27 -58 55 -37 47 -7C42 14 13 51 -2 52C-19 53 -49 12 -49 -12Z'][i%3]
 const path='M-53 -23 Q-39 -15 -19 -20T14 -19T52 -24V60H-53Z'
 return '<g transform="rotate('+[-18,23,-12,28,21,-24,14,-20,8,-17,25,-13][i%12]+')"><clipPath id="cut'+i+'"><path d="'+d+'"/></clipPath><path d="'+d+'" transform="translate(4 6)" fill="#200703" opacity=".65"/><g clip-path="url(#cut'+i+')"><path d="'+d+'" fill="'+fill('red')+'"/>'+
 many(30,j=>'<ellipse cx="'+(-45+j%10*10+Math.floor(j/10)%2*4)+'" cy="'+(-39+Math.floor(j/10)*10+Math.sin(j)*3)+'" rx="1.5" ry="3" fill="#ffbe63" stroke="#972011"/>')+
 '<path d="'+path+'" fill="'+fill('c'+c)+'" stroke="#5b200e" stroke-opacity=".3"/>'+
 many(40,j=>'<ellipse cx="'+(Math.sin(j*31)*40)+'" cy="'+(-12+j*1.6)+'" rx="1.8" ry="2.6" fill="none" stroke="#fff" opacity=".07"/>')+
 '<path d="M-39 -12Q-44 3 -24 24Q-36 4 -32 -11Z M28 20Q39 0 37 -9Q43 -5 28 20" fill="#fff" opacity=".24"/>'+
 '<g transform="rotate('+(i%2?-21:24)+')">'+many(i%5===2?0:6,j=>{
 let p='M-60 '+(-2+j*9)+' q40 -17 120 -4'
 return '<path d="'+p+'" stroke="#250900" stroke-width="5" opacity=".3" fill="none" transform="translate(0 2)"/><path d="'+p+'" stroke="'+stripe+'" stroke-width="'+(2+j%3)+'" fill="none"/><path d="'+p+'" stroke="white" opacity=".42" fill="none" transform="translate(0 -1)"/>'
 })+'</g></g><use href="#leaves" transform="translate(0 -36) rotate('+((i*37)%50-25)+')"/></g>'
}
function box(b){
 const rows=b.count/b.cols,step=Math.min(137,550/b.cols,453/rows), w=step*b.cols+32,h=step*rows+32
 const rect=(pad,y,color,stroke='none')=>'<rect x="'+(-w/2+pad)+'" y="'+(-h/2+pad+y)+'" width="'+(w-pad*2)+'" height="'+(h-pad*2)+'" rx="6" fill="'+color+'" stroke="'+stroke+'" stroke-width="2"/>'
 return `<svg viewBox="0 0 700 655" role="img" aria-label="Иллюстрация открытой коробки, ${b.count} ягод">${defs}
 <path d="M-40 520C220 344 62 715 365 502S680 383 766 482" stroke="url(#silk)" stroke-width="39" fill="none"/>
 <g transform="translate(393 238) rotate(-12)">
 <rect x="-241" y="-180" width="482" height="355" fill="#582019" opacity=".36" filter="url(#shadow)"/>
 <rect x="-242" y="-191" width="484" height="350" rx="6" fill="url(#wine)"/>
 <rect x="-231" y="-180" width="462" height="328" rx="3" fill="none" stroke="url(#gold)" stroke-width="2"/>
 <text y="-135" font-size="24" font-family="Prata,serif" text-anchor="middle" fill="url(#gold)">Клубничная Фабрика</text>
 <path d="M-50 -116H-8L0 -110 8 -116H50" stroke="#ebbf82" fill="none"/></g>
 <g transform="translate(347 364) rotate(9) scale(1 .94)">
 <g filter="url(#shadow)" opacity=".55">${rect(-6,29,'#4e1b12')}</g>
 ${rect(0,19,'#4a0b1c')}${rect(0,13,fill('wine'))}${rect(0,0,'#81223a','#c86a60')}${rect(5,0,'#f9dfbb','#f6b467')}${rect(13,0,'#79503a')}
 ${many(b.count,i=>'<g transform="translate('+((i%b.cols-(b.cols-1)/2)*step)+' '+((Math.floor(i/b.cols)-(rows-1)/2)*step)+') scale('+step/132+')"><use href="#cup"/><g class="lay" style="animation-delay:'+i*15+'ms">'+fruit(i)+'</g></g>')}
 </g></svg>`
}
function goods(i){
 const piece=i===2?fruit(37)+'<circle cx="37" cy="27" r="18" fill="#303352" stroke="#676081" stroke-width="4"/><path d="M30 19l11 12m-12 0 13-10" stroke="#191a34" stroke-width="5"/>':'<rect x="-30" y="-48" width="60" height="96" rx="'+(i?16:30)+'" fill="url(#c0)"/>'+many(6,j=>'<path d="M-27 '+(j*10-18)+'q28 4 54 -17" stroke="#ffd9ae" stroke-width="3" fill="none"/>')
 return '<svg viewBox="-150 -80 300 160" aria-hidden="true">'+many(3,j=>'<g transform="translate('+((j-1)*80)+' '+(j===1?-9:9)+') rotate('+(j*19-20)+') scale(.86)">'+(i===2?piece.replaceAll('cut37','good'+j):piece)+'</g>')+'</svg>'
}
return {box,goods}
})()
