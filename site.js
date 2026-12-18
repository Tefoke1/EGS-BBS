'use strict'
const $ = selector => document.querySelector(selector)
const menu = $('#menu')
menu.hidden = false
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  $('#nav').classList.toggle('open',open)
}
menu.addEventListener('click',()=>showMenu(menu.getAttribute('aria-expanded')==='false'))
document.addEventListener('click',e=>{ if(!menu.contains(e.target))showMenu(false) })
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){showMenu(false); menu.focus()}
})
if ($('.shot')) {
 // Every frame is already present. Network responses only refine a picture,
 // never select a slide, axis or depth. Failed images keep their inline version.
 const photos=[...document.querySelectorAll('.shot')]
 const sheets=[...document.querySelectorAll('.frames')]
 const bars=document.querySelectorAll('[data-slide]')
 const axes=document.querySelectorAll('[data-axis]')
 const cut=$('#cut'), display=$('.display')
 const ru=document.documentElement.lang==='ru'
 let slide=0, axis=1
 const pending=new WeakSet()
 const retryAfter=new WeakMap()
 function refine(box){
   if(!box.dataset.detail || pending.has(box) || performance.now()<retryAfter.get(box))return
   pending.add(box)
   const hd=new Image()
   hd.alt=box.firstElementChild.alt
   hd.decoding='async'
   hd.fetchPriority='low'
   hd.onload=()=>{
     box.replaceChildren(hd)
     delete box.dataset.detail
     pending.delete(box)
   }
   hd.onerror=()=>{
     pending.delete(box)
     retryAfter.set(box,performance.now()+30000)
   }
   hd.src=box.dataset.detail
 }
 function showSlide(index){
   slide=(index+photos.length)%photos.length
   photos.forEach((photo,i)=>{
     photo.hidden=i!==slide
     bars[i].setAttribute('aria-pressed',String(i===slide))
   })
   $('.gallery span').textContent=photos[slide].dataset.name
   refine(photos[slide])
 }
 for(const b of document.querySelectorAll('[data-delta]'))b.addEventListener('click',()=>showSlide(slide+Number(b.dataset.delta)))
 bars.forEach((b,i)=>b.addEventListener('click',()=>showSlide(i)))
 $('.gallery').hidden=false
 refine(photos[0])

 function draw(){
   const sheet=sheets[axis], frame=cut.valueAsNumber, max=Number(cut.max)
   const columns=Number(sheet.style.getPropertyValue('--columns'))
   const rows=Number(sheet.style.getPropertyValue('--rows'))
   sheet.style.setProperty('--x',(-100*(frame%columns)/columns)+'%')
   sheet.style.setProperty('--y',(-100*Math.floor(frame/columns)/rows)+'%')
   cut.style.setProperty('--fill',(100*frame/max)+'%')
   const pos=frame===0?(ru?'Весь корпус':'Full hull'):'XYZ'[axis]+' · '+frame+(ru?' из ':' of ')+max
   cut.setAttribute('aria-valuetext',pos)
   display.setAttribute('aria-label','Kamonohashi MKIV · '+pos)
 }
 axes.forEach((btn,i)=>btn.addEventListener('click',()=>{
   const depth=cut.valueAsNumber/Number(cut.max)
   axis=i
   const sheet=sheets[axis]
   cut.max=Number(sheet.dataset.count)-1
   cut.value=Math.max(1,Math.round((depth||2/3)*Number(cut.max)))
   axes.forEach((key,j)=>{
     key.setAttribute('aria-pressed',String(j===axis))
     sheets[j].hidden=j!==axis
   })
   draw()
   refine(sheet)
 }))
 cut.addEventListener('input',draw)
 $('#reset').addEventListener('click',()=>{cut.value=0;draw()})
 draw()
 $('.console').hidden=false
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
     if(entries.some(entry=>entry.isIntersecting)){
       observer.disconnect()
       refine(sheets[axis])
     }
   })
   observer.observe(display)
 }else refine(sheets[axis])
}
if($('#mm')){
 const number = new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:5})
 function calculate(){
   const mm=$('#mm'), cells=$('#cells')
   const edge=mm.valueAsNumber/cells.valueAsNumber
   $('output').value=mm.validity.valid && cells.validity.valid && Number.isFinite(edge) && edge>0 ? (edge<0.00001?'< '+number.format(0.00001):number.format(edge)):'—'
 }
 for(const input of document.querySelectorAll('.scale input'))input.addEventListener('input',calculate)
 calculate()
}
document.querySelectorAll('[data-motion]').forEach(button=>{
 const img=button.closest('figure').querySelector('img')
 const still=img.src
 button.hidden=false
 button.addEventListener('click',()=>{
   const play=img.src===still
   img.src=play?button.dataset.motion:still
   button.textContent=play?button.dataset.stop:button.dataset.start
 })
})
