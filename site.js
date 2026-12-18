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
if ($('.gallery')) {
 const photos = [...document.querySelectorAll('.space img')]
 let target = 0
 const select = async (delta) => {
   target=(target+delta+photos.length)%photos.length
   const next=photos[target]
   if (!next.hasAttribute('src')) next.src=next.dataset.src
   try { await next.decode() } catch {return}
   if(photos[target]!==next)return
   photos.forEach((img,i)=>{
     img.classList.toggle('active',i===target)
     img.setAttribute('aria-hidden',i!==target)
     $('.bars').children[i].classList.toggle('on',i===target)
   })
   $('.gallery span').textContent=next.dataset.name
 }
 document.querySelectorAll('[data-delta]').forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.delta))))
 $('.gallery').hidden=false

 const cut=$('#cut'), view=$('.display img')
 const cache=new Map()
 let axis=1
 const media=new URL('.',view.src)
 const file=(a,f)=>new URL(`cut-${f===0?1:a}-${f}.webp`,media).href
 function preload(a,f){
   const path=file(a,f)
   if(!cache.has(path)){
     const img=new Image()
     img.src=path
     cache.set(path,img)
   }
   return cache.get(path)
 }
 function warm(){
   for(let i=0;i<=13;i++)preload(axis,i)
 }
 function renderCut(){
   const frame=Number(cut.value)
   cut.style.setProperty('--fill',(100*frame/13)+'%')
   view.src=preload(axis,frame).src
   view.alt=(document.documentElement.lang==='ru'?'Разрез Kamonohashi MKIV по оси ':'Kamonohashi MKIV section along ')+'XYZ'[axis]+' ('+(frame+1)+'/14)'
 }
 $('.console').hidden=false
 $('.model').addEventListener('pointerenter',warm,{once:true})
 cut.addEventListener('focus',warm,{once:true})
 cut.addEventListener('input',renderCut)
 $('#reset').addEventListener('click',()=>{cut.value=0; renderCut()})
 document.querySelectorAll('[data-axis]').forEach(btn=>btn.addEventListener('click',()=>{
   axis=Number(btn.dataset.axis)
   document.querySelectorAll('[data-axis]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
   if(cut.value==='0')cut.value=8
   renderCut()
   warm()
 }))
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
