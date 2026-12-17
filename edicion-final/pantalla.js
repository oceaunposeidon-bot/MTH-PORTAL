(()=>{
 'use strict';
 const script=document.currentScript, pagina=script.dataset.pagina;
 const original=document.querySelector('main'); if(!original)return;
 const root=document.createElement('section'); root.id='edicion-final'; root.setAttribute('aria-label','Portada interactiva');
 const scene=document.createElement('div');scene.className='edicion-lienzo';root.append(scene);
 const img=new Image();img.alt='';img.src=new URL('portada.webp',script.src).href;scene.append(img);
 function control(target,x,y,w,h){
  if(!target)throw new Error('Control original ausente');
  const link=target.tagName==='A', el=document.createElement(link?'a':'button');
  el.className='edicion-control';if(link)el.href=target.href;else el.type='button';
  el.setAttribute('aria-label',target.getAttribute('aria-label')||target.dataset.title||target.textContent.trim());
  Object.assign(el.style,{left:x/960*100+'%',top:y/540*100+'%',width:w/960*100+'%',height:h/540*100+'%'});
  const sync=()=>{if(link)el.href=target.href;const p=target.getAttribute('aria-pressed');if(p!==null)el.setAttribute('aria-pressed',p);};sync();
  new MutationObserver(sync).observe(target,{attributes:true,attributeFilter:['href','aria-pressed']});
  el.addEventListener('click',e=>{if(link&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;e.preventDefault();target.click();});scene.append(el);
 }
 const q=s=>original.querySelector(s), all=s=>[...original.querySelectorAll(s)];
 try{
  if(pagina==='tribu'){
   control(q('.eu-return'),0,0,161,22);
   const flags=all('.mth-bandera'); if(flags.length!==28)throw Error('Banderas');
   flags.forEach((b,i)=>control(b,252+i*16.85,0,16.85,22));
   ['ares','apolo','hades'].forEach((v,i)=>control(q('.god.'+v),[9,160,312][i],229,[146,147,147][i],153));
   all('.profile').forEach((b,i)=>control(b,468+(i%5)*97,230+Math.floor(i/5)*76,94,73));
   const arenas=all('.arena'); const codes=['P7VH4Z','PD39WZ','89326900','VfVN5f','76davgcw','AGX3DU'];
   if(arenas.length!==6||arenas.some((b,i)=>b.dataset.code!==codes[i]))throw Error('Códigos de arenas');
   arenas.forEach((b,i)=>control(b,[9,166,328,482,638,797][i],411,[153,157,150,153,154,155][i],88));
   control(q('#join'),370,504,244,31);
  }else if(pagina==='portal'){
   [['.card.tribu',8,314],['.card.poseidon',329,301],['.card.dream',637,315]].forEach(([s,x,w])=>control(q(s),x,245,w,225));
   control(q('.cta'),283,484,390,43);
  }else if(pagina==='poseidon'){
   ['gratis','estandar','premium','vip'].forEach((v,i)=>control(q('.panorama [data-plan="'+v+'"]'),[379,519,657,801][i],220,[131,131,137,137][i],172));
   const a=all('.panorama a.hot');control(a[0],370,400,555,47);control(a[1],370,459,270,44);control(q('.panorama [data-plan="vip-action"]'),653,459,276,44);
  }else return;
 }catch(err){console.error('Se conserva la portada anterior:',err);return;}
 document.body.append(root);
 const ready=()=>document.documentElement.classList.add('edicion-final-lista');
 if(img.complete&&img.naturalWidth)ready();else img.addEventListener('load',ready,{once:true});
})();
