const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),content=$('#content');
const symbols={menu:'list',heart:'heart',bag:'bag',chat:'whatsapp',ruler:'rulers',arrow:'chevron-right',close:'x-lg',search:'search',pause:'pause-fill',play:'play-fill'}
function icon(k){return '<i class="bi bi-'+symbols[k]+'" aria-hidden="true"></i>'}
document.querySelectorAll('[data-ico]').forEach(e=>e.innerHTML=icon(e.dataset.ico))
const campaignPercent=10
const lineCents=(price,quantity=1)=>Math.round(price*100)*quantity
const products=[
 [0,'İthal Taşlı Abaya',12000,'Siyah','#222','abaya','Gövde ve kol boyunca gümüş tonlu taş işlemeler. Geniş kol kesimi ve ön yüzde boydan boya desen.'],
 [14,'Jakarlı İkili Takım',6719.20,'Ekru','#ede8dd','takim','Önü düğmeli jakarlı üst ve düz paça pantolondan oluşan iki parçalı takım.'],
 [1,'Taş İşlemeli Abaya',11700,'Zümrüt','#166249','abaya','Yakadan etek ucuna inen işlemeli bordür, geniş kol ve düz kesim.'],
 [8,'Katlı Uzun Elbise',8000,'Siyah','#222','elbise','Katlı etek, uzun kollu üst ve hareketli tül detayları.'],
 [2,'Düz Kesim Abaya',11700,'Lacivert','#192b58','abaya','Ön boyunca devam eden ince şerit ve omuzlarda kontrast işlemeler.'],
 [22,'Desenli Kaban',5800,'Siyah / Ekru','#3a3635','dis','İki renkli dokuma yüzey, geniş yakalı kesim ve önde düğmeli kapama.'],
 [11,'Desenli Trençkot',6000,'Çok renkli','#764185','dis','Renkli geometrik desen, uzun kol ve kemerli bel.',{soldOut:true}],
 [3,'İnci Detaylı Abaya',11700,'Siyah','#222','abaya','Omuzda ve kollarda küçük parlak detaylar, sade ön bant ve geniş kesim.'],
 [4,'İşlemeli Kırmızı Abaya',11700,'Kırmızı','#ac1b32','abaya','Ön ve kol boyunca taş işlemeler. Geniş kollu, uzun kesim.'],
 [15,'Düğmeli İkili Takım',6500,'Kahve','#56413c','takim','Önden düğmeli uzun üst ve geniş paça pantolon. Kollarda bağlama detayı.'],
 [19,'Kuşaklı Fırfırlı Elbise',6000,'Fuşya','#cf145c','elbise','Belden kuşaklı, uzun kollu elbise. Ön kısmı ve kolları fırfır detaylı.'],
 [21,'Volanlı Uzun Elbise',6000,'Kırmızı','#be1327','elbise','Uzun kollu, yuvarlak yakalı elbise. Ön yüzünde boydan boya volanlar.']
].map(([id,title,listPrice,color,hex,type,desc,{soldOut=false}={}])=>({
 id,title,listPrice,color,hex,type,desc,soldOut,
 price:Math.round(lineCents(listPrice)*(100-campaignPercent)/100)/100
}))
const categories={koleksiyon:'Tümü',abaya:'Abaya',elbise:'Elbise',takim:'Takım',dis:'Dış giyim'}
const money=n=>n.toLocaleString('tr-TR',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})+' TL'
const badge=p=>p.soldOut?'<span class="product-tag unavailable">Tükendi</span>':
 `<span class="product-tag discount">%${campaignPercent} İndirim</span>`
