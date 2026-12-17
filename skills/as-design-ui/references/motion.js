// AS Design UI motion. Put this line in <head> so the hero starts gathered before the first paint:
//   <script>matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.add("intro")</script>
// Then run the rest after the artwork shapes (.art i) exist.
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const all=q=>[...document.querySelectorAll(q)]
const vt=fn=>reduce||!document.startViewTransition?fn():document.startViewTransition(fn)

// Entrance: number the shapes, then let them fan out; drop the stagger afterwards so hovers feel immediate.
all('.hero .art i').forEach((n,j)=>{n.style.setProperty('--j',j);n.style.setProperty('--d',((j-6)*2.2)+'px')})
requestAnimationFrame(()=>requestAnimationFrame(()=>{
 document.documentElement.classList.remove('intro')
 setTimeout(()=>all('.hero .art i').forEach(n=>n.style.transitionDelay='0s'),1400)
}))

// Depth: the hero shapes follow the pointer, each by its own distance (mouse and pen only).
const art=document.querySelector('.hero .art')
if(art&&!reduce&&matchMedia('(pointer: fine)').matches){
 const area=art.parentElement
 area.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);art.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)})
 area.addEventListener('pointerleave',()=>{art.style.setProperty('--mx',0);art.style.setProperty('--my',0)})
}

// Mode switch: wipe the new theme in as a circle from the button. Call with the click event and a function that applies the mode.
function switchMode(event,apply){
 if(reduce||!document.startViewTransition)return apply()
 const r=event.currentTarget.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
 const R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
 document.startViewTransition(apply).ready.then(()=>document.documentElement.animate(
  {clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},
  {duration:650,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'}))
}

// Filtering: give each card a view-transition name and wrap the filter change in vt(), so cards glide to their new places.
//   all('.grid article').forEach((a,i)=>a.style.viewTransitionName='card-'+i)
//   button.onclick=()=>vt(()=>applyFilter(button.dataset.filter))
