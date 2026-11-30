(()=>{const rail=document.querySelector('.slides'),slides=[...rail.children],controls=document.querySelector('.gallery-controls'),thumbs=document.querySelector('.thumbs');if(slides.length<2)return;controls.hidden=false;thumbs.hidden=false;const prev=document.querySelector('#previous'),next=document.querySelector('#next'),status=document.querySelector('#slide-status'),buttons=[...thumbs.querySelectorAll('button')];let index=0;const go=i=>{index=Math.max(0,Math.min(slides.length-1,i));rail.scrollTo({left:index*rail.clientWidth,behavior:'instant'})};const update=()=>{index=Math.round(rail.scrollLeft/rail.clientWidth);prev.disabled=index===0;next.disabled=index===slides.length-1;status.textContent=`${index+1} / ${slides.length}`;buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)))};prev.onclick=()=>go(index-1);next.onclick=()=>go(index+1);buttons.forEach((b,i)=>b.onclick=()=>go(i));rail.addEventListener('scroll',update,{passive:true});rail.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();go(index+(event.key==='ArrowRight'?1:-1))}});window.addEventListener('resize',()=>{rail.scrollLeft=index*rail.clientWidth;update()});update()})();
(() => {
  const current = document.currentScript;
  if (!current) return;
  const cms = document.createElement('script');
  cms.src = new URL('cms/site-content.js', current.src).href;
  document.head.appendChild(cms);
})();