const priceText=p=>`<del>${money(p.listPrice)}</del> <b class="sale-price">${money(p.price)}</b>`
const priceBlock=p=>`<div class="price"><del>${money(p.listPrice)}</del><span>Sepette <b class="sale-price">${money(p.price)}</b></span></div>`
const likes=new Set(),bag=[]
let curr=products[0],selected=''
const art=p=>'<span class="art p'+p.id+'"><img draggable="false" src="p'+p.id+'.jpg" alt="'+p.title+' · '+p.color+'"></span>'
const like=p=>'<button aria-label="'+(likes.has(p.id)?'Favorilerden çıkar':'Favorilere ekle')+'" data-id="'+p.id+'" data-action="like" aria-pressed="'+likes.has(p.id)+'" class="like '+(likes.has(p.id)?'saved':'')+'">'+icon('heart')+'</button>'
const secondPhotos=new Set([8,11,14])
const alternate=p=>`<span class="art alt-photo alt${p.id}" aria-hidden="true"><img draggable="false" src="alt${p.id}.jpg" alt=""></span>`
const sizes=['S','M','L']
const card=p=>`<article class="card" data-id="${p.id}">
 <div class="card-photo">
  <a class="tile" href="${storePaths['urun-'+p.id]}" tabindex="-1" aria-hidden="true">
   ${art(p)}
   ${secondPhotos.has(p.id)?`<span class="card-angle">${alternate(p)}</span>`:''}
  </a>
  ${badge(p)}${like(p)}
  ${p.soldOut?'':`<div class="fast-bag">
   <button class="fast-toggle" aria-label="Sepete ekle · ${p.title}" aria-expanded="false" aria-controls="fast-${p.id}"><i class="bi bi-bag-plus" aria-hidden="true"></i><span>Sepete Ekle</span></button>
   <div id="fast-${p.id}" class="fast-panel" hidden>
    <div role="group" aria-label="Beden seç ve sepete ekle">
     <b>Beden seç</b>
     ${sizes.map(s=>`<button data-action="addSize" aria-label="${s} beden sepete ekle">${s}</button>`).join('')}
    </div>
   </div>
  </div>`}
 </div>
 <a href="${storePaths['urun-'+p.id]}"><h3>${p.title}</h3><p>${priceText(p)}</p></a>
 <button class="inspect" data-action="inspect" data-id="${p.id}" aria-haspopup="dialog" aria-label="Ürünü Hızlıca İncele · ${p.title}">Ürünü Hızlıca İncele</button>
 ${p.soldOut?'<button class="card-sold-out" disabled>Tükendi</button>':''}
</article>`
const mobileCards=matchMedia('(max-width:760px)')
mobileCards.addEventListener('change',()=>closeFastMenus())
function setFastMenu(box,open){
 box.querySelector('.fast-panel').hidden=!open
 box.querySelector('.fast-toggle').setAttribute('aria-expanded',String(open))
}
function closeFastMenus(except){
 main.querySelectorAll('.fast-panel:not([hidden])').forEach(panel=>{
  if(panel.parentElement!==except)setFastMenu(panel.parentElement,false)
 })
}
function bindCards(){
 for(const card of main.querySelectorAll('.card')){
  const box=card.querySelector('.fast-bag')
  card.onpointerenter=e=>{if(e.pointerType==='mouse')card.classList.add('mouse-over')}
  card.onpointerleave=()=>card.classList.remove('mouse-over')
  if(!box)continue
  const toggle=box.querySelector('.fast-toggle')
  box.onpointerenter=e=>{if(!mobileCards.matches&&e.pointerType==='mouse')setFastMenu(box,true)}
  box.onpointerleave=e=>{
   if(!mobileCards.matches&&e.pointerType==='mouse'&&!box.querySelector(':focus-visible'))setFastMenu(box,false)
  }
  toggle.onclick=e=>{
   const isMouse=!mobileCards.matches&&e.pointerType==='mouse'&&e.detail>0
   setFastMenu(box,isMouse||toggle.getAttribute('aria-expanded')!=='true')
  }
  box.onfocusout=e=>{if(!box.contains(e.relatedTarget))setFastMenu(box,false)}
  box.onkeydown=e=>{
   if(e.key==='Escape'){setFastMenu(box,false);toggle.focus({preventScroll:true})}
  }
 }
}
document.addEventListener('pointerdown',e=>closeFastMenus(e.target.closest('.fast-bag')),true)
function addSize(button){
 const card=button.closest('.card')
 const p=products.find(p=>p.id===Number(card.dataset.id))
 card.querySelector('.fast-toggle').focus({preventScroll:true})
 closeFastMenus()
 putInBag(p,button.textContent,1)
}
// Keep the face masks aligned with the rendered image, including thumbnails.
document.addEventListener('load',event=>{
 const img=event.target
 if(img instanceof HTMLImageElement&&img.matches('.art > img')&&img.naturalHeight){
  img.parentElement.style.setProperty('--photo-ratio',img.naturalWidth/img.naturalHeight)
  const slot=img.parentElement.parentElement
  if(slot.matches('.coverimage,.product-shot,.preview-image,.review-photo,.finder .mini')){
   const alternate=slot.matches('.preview-image')&&img.parentElement.classList.contains('alt-photo')
   slot.style.setProperty(alternate?'--other-photo':'--photo', 'url("'+img.currentSrc+'")')
  }
 }
},true)
function inspectProduct(button){
 const p=products.find(product=>product.id===Number(button.dataset.id))
 show('Hızlı İncele',`<div class="preview-media">
  <div class="preview-image">${art(p)}${secondPhotos.has(p.id)?alternate(p):''}</div>
  ${badge(p)}
  ${secondPhotos.has(p.id)?`<div class="preview-switch">${[1,2].map(n=>`<button aria-label="${n}. fotoğraf" aria-pressed="${n===1}"></button>`).join('')}</div>`:''}
 </div>
 <div class="preview-info">
  <div class="preview-scroll">
   <div class="preview-kind">${categories[p.type]}${like(p)}</div>
   <h3>${p.title}</h3>
   <div class="price">${p.soldOut?priceText(p):`<del>${money(p.listPrice)}</del>`}</div>
   ${p.soldOut?'':`<div class="preview-discount"><i class="bi bi-tag" aria-hidden="true"></i>Sepette %${campaignPercent} indirim<strong>${money(p.price)}</strong></div>`}
   <div class="preview-color"><b>Renk</b><span style="--swatch:${p.hex}"></span>${p.color}</div>
   <p>${p.desc}</p>
  </div>
  <div class="preview-actions">
   ${p.soldOut?`<a class="btn" href="${storePaths['urun-'+p.id]}">Ürün detaylarını incele</a>`:`
    <strong>Beden seç</strong>
    <div class="choices">${sizes.map(s=>`<button data-action="choose" aria-pressed="false">${s}</button>`).join('')}</div>
    <div class="status" aria-live="polite"></div>
    <button data-action="addPreview" data-id="${p.id}" class="btn">${icon('bag')}Sepete Ekle</button>
    <a class="preview-details" href="${storePaths['urun-'+p.id]}">Ürün detaylarını incele <i class="bi bi-arrow-right" aria-hidden="true"></i></a>`}
  </div>
 </div>`,'preview')
 const switches=content.querySelectorAll('.preview-switch button')
 switches.forEach((button,i)=>button.onclick=()=>{
  content.querySelector('.preview-image').classList.toggle('alternate',i===1)
  switches.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 })
}
let carousel
const covers=[['abaya',0,'Abaya'],['takim',14,'Takım'],['elbise',8,'Elbise'],['dis',22,'Dış giyim']]
// Örnek mağazaya ait temsili yorumlar, ürün kimliğine göre eşlenir.
const sampleReviews=[
 {id:14,name:'Elif K.',rating:5,text:'Takım olarak aldım ama ceketini kot pantolonla da çok sık giyiyorum. Ekru tonu tam istediğim gibi.'},
 {id:8,name:'Zeynep A.',rating:4,text:'Eteğin katları yürürken çok güzel hareket ediyor. Boyum 1,60 olduğu için eteğini biraz kısalttırdım.'},
 {id:0,name:'Merve S.',rating:5,text:'Kız kardeşimin nişanında giydim. Kollardaki taşlar ışıkta öyle güzel parlıyor ki takı bile takmadım.'},
 {id:22,name:'Derya T.',rating:5,text:'En çok geniş yakasını sevdim. Siyah bir kazakla giyince desenleri daha da güzel görünüyor.'},
 {id:15,name:'Seda B.',rating:4,text:'Pantolonun paçası beklediğimden biraz daha geniş. Üstün kolundaki bağlama detayı çok hoşuma gitti.'},
 {id:1,name:'Büşra Y.',rating:5,text:'Zümrüt rengini ilk defa denedim. Önündeki işlemelerle çok yakışmış. Sade bir şalla tamamladım.'},
 {id:19,name:'İrem D.',rating:5,text:'Kuşağını arkada bağlayınca belime tam oturdu. Fuşya rengi gün ışığında çok canlı duruyor.'},
 {id:3,name:'Esra G.',rating:5,text:'Sade siyah bir abaya arıyordum. Omuzdaki küçük inci detayları yakından çok zarif duruyor.'},
 {id:21,name:'Melis E.',rating:4,text:'Volanları fotoğrafta biraz fazla bulmuştum. Üzerimde görünce fikrim değişti, çok güzel dökülüyor.'},
 {id:2,name:'Selin M.',rating:5,text:'Kol işlemeleri çok ince. Lacivert tonuna en çok krem rengi şalımı yakıştırdım.'}
]
function reviewBody({name,rating,text}){
 return `<div class="review-by"><strong>${name}</strong>
  <span class="review-stars" role="img" aria-label="5 üzerinden ${rating} puan">${Array.from({length:5},(_,i)=>`<i class="bi bi-star${i<rating?'-fill':''}" aria-hidden="true"></i>`).join('')}</span>
 </div><p class="review-text">“${text}”</p>`
}
function customerReviews(){
 const cards=sampleReviews.map(review=>{
  const p=products.find(product=>product.id===review.id)
  if(!p)return ''
  return `<a class="review-card" href="${storePaths['urun-'+p.id]}">
   ${reviewBody(review)}
   <span class="review-item"><span class="review-photo" aria-hidden="true">${art(p)}</span>
    <strong>${p.title}</strong><span class="review-cta">Ürünü Gör</span>
   </span>
  </a>`
 }).join('')
 return `<section class="reviews" aria-labelledby="reviews-title" aria-describedby="reviews-note">
  <div class="related-head">
   <div><h2 id="reviews-title">Müşteri Yorumları</h2><small id="reviews-note">Örnek mağaza için temsili yorumlar</small></div>
   <div class="related-nav">
    <button aria-label="Önceki yorum" aria-controls="review-track" disabled><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
    <button aria-label="Sonraki yorum" aria-controls="review-track"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
   </div>
  </div>
  <div id="review-track" role="group" aria-label="Ürün yorumları" tabindex="0">${cards}</div>
  <div class="related-progress" aria-hidden="true"><span></span></div>
 </section>`
}
function breadcrumb(category,p){
 const trail=[['anasayfa','Ana sayfa'],['koleksiyon','Tüm ürünler']]
 if(category!=='koleksiyon')trail.push([category,categories[category]])
 if(p)trail.push(['urun-'+p.id,p.title])
 const items=trail.map(([key,label],i)=>i===trail.length-1
  ?`<span aria-current="page">${label}</span>`
  :`<a href="${storePaths[key]}">${label}</a>`)
 return `<nav class="crumb" aria-label="Sayfa yolu">${items.join('<span aria-hidden="true">/</span>')}</nav>`
}
function home(route){
 if(Object.hasOwn(categories,route)){
 const label=route==='koleksiyon'?'Tüm ürünler':categories[route]
 main.innerHTML=`<section class="catalog wrap">
  ${breadcrumb(route)}
  <h1>${label}</h1>
  <div class="grid">${products.filter(p=>route==='koleksiyon'||p.type===route).map(card).join('')}</div>
 </section>`
 bindCards()
 window.scrollTo({top:0,behavior:"instant"});return
 }
 document.body.classList.add('home')
 main.innerHTML=`<section class="showcase" aria-label="Sezon kampanyaları">
 <article class="panel festive active"><canvas width="660" height="520" aria-hidden="true"></canvas>
 <div class="copy"><p>Yıl sonu kampanyası</p><h1><span>Sepette</span> %${campaignPercent} indirim</h1><a class="shop" href="${storePaths.koleksiyon}">Alışverişe Başla</a></div></article>
 <article class="panel black" inert><div class="hero-photo" aria-hidden="true">${art(products.find(p=>p.id===0))}</div><div class="copy"><p>Yeni sezon</p><h2>Taş işlemeli abayalar</h2><a class="shop" href="${storePaths.abaya}">Koleksiyonu Keşfet</a></div></article>
 <article class="panel winter" inert><div class="hero-photo" aria-hidden="true">${art(products.find(p=>p.id===22))}</div><div class="copy"><p>Kış koleksiyonu</p><h2>Dış giyim</h2><a class="shop" href="${storePaths.dis}">Ürünleri İncele</a></div></article>
 <div class="slide-controls"><button class="prev" aria-label="Önceki görsel"><i class="bi bi-chevron-left"></i></button>
 <button class="next" aria-label="Sonraki görsel"><i class="bi bi-chevron-right"></i></button>
 <div class="steps">${[1,2,3].map(n=>'<button aria-label="'+n+'. görsel"></button>').join('')}<button class="play" aria-label="Durdur"></button></div></div>
 </section>
 <section class="covers" aria-label="Kategoriler">${covers.map(([key,id,title])=>'<a class="cover c'+id+'" href="'+storePaths[key]+'"><div class="coverimage">'+art(products.find(p=>p.id===id))+'</div><div class="coverline"><h2>'+title+'</h2><span>Alışverişe Başla</span></div></a>').join('')}</section>
 ${customerReviews()}`
 bindRail($('#review-track'))
 const canvas=$('.showcase canvas'),ctx=canvas.getContext('2d')
 const gr=ctx.createImageData(660,520)
 for(let i=0;i<gr.data.length;i+=4){
  const v=255*Math.random();gr.data.set([v,v,v,255],i)
 }
 ctx.putImageData(gr,0,0)
 const slides=[...main.querySelectorAll('.panel')],steps=[...main.querySelectorAll('.steps button:not(.play)')]
 let index=0,start=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function cycle(n){
  index=(n+3)%3
  slides.forEach((slide,i)=>{slide.classList.toggle('active',i===index);slide.inert=i!==index;steps[i].setAttribute('aria-current',i===index)})
  $('.play').innerHTML=icon(paused?'play':'pause')
  $('.play').setAttribute('aria-label',paused?'Oynat':'Durdur')
  clearInterval(carousel)
  if(!paused)carousel=setInterval(()=>{if(!document.hidden&&!document.querySelector('dialog[open]')&&scrollY<$('.showcase').offsetHeight&&!$('.panel:focus-within'))cycle(index+1)},6500)
 }
 $('.prev').onclick=()=>cycle(index-1);$('.next').onclick=()=>cycle(index+1)
 steps.forEach((b,i)=>b.onclick=()=>cycle(i))
 $('.play').onclick=()=>{paused=!paused;cycle(index)}
 $('.showcase').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 $('.showcase').addEventListener('touchend',e=>{if(!start)return;let a=e.changedTouches[0],dx=a.clientX-start.clientX;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(a.clientY-start.clientY))cycle(index+(dx<0?1:-1));start=null},{passive:true})
 cycle(0);window.scrollTo({top:0,behavior:"instant"})
}
const contact=$('.contact')
const offerTab=$('#offer-tab')
const mobileDetail=matchMedia('(max-width:760px)')
const footerObserver=new IntersectionObserver(([entry])=>{
 contact.classList.toggle('away',entry.isIntersecting)
})
footerObserver.observe($('footer'))
function onScroll(){
 document.body.classList.toggle('scrolled',scrollY>32)
 const info=mobileDetail.matches&&main.querySelector('.pd .info')
 const start=info&&info.getBoundingClientRect().top
 const end=info&&$('.pd-links').getBoundingClientRect().bottom
 for(const widget of [contact,offerTab]){
  const rect=info&&widget.getBoundingClientRect()
  widget.classList.toggle('over-detail',!!rect&&rect.bottom>=start-8&&rect.top<=end+8)
 }
}
window.addEventListener('scroll',onScroll,{passive:true})
window.addEventListener('resize',onScroll)
window.addEventListener('load',onScroll)
$('#newsletter').onsubmit=e=>{e.preventDefault();$('#newsletter output').textContent='Demo önizlemesi · E-posta adresi kaydedilmedi.';e.target.reset()}


