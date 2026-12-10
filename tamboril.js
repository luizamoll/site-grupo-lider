(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const menu=$('.menu-toggle'),nav=$('#navigation');
const close=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')};
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)close();else{menu.setAttribute('aria-expanded','true');nav.classList.add('open')}});
$$('#navigation a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});
$('#year').textContent=new Date().getFullYear();
const cfg=window.SITE||{},num=String(cfg.whatsapp||'').replace(/\D/g,'');const valid=/^55[1-9]\d[2-9]\d{7,8}$/.test(num);
$$('.js-interest').forEach(a=>{if(valid){a.href='https://wa.me/'+num+'?text='+encodeURIComponent('Olá! Quero saber mais sobre o Residencial Tamboril.');a.target='_blank';a.rel='noopener noreferrer'}else a.addEventListener('click',()=>{$('#contact-status').textContent='O WhatsApp oficial está em confirmação. Consulte o endereço do escritório.'})});
const items=$$('.t-gallery-tile'),dialog=$('#gallery-dialog'),pic=$('#gallery-image');let current=0,trigger;
function show(i){current=(i+items.length)%items.length;const b=items[current],im=b.querySelector('img');pic.src=im.currentSrc||im.src;pic.alt=im.alt;$('#gallery-heading').textContent=b.querySelector('.t-gallery-title').textContent;$('#gallery-caption').textContent=(current+1)+' / '+items.length+' · '+b.querySelector('small').textContent}
items.forEach((b,i)=>b.addEventListener('click',()=>{trigger=b;show(i);dialog.showModal()}));
$('.t-prev').addEventListener('click',()=>show(current-1));$('.t-next').addEventListener('click',()=>show(current+1));$('#gallery-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)});
const zones=[['Rotatória e acesso','Observe a conexão das vias no desenho comercial.'],['Setor interno','Explore o conjunto de lotes desenhado no interior da via.'],['Setor lateral','Veja a faixa de lotes representada junto à via externa.']];const pins=$$('.t-pin'),buttons=$$('[data-zone]'),canvas=$('#plan-canvas'),scroll=$('#plan-scroll');let zoom=1;
function select(i,move){if(!zones[i])return;$('#zone-title').textContent=zones[i][0];$('#zone-text').textContent=zones[i][1];buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.zone)===i)));if(move){const p=pins[i];scroll.scrollLeft=Math.max(0,p.offsetLeft-scroll.clientWidth/2);scroll.scrollTop=Math.max(0,p.offsetTop-scroll.clientHeight/2)}}
buttons.forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.zone),true)));
function setZoom(value){const old=zoom;zoom=Math.max(1,Math.min(3,value));const centerX=(scroll.scrollLeft+scroll.clientWidth/2)/old,centerY=(scroll.scrollTop+scroll.clientHeight/2)/old;canvas.style.width=(zoom*100)+'%';$('#zoom-value').textContent=Math.round(zoom*100)+'%';scroll.scrollLeft=Math.max(0,centerX*zoom-scroll.clientWidth/2);scroll.scrollTop=Math.max(0,centerY*zoom-scroll.clientHeight/2)}
$$('[data-zoom]').forEach(b=>b.addEventListener('click',()=>setZoom(zoom+Number(b.dataset.zoom)*.5)));$('#zoom-reset').addEventListener('click',()=>{setZoom(1);scroll.scrollLeft=0;scroll.scrollTop=0});
})();