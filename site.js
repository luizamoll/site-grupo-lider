(() => {
'use strict';
const cfg=window.SITE||{};
const motion=document.querySelector('.hero-motion'),hero=document.querySelector('.hero');
if(motion&&hero&&window.matchMedia&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 motion.hidden=false;
 motion.addEventListener('click',()=>{
  const paused=motion.getAttribute('aria-pressed')!=='true';
  hero.classList.toggle('motion-paused',paused);
  motion.setAttribute('aria-pressed',String(paused));
  motion.setAttribute('aria-label',paused?'Retomar movimento da abertura':'Pausar movimento da abertura');
 });
 // O controle só é necessário enquanto a imagem está em movimento.
 const picture=hero.querySelector('.hero-image');
 picture?.addEventListener('animationend',e=>{if(e.animationName==='cinematic-pan'){motion.hidden=true;}});
}
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');nav.classList.add('open');}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
const num=String(cfg.whatsapp||'').replace(/\D/g,'');
const valid=/^55[1-9]\d[2-9]\d{7,8}$/.test(num) && !/^55\d{2}0+$/.test(num);
const contact=document.getElementById('contact-status');
document.querySelectorAll('.js-zap').forEach(a=>{
 if(valid){a.href='https://wa.me/'+num+'?text='+encodeURIComponent(a.dataset.msg||cfg.mensagem||'Olá! Vim pelo site da Líder.');a.target='_blank';a.rel='noopener noreferrer';}
 else{a.href='#contato';a.addEventListener('click',()=>{contact.textContent='O número oficial de WhatsApp está em confirmação. Esta é uma versão de demonstração.';});}
});
document.getElementById('phone-display').textContent=valid?(cfg.whatsappTexto||num):'WhatsApp a confirmar';
const scene=cfg.scenes||{};
document.querySelectorAll('[data-scene]').forEach(img=>{const item=scene[img.dataset.scene];if(item&&item.src){img.src=item.src;if(item.alt)img.alt=item.alt; const label=img.parentElement.querySelector('[data-scene-label]');if(label){label.hidden=item.illustrative===false;}}});
const areas=[
 {title:'Espaço para construir',text:'Conheça as características dos terrenos e consulte as opções de metragem com a equipe comercial.'},
 {title:'Conexão com a natureza',text:'Explore o entorno e converse com a equipe sobre as características naturais de cada empreendimento.'},
 {title:'Localização e acessos',text:'Conheça as vias de acesso e solicite informações sobre a infraestrutura de cada projeto.'}
];
function selectArea(i){if(!areas[i])return;document.getElementById('area-index').textContent=String(i+1).padStart(2,'0')+' — 03';document.getElementById('area-title').textContent=areas[i].title;document.getElementById('area-text').textContent=areas[i].text;document.querySelectorAll('[data-area]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.area)===i)));document.querySelectorAll('[data-zone]').forEach(p=>p.classList.toggle('active',Number(p.dataset.zone)===i));}
document.querySelectorAll('[data-area]').forEach(b=>b.addEventListener('click',()=>selectArea(Number(b.dataset.area))));selectArea(0);
const dialog=document.querySelector('#gallery'),image=document.querySelector('#gallery-img'),title=document.querySelector('#gallery-title'),caption=document.querySelector('#gallery-caption');let trigger;
document.querySelectorAll('.open-gallery').forEach(b=>b.addEventListener('click',()=>{trigger=b;const img=b.querySelector('img');image.src=img.currentSrc||img.src;image.alt=img.alt;title.textContent=b.dataset.gallery==='mirante'?'Mirante do Rio':'Lotes residenciais';caption.textContent=b.dataset.gallery==='mirante'?'Material de divulgação do empreendimento.':'Imagem ilustrativa, não corresponde a terreno específico.';dialog.showModal();}));
document.querySelector('#gallery-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>trigger?.focus());
})();