let units=1,bagTimer=0
function relatedProducts(current){
 const pool=products.filter(p=>p.id!==current.id)
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[pool[i],pool[j]]=[pool[j],pool[i]]
 }
 const items=pool.slice(0,10)
 return `<section class="catalog related" aria-labelledby="related-title" aria-roledescription="ürün kaydırıcısı">
  <div class="related-head"><h2 id="related-title">Benzer Ürünler</h2>
   <div class="related-nav">
    <button aria-label="Önceki ürünler" aria-controls="related-track" disabled><i class="bi bi-chevron-left" aria-hidden="true"></i></button>
    <button aria-label="Sonraki ürünler" aria-controls="related-track"><i class="bi bi-chevron-right" aria-hidden="true"></i></button>
   </div>
  </div>
  <div id="related-track" tabindex="0" role="group" aria-label="Benzer ürünler listesi">${items.map(card).join('')}</div>
  <div class="related-progress" aria-hidden="true"><span></span></div>
 </section>`
}
function bindRail(track){
 const bar=track.parentElement.querySelector('.related-progress span')
 function cardStep(){
  const [first,second]=track.children
  return second.getBoundingClientRect().left-first.getBoundingClientRect().left
 }
 const [back,next]=track.parentElement.querySelectorAll('.related-nav button')
 if(track.children.length<2){back.disabled=next.disabled=true;return}
 function sync(){
  if(!track.isConnected){watcher.disconnect();return}
  const max=track.scrollWidth-track.clientWidth
  const step=cardStep()
  const start=Math.round(track.scrollLeft/step)
  const end=start+Math.round(track.clientWidth/step)-1
  for(let i=0;i<track.children.length;i++){
   track.children[i].classList.toggle('rail-start',i===start)
   track.children[i].classList.toggle('rail-end',i===end)
  }
  back.disabled=track.scrollLeft<1
  next.disabled=track.scrollLeft>=max-1
  bar.style.width=100*track.clientWidth/track.scrollWidth+'%'
  bar.style.transform='translateX('+100*track.scrollLeft/track.clientWidth+'%)'
 }
 function move(direction){
  closeFastMenus()
  const step=cardStep()
  const index=Math.round(track.scrollLeft/step)+direction
  track.scrollTo({left:index*step,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 back.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 track.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 }
 track.onscroll=sync
 const watcher=new ResizeObserver(sync)
 watcher.observe(track)
 sync()
}
function mobilePurchaseBar(p){
 if(p.soldOut)return ''
 return `<section class="purchase-bar" aria-label="${p.title} satın alma">
  <div id="purchase-sizes" hidden>
   <div class="row"><strong>Beden seç</strong><button data-action="size">Beden tablosu</button></div>
   <div class="purchase-options">${sizes.map(s=>`<button aria-pressed="false">${s}</button>`).join('')}</div>
  </div>
  <div class="purchase-line">
   <div class="purchase-total" aria-live="polite"><small></small><strong></strong></div>
   <button class="purchase-size" aria-controls="purchase-sizes" aria-expanded="false"><span>Beden</span><i class="bi bi-chevron-up" aria-hidden="true"></i></button>
   <button class="purchase-add">${icon('bag')} Sepete Ekle</button>
  </div>
 </section>`
}
function syncPurchaseBar(){
 const bar=$('.purchase-bar')
 if(!bar)return
 const total=lineCents(curr.price,units)
 bar.querySelector('small').textContent=units===1?'Sepette':`Sepette · ${units} adet`
 bar.querySelector('.purchase-total strong').textContent=money(total/100)
 bar.querySelector('.purchase-size span').textContent=selected||'Beden'
 bar.querySelector('.purchase-size').setAttribute('aria-label',selected?'Bedeni değiştir, seçili beden '+selected:'Beden seç')
 bar.querySelectorAll('.purchase-options button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===selected))
}
let purchaseObserver,trailObserver
function bindPurchaseBar(){
 const bar=$('.purchase-bar')
 if(!bar)return
 const toggle=$('.purchase-size'),panel=$('#purchase-sizes'),add=$('.purchase-add')
 function expand(open){
  panel.hidden=!open
  requestAnimationFrame(onScroll)
  toggle.setAttribute('aria-expanded',open)
  if(open)(panel.querySelector('[aria-pressed=true]')||panel.querySelector('.purchase-options button')).focus({preventScroll:true})
 }
 toggle.onclick=()=>expand(panel.hidden)
 add.onclick=()=>{if(!selected)return expand(true);expand(false);flyBag()}
 bar.querySelectorAll('.purchase-options button').forEach((button,i)=>{
  button.onclick=()=>{
   main.querySelectorAll('.info .choices button')[i].click()
   expand(false)
   add.focus({preventScroll:true})
  }
 })
 bar.onkeydown=e=>{if(e.key==='Escape'){expand(false);toggle.focus({preventScroll:true})}}
 purchaseObserver=new IntersectionObserver(([entry])=>{
  bar.hidden=entry.intersectionRatio>=.95
  if(bar.hidden)expand(false)
  else requestAnimationFrame(onScroll)
 },{rootMargin:'-101px 0px -76px 0px',threshold:.95})
 purchaseObserver.observe($('.info .buy .btn'))
 syncPurchaseBar()
}
function product(p){
 curr=p;selected='';units=1
 const photos=[art(p)]
 if(secondPhotos.has(p.id))photos.push(alternate(p))
 main.innerHTML=`<div class="pd">
 ${breadcrumb(p.type,p)}
 <section class="detail">
 <div class="photoCol">
 <div class="gallery" role="group" aria-label="Ürün fotoğrafları">
  ${photos.map((photo,i)=>`<div class="frame f0 product-shot${i?' extra-shot':''}" role="group" aria-label="${p.title}, ${i+1}. fotoğraf">${photo}</div>`).join('')}
 </div>
 <div class="gallerynav">${photos.map((_,i)=>`<button aria-label="${i+1}. fotoğraf" aria-current="${i===0}" ${photos.length===1?'disabled':''}></button>`).join('')}</div>
 </div>
 <div class="info">
 ${badge(p)}<h1>${p.title}</h1>
 <section class="summary">
 <button class="summaryhead" data-action="expand" aria-expanded="false">Ürünle ilgili detaylar <i class="bi bi-plus-lg"></i></button>
 <div class="synopsis"><p>${p.desc.split('.')[0]}.</p>
 <div class="extra" hidden><p>${p.desc.split('.').slice(1).join('.').trim()}</p>
 <p><b>Renk</b> · ${p.color}<br><b>Kategori</b> · ${categories[p.type]}<br><b>Bedenler</b> · S, M, L</p></div>
 <button class="more" data-action="expand" aria-expanded="false">Daha fazla detay <i class="bi bi-chevron-down"></i></button></div>
 </section>
 ${p.soldOut?`${priceBlock(p)}
 <div class="row buy"><button class="btn" disabled>Tükendi</button>${like(p)}</div>
 <button class="instant" data-action="related">Benzer ürünleri gör</button>`:`
 <div class="row sizehd">Beden <button class="underline" data-action="size">${icon('ruler')} Beden tablosu</button></div>
 <div class="choices">${sizes.map(s=>'<button data-action="choose" aria-pressed="false">'+s+'</button>').join('')}</div>
 <div class="status" aria-live="polite"></div>
 ${priceBlock(p)}
 <div class="quantity" aria-label="Adet"><button data-action="minus" aria-label="Adet azalt" disabled>−</button><output>1</output><button data-action="plus" aria-label="Adet artır">+</button></div>
 <div class="row buy"><button class="btn" data-action="add">Sepete Ekle</button>${like(p)}</div>
 <button class="instant" data-action="quick">Hemen Al</button>`}
 <div class="accord">
 <details><summary>Değişim ve İade</summary><p>Örnek iade süresi teslimattan itibaren 14 gündür.</p><button data-action="returns">İade adımlarını gör ${icon('arrow')}</button></details>
 <details><summary>Teslimat ve Kargo</summary><p>${shippingTerms}</p><p>Örnek hazırlık süresi 1–3 iş günüdür. Gönderim sonrası takip bağlantısı e-posta ile paylaşılır.</p></details>
 </div>
 <div class="service"><button class="ask" data-action="chat">${icon('chat')}WhatsApp ile sor</button><button data-action="likes">${icon('heart')}İstek listem</button><button data-action="alert"><i class="bi bi-bell"></i>Fiyat düşünce haber ver</button></div>
 </div></section>
 <div class="pd-links"><button data-action="reviews">Yorumlar ${icon('arrow')}</button><button data-action="payment">Ödeme seçenekleri ${icon('arrow')}</button></div></div>${relatedProducts(p)}${mobilePurchaseBar(p)}`
 bindPurchaseBar()
 bindRail($('#related-track'))
 bindCards()
 window.scrollTo({top:0,behavior:"instant"})
 const gallery=$('.gallery'),dots=main.querySelectorAll('.gallerynav button')
 const crumb=$('.pd .crumb')
 const measureTrail=()=>{
  const gap=gallery.getBoundingClientRect().top-$('.pd').getBoundingClientRect().top
  gallery.style.setProperty('--trail',Math.ceil(gap)+'px')
 }
 trailObserver=new ResizeObserver(measureTrail)
 trailObserver.observe(crumb)
 measureTrail()
 if(dots.length>1){
  const step=()=>gallery.querySelector('.extra-shot').offsetLeft
  dots.forEach((dot,i)=>dot.onclick=()=>gallery.scrollTo({left:i*step(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}))
  gallery.onscroll=()=>{
   const active=Math.round(gallery.scrollLeft/(step()||1))
   dots.forEach((dot,i)=>dot.setAttribute('aria-current',i===active))
  }
 }
 main.querySelectorAll('.accord details').forEach(d=>d.ontoggle=onScroll)
}
function updateUnits(n){
 units=Math.min(10,Math.max(1,n));$('.quantity output').textContent=units
 $('.quantity [data-action=minus]').disabled=units===1
 $('.quantity [data-action=plus]').disabled=units===10
 syncPurchaseBar()
}
function expandInfo(){
 const extra=$('.extra');extra.hidden=!extra.hidden
 document.querySelectorAll('.summary button').forEach(b=>b.setAttribute('aria-expanded',!extra.hidden))
 $('.summaryhead i').className='bi bi-'+(extra.hidden?'plus':'dash')+'-lg'
 $('.more').innerHTML=extra.hidden?'Daha fazla detay <i class="bi bi-chevron-down"></i>':'Daha az detay <i class="bi bi-chevron-up"></i>'
 requestAnimationFrame(onScroll)
}
function ready(root=main){
 if(root.querySelector('.choices [aria-pressed=true]'))return true
 root.querySelector('.status').textContent='Sepete eklemek için bir beden seç.'
 root.querySelector('.choices button').focus({preventScroll:true})
 root.querySelector('.choices').scrollIntoView({block:'nearest',behavior:'smooth'})
 return false
}
function flyBag(){
 if(ready())putInBag(curr,selected,units)
}
function addPreview(button){
 if(!ready(content))return
 const p=products.find(p=>p.id===Number(button.dataset.id))
 const size=content.querySelector('.choices [aria-pressed=true]').textContent
 modal.close()
 putInBag(p,size,1)
}
function putInBag(p,size,quantity){
 if(p.soldOut||bagTimer)return
 let entry=bag.find(o=>o.s===size&&o.p.id===p.id)
 if(entry)entry.n+=quantity
 else bag.push({p,s:size,n:quantity})
 countBag()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){cart();return}
 const pack=$('#pack')
 $('.drop').innerHTML=art(p)
 $('.success small').textContent=p.title+' · '+size+' · '+quantity+' adet'
 pack.showModal()
 const finish=()=>{stopBag();cart()}
 pack.onclick=e=>{if(!e.target.closest('a'))finish()}
 bagTimer=setTimeout(finish,2200)
}
function stopBag(){
 clearTimeout(bagTimer);bagTimer=0
 const pack=$('#pack')
 if(pack){pack.onclick=null;pack.close()}
}
$('#pack').addEventListener('cancel',ev=>{ev.preventDefault();stopBag()})
function countBag(){
 const num=bag.reduce((n,o)=>n+o.n,0)
 $('[data-action=bag]').innerHTML=icon('bag')+(num?'<span class="num">'+num+'</span>':'')
}
function cartLine({p,s,n},i){
 return `<div class="cart-line">
  <a href="${storePaths['urun-'+p.id]}" class="cart-photo">${art(p)}</a>
  <div><a href="${storePaths['urun-'+p.id]}"><strong>${p.title}</strong></a>
   <div class="cart-meta">${p.color} · Beden ${s}</div>
   <div class="row"><div class="cart-units">
    <button data-action="changeQty" data-id="${i}" data-step="-1" aria-label="Adedi azalt" ${n===1?'disabled':''}>−</button>
    <span>${n}</span>
    <button data-action="changeQty" data-id="${i}" data-step="1" aria-label="Adedi artır">+</button>
   </div><strong>${money(lineCents(p.listPrice,n)/100)}</strong></div>
   <button class="cart-remove" data-action="del" data-id="${i}">Kaldır</button>
  </div></div>`
}
// Ücretsiz kargo sınırı, sepet indirimi uygulandıktan sonra hesaplanır.
const freeShippingTL=7500
const shippingTerms=`İndirim sonrası ${money(freeShippingTL)} ve üzeri siparişlerde kargo ücretsiz.`
function shippingMeter(total){
 const limit=freeShippingTL*100
 const remaining=Math.max(0,limit-total)
 const percent=Math.min(100,total*100/limit)
 const message=!total?`<strong>${money(freeShippingTL)}</strong> ve üzeri kargo ücretsiz`:
  remaining?`Ücretsiz kargoya <strong>${money(remaining/100)}</strong> kaldı`:'<strong>Ücretsiz kargo kazandın!</strong>'
 return `<div class="shipping-meter${remaining?'':' reached'}">
  <div class="shipping-message" role="status"><i class="bi bi-${remaining?'truck':'check-circle-fill'}" aria-hidden="true"></i><span>${message}</span></div>
  <div class="shipping-track" role="progressbar" aria-label="Ücretsiz kargo" aria-valuenow="${Math.floor(percent)}" aria-valuetext="${remaining?money(remaining/100)+' kaldı':'Kargo ücretsiz'}">
   <span style="width:${percent}%"></span>
  </div>
 </div>`
}
function cart(){
 countBag()
 const sum=bag.reduce((n,o)=>n+lineCents(o.p.listPrice,o.n),0)
 const total=bag.reduce((n,o)=>n+lineCents(o.p.price,o.n),0)
 const discount=sum-total
 const previous=modal.open&&modal.classList.contains('cart-drawer')?content.querySelector('.shipping-track span'):null
 const from=previous?getComputedStyle(previous).width:'0px'
 const empty=`<div class="cart-empty">${icon('bag')}<h3>Sepetin henüz boş.</h3><a class="btn" href="${storePaths.koleksiyon}">Koleksiyonu keşfet</a></div>`
 const lines='<div class="cart-lines">'+bag.map(cartLine).join('')+'</div>'
 const totals=`<div class="cart-totals">
  <div class="row">Ara toplam <span>${money(sum/100)}</span></div>
  <div class="row saving">Sepette %${campaignPercent} indirim <span>−${money(discount/100)}</span></div>
  <div class="row cart-total" aria-live="polite">Toplam <span>${money(total/100)}</span></div>
  ${btn('close','Alışverişe devam et')}
  <small>Örnek sepet · Ödeme alınmaz.</small></div>`
 show('Sepetim',shippingMeter(total)+(bag.length?lines+totals:empty),'cart-drawer')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const fill=content.querySelector('.shipping-track span')
  fill.animate([{width:from},{width:fill.style.width}],{duration:420,easing:'cubic-bezier(.2,.8,.25,1)'})
 }
}
function updateCart(button){
 const i=Number(button.dataset.id),step=Number(button.dataset.step)
 const y=$('.cart-lines').scrollTop
 if(step)bag[i].n=Math.max(1,bag[i].n+step)
 else bag.splice(i,1)
 cart()
 if(bag.length)$('.cart-lines').scrollTop=y
 const target=content.querySelector('[data-id="'+i+'"][data-step="'+step+'"]:enabled')||content.querySelector('[data-id="'+i+'"][data-step="1"]')||content.querySelector('.btn')
 target.focus({preventScroll:true})
}
function quick(){
 if(!ready())return
 show('Sipariş özeti',item(curr)+'<p>'+selected+' beden · '+units+' adet</p><h3 class="row">İndirimli toplam <span>'+money(lineCents(curr.price,units)/100)+'</span></h3><p class="note">Örnek işlem · Ödeme alınmaz ve sipariş gönderilmez.</p>'+btn('close','Ürüne dön'))
}


const pageRoutes=new Map(Object.entries(storePaths).map(([route,path])=>[path,route]))
function goToPage(path){
 if(location.pathname===path&&!location.hash){render();return}
 history.pushState(null,'',path)
 transitionPage()
}
function transitionPage(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){render();return}
 if(document.startViewTransition){
  document.startViewTransition(render)
 }else{
  render()
  main.animate([{opacity:.35},{opacity:1}],{duration:260,easing:'ease-out'})
 }
}
function render(){
 purchaseObserver?.disconnect()
 trailObserver?.disconnect()
 closeChat()
 if($('#offer').open)$('#offer').close()
 stopBag();clearInterval(carousel);document.body.classList.remove('home');modal.close();requestAnimationFrame(onScroll)
 const legacy=location.hash.slice(1)
 const path=Object.hasOwn(storePaths,legacy)?storePaths[legacy]:location.pathname.replace(/\/$/,'')||'/'
 if(path!==location.pathname||Object.hasOwn(storePaths,legacy))history.replaceState(null,'',path+location.search)
 const route=pageRoutes.get(path),p=products.find(p=>route==='urun-'+p.id)
 const label=route==='koleksiyon'?'Tüm ürünler':categories[route]
 document.title=p?p.title+' • Ürün detayı':label?label+' • Marka Adınız':'Yeni sezon • Koleksiyon'
 if(p)product(p);else home(route)
}
window.addEventListener('popstate',transitionPage)
let stopHint=()=>{}
function searchHint(field){
 const names=Object.entries(categories).filter(([key])=>key!=='koleksiyon'&&products.some(p=>p.type===key)).map(([,v])=>v)
 const hints=[...names,'ve daha fazlası']
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let i=0,n=0,timer,removing=false
 function step(){
  clearTimeout(timer)
  if(!modal.open||!field.isConnected||field.value||document.hidden)return
  if(reduced.matches){field.placeholder=names.join(', ')+' ve daha fazlası';return}
  const word=hints[i]
  n+=removing?-1:1
  field.placeholder=word.slice(0,n)
  let delay=removing?37:88
  if(n===word.length){removing=true;delay=i===hints.length-1?1650:1100}
  if(n===0){removing=false;i=(i+1)%hints.length;delay=180}
  timer=setTimeout(step,delay)
 }
 function reset(){
  clearTimeout(timer)
  if(field.value){field.placeholder='';return}
  n=0;removing=false;step()
 }
 field.addEventListener('input',reset)
 document.addEventListener('visibilitychange',reset)
 reduced.addEventListener('change',reset)
 stopHint=()=>{
  clearTimeout(timer);field.removeEventListener('input',reset)
  document.removeEventListener('visibilitychange',reset)
  reduced.removeEventListener('change',reset);stopHint=()=>{}
 }
 reset()
}
function show(title,body,mode=''){
 stopHint()
 modal.classList.remove('leaving')
 const panels=['finder','cart-drawer','preview']
 for(const kind of [...panels,'mobile-nav'])modal.classList.toggle(kind,mode===kind)
 modal.classList.toggle('right-panel',panels.includes(mode))
 document.querySelector('[data-action="menu"]').setAttribute('aria-expanded',String(mode==='mobile-nav'))
 $('.bar h2').textContent=title;content.innerHTML=body
 modal.setAttribute('aria-label',title)
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function dismiss(){
 if(!modal.matches('.right-panel,.mobile-nav')||matchMedia('(prefers-reduced-motion: reduce)').matches){modal.close();return}
 if(modal.classList.contains('leaving'))return
 modal.classList.add('leaving')
 setTimeout(()=>{if(modal.classList.contains('leaving'))modal.close()},230)
}
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
modal.addEventListener('close',()=>{if(!modal.open){
 if(modal.classList.contains('preview'))content.replaceChildren()
 stopHint();modal.classList.remove('finder','leaving','mobile-nav','cart-drawer','preview','right-panel')
 document.querySelector('[data-action="menu"]').setAttribute('aria-expanded','false')
}})
const note='<p class="note">Bu içerik demo amaçlıdır. Gerçek mağazanın koşullarını yansıtmaz.</p>'
const opt=(a,t)=>'<button class="option" data-action="'+a+'">'+t+icon('arrow')+'</button>'
const link=(k,t)=>'<a class="option" href="'+storePaths[k]+'">'+t+icon('arrow')+'</a>'
const item=p=>'<span class="item"><span class="mini">'+art(p)+'</span><span>'+p.title+' · '+p.color+'<br>'+priceText(p)+' '+badge(p)+'</span></span>'
const list=arr=>arr.map(p=>link('urun-'+p.id,item(p))).join('')
const btn=(a,t)=>'<button data-action="'+a+'" class="btn">'+t+'</button>'
const waCard=$('#wa-card'),waButton=$('.contact [data-action=chat]')
let waSource
function closeChat(restoreFocus=false){
 if(waCard.hidden)return
 waCard.hidden=true
 waButton.setAttribute('aria-expanded','false')
 if(restoreFocus)(waSource?.isConnected && !waSource.closest('dialog')?waSource:waButton).focus({preventScroll:true})
}
function openChat(source){
 if(!waCard.hidden){closeChat();return}
 if(modal.open)modal.close()
 waSource=source
 const message=location.pathname.startsWith('/urun/')
  ?'Merhaba, '+curr.title+' ('+curr.color+') için '+(selected?selected+' beden ölçülerini':'beden tablosunu')+' paylaşır mısınız?'
  :'Merhaba, ürünlerinizle ilgili bilgi alabilir miyim?'
 $('#wa-send').href='https://wa.me/?text='+encodeURIComponent(message)
 waCard.hidden=false
 waButton.setAttribute('aria-expanded','true')
 $('#wa-close').focus({preventScroll:true})
}
$('#wa-close').addEventListener('click',()=>closeChat(true))
document.addEventListener('click',e=>{
 if(!e.target.closest('#wa-card,[data-action="chat"]'))closeChat()
},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeChat(true)})

const actions={
 inspect:inspectProduct,addSize,
 related:()=>$('.related').scrollIntoView({block:'start'}),
 payment:()=>show('Ödeme yöntemleri','<img class="paydemo" src="payment.png" alt="Mastercard, Visa, American Express, Troy"><p>Bu örnek mağazada kart bilgisi girilmez ve ödeme alınmaz.</p>'),
 about:()=>show('Hakkımızda','<p>Abaya, elbise, takım ve dış giyim tasarımlarını bir araya getiren örnek koleksiyon.</p>'+link('koleksiyon','Tüm ürünleri gör')),
 ig:()=>show('Instagram','<p>Bu önizlemede gerçek bir Instagram hesabı bağlı değil.</p>'+link('koleksiyon','Koleksiyonu keşfet')),
 social:e=>show(e.getAttribute('aria-label'),'<p>Bu önizlemede bir sosyal medya hesabı bağlı değil.</p>'),

 close:dismiss,
 menu:()=>show('Menü','<div role="navigation" aria-label="Mağaza menüsü">'+link('anasayfa','Ana sayfa')+Object.entries(categories).map(([k,t])=>link(k,k==='koleksiyon'?'Tüm ürünler':t)).join('')+'</div>'+opt('help','Yardım'),'mobile-nav'),
 search:()=>{
  show('Ürün ara','<div class="field">'+icon('search')+'<input id="q" type="search" autocomplete="off" placeholder="Abaya, elbise, takım…" aria-label="Ürün ara" autofocus></div><div id="results"></div>','finder')
  const q=$('#q'),r=$('#results')
  const plain=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  q.oninput=()=>{
   const terms=plain(q.value.trim()).split(/\s+/)
   const matches=products.filter(p=>terms.every(t=>plain(p.title+' '+p.color+' '+categories[p.type]).includes(t)))
   r.innerHTML=list(matches)||'<p>Sonuç bulunamadı. Başka bir ürün veya renk dene.</p>'
   r.scrollTop=0
  }
  q.oninput();q.focus({preventScroll:true});searchHint(q)
 },
 like:e=>{
  const id=+e.dataset.id
  likes.has(id)?likes.delete(id):likes.add(id)
  document.querySelectorAll('[data-action="like"][data-id="'+id+'"]').forEach(b=>{
   b.classList.toggle('saved',likes.has(id))
   b.setAttribute('aria-pressed',likes.has(id))
   b.setAttribute('aria-label',likes.has(id)?'Favorilerden çıkar':'Favorilere ekle')
  })
  $('[data-action=likes]').classList.toggle('saved',likes.size>0)
 },
 likes:()=>show('Favorilerim',list(products.filter(p=>likes.has(p.id)))||'<p>Henüz favori ürünün yok.</p>'+link('koleksiyon','Ürünleri keşfet')),
 choose:e=>{
  const root=modal.contains(e)?content:main
  if(root===main){selected=e.textContent;syncPurchaseBar()}
  root.querySelectorAll('.choices button').forEach(b=>b.setAttribute('aria-pressed',b===e))
  root.querySelector('.status').textContent=''
 },
 addPreview,
 add:flyBag,quick,minus:()=>updateUnits(units-1),plus:()=>updateUnits(units+1),expand:expandInfo,
 reviews:()=>{
  const review=sampleReviews.find(r=>r.id===curr.id)
  show('Yorumlar',review?reviewBody(review)+'<small class="note">Temsili yorum</small>':'<p>Bu ürün için henüz yorum bulunmuyor.</p>')
 },
 alert:()=>show('Fiyat düşünce haber ver',item(curr)+'<p class="note">Bu demoda bildirim gönderilmez.</p>'+btn('close','Ürüne dön')),
 bag:cart,del:updateCart,changeQty:updateCart,
 size:()=>show('Beden tablosu','<p>Örnek vücut ölçüleri (cm)</p><table><thead><tr><th>Beden</th><th>Göğüs</th><th>Bel</th><th>Basen</th></tr></thead><tbody><tr><th>S</th><td>84–88</td><td>66–70</td><td>92–96</td></tr><tr><th>M</th><td>89–93</td><td>71–75</td><td>97–101</td></tr><tr><th>L</th><td>94–98</td><td>76–80</td><td>102–106</td></tr></tbody></table><p class="note">Bu tablo temsili ölçüler içerir. Ürüne ait doğrulanmış ölçüler değildir.</p>'+btn('help','Beden desteği al')),
 help:()=>show('Nasıl yardımcı olalım?',opt('size','Beden seçiminde yardım')+opt('shipping','Kargo ve teslimat')+opt('returns','İade ve değişim')+btn('chat',icon('chat')+'WhatsApp ile sor')),
 chat:openChat,
 returns:()=>show('İade ve değişim','<p>Örnek iade süresi 14 gündür.</p><h3>1. Sipariş bilgilerini hazırla</h3><p>Sipariş numaranı ve iade etmek istediğin ürünü belirle.</p><h3>2. Destek ekibine ulaş</h3><p>İade veya değişim talebini ilet. Kargo kodunu ve gönderim adresini teyit et.</p><h3>3. Kargonu takip et</h3><p>Paketi teslim ettiğinde verilen takip numarasını sakla.</p>'+note+btn('help','Destek al')),
 shipping:()=>show('Kargo ve teslimat','<p>'+shippingTerms+'</p><p>Örnek hazırlık süresi 1–3 iş günüdür. Sipariş kargoya verildiğinde takip bağlantısı e-posta ile paylaşılır.</p>'+note+btn('help','Destek al')),
 privacy:()=>show('KVKK aydınlatma metni','<p>Bu yerel örnekte sepet ve favoriler yalnızca sayfa açıkken bellekte tutulur. Sipariş veya mesaj gönderimi yapılmaz.</p><p class="note">Mağazanın kendi aydınlatma metni burada yer alacaktır.</p>'),
 sale:()=>show('Mesafeli satış sözleşmesi','<p>Bu bölümde satıcı bilgileri, ürün, ödeme, teslimat ve iade koşulları yer alır.</p>'+note),
 terms:()=>show('Ön bilgilendirme formu','<p>Bu bölümde siparişten önce ürün özellikleri, toplam tutar, kargo ve iletişim bilgileri gösterilir.</p>'+note)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]'),b=e.target.closest('[data-action]')
 if(a&&!e.defaultPrevented&&!e.button&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&!a.target&&
    a.origin===location.origin&&pageRoutes.has(a.pathname)){
  e.preventDefault()
  goToPage(a.pathname)
  return
 }
 if(b)actions[b.dataset.action]?.(b)
 if(e.target===modal){
  const r=modal.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
 }
})
document.addEventListener('contextmenu',e=>{if(e.target.closest('.art'))e.preventDefault()})
history.scrollRestoration='manual';render()

