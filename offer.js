(() => {
 const tab=document.getElementById('offer-tab')
 const offer=document.getElementById('offer')
 const go=document.getElementById('offer-go')
 const exit=()=>offer.close()
 tab.addEventListener('click',()=>{
   const isProduct=!!document.querySelector('.pd .choices')
   go.querySelector('span').textContent=bag.length?'İndirimli Sepetimi Gör':isProduct?(selected?'Ürüne Dön':'Beden Seç'):location.pathname===storePaths.koleksiyon?'Ürünleri İncele':'Alışverişe Başla'
   tab.setAttribute('aria-expanded','true')
   offer.showModal()
   offer.scrollTop=0
 })
 offer.addEventListener('close',()=>tab.setAttribute('aria-expanded','false'))
 
 document.getElementById('offer-close').addEventListener('click',exit)
 offer.addEventListener('click',event=>{
   if(event.target!==offer)return
   const rect=offer.getBoundingClientRect()
   if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)exit()
 })
 go.addEventListener('click',()=>{
   exit()
   if(bag.length){cart();return}
   const focus=document.querySelector(selected?'.pd .buy .btn':'.pd .choices button')
   if(focus){
     focus.focus({preventScroll:true})
     focus.scrollIntoView({block:'center'})
   }else if(location.pathname===storePaths.koleksiyon){
     document.querySelector('.grid')?.scrollIntoView({block:'start'})
   }else goToPage(storePaths.koleksiyon)
 })
})()
