const shop = (() => {
  const boxes = [
    ['XS',8,1700,4], ['S',12,2500,4], ['M',16,3100,4],
    ['L',20,3900,5], ['XL',25,4700,5], ['2XL',30,5600,6]
  ].map(([size,count,price,cols])=>({size,count,price,cols}))
  const products=['Финики в шоколаде','Бананы в шоколаде','Клубника с голубикой']
  const money=n=>n.toLocaleString('ru-RU')+' ₽'
  const today=(now=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Krasnoyarsk'}).format(now)
  const recommend=n=>boxes.findLast(b=>b.price<=n)
  function message({product,box,date,time,district,note,card}){
    if(product) return 'Здравствуйте! Меня интересует «'+product+'». Подскажите, пожалуйста, доступные варианты, стоимость и ближайшую дату доставки.'
    return ['Здравствуйте! Хочу заказать клубнику в шоколаде.',
      'Набор '+box.size+' · '+box.count+' ягод · '+money(box.price)+' без доставки (предварительно).',
      'Дата: '+date.split('-').reverse().join('.')+', время: '+(time||'обсудить')+' (Красноярск).',
      'Район: '+(district.trim()||'обсудить'),
      note.trim() && 'Оформление: '+note.trim(), card.trim() && 'Можно вложить открытку с текстом «'+card.trim()+'»?',
      'Подтвердите, пожалуйста, наличие, стоимость набора, цену и время доставки.'].filter(Boolean).join('\n')
  }
  return {boxes,products,money,today,recommend,message}
})()
if(typeof module!=='undefined') module.exports=shop