// Keep touch, keyboard, zoom, nested scrollers and reduced motion native.
let raf=0,goal=0,previousTime=0
function cancelWheel(){cancelAnimationFrame(raf);raf=0;previousTime=0}
function glide(now){
 const d=goal-window.scrollY,dt=previousTime?Math.min(48,now-previousTime):16
 previousTime=now
 if(Math.abs(d)<2){window.scrollTo({top:goal,behavior:'instant'});cancelWheel();return}
 const move=Math.sign(d)*Math.max(1,Math.abs(d)*(1-Math.exp(-dt/82)))
 window.scrollTo({top:scrollY+move,behavior:'instant'})
 raf=requestAnimationFrame(glide)
}
window.addEventListener('wheel',e=>{
 if(e.defaultPrevented||!e.cancelable||e.ctrlKey||e.shiftKey||!e.deltaY||document.querySelector('dialog[open]')||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return
 if(e.deltaMode===0&&Math.abs(e.deltaY)<44){cancelWheel();return}
 const max=document.documentElement.scrollHeight-innerHeight
 if(max<=0)return
 const dy=e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?innerHeight:1)
 if(!raf||dy*(goal-scrollY)<0)goal=scrollY
 goal=Math.max(0,Math.min(goal+dy,max))
 e.preventDefault()
 if(!raf)raf=requestAnimationFrame(glide)
},{passive:false})
for(const name of ['pointerdown','keydown','touchstart','popstate','resize'])window.addEventListener(name,cancelWheel,{passive:true})


