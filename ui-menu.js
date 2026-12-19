(function(){
  const $=id=>document.getElementById(id);
  const bar=document.createElement('div');bar.id='wosMenuBar';bar.innerHTML='<button class="chip" id="wosMenuBtn">☰ Menu</button>';document.body.appendChild(bar);
  const menu=document.createElement('div');menu.id='wosMenu';document.body.appendChild(menu);
  const SECS=[['Vista y movimiento',/^(spd|vw|walk|tod|cty|int|shipJump|qualBtn)$/],['Estaciones y clima',/^(climateBtn|seasonBtn)$/],['Buscar y etiquetas',/^(searchBtn|labBtn|labSzBtn|infoBtn|renBtn)$/],['Sonido y extras',/^(photoBtn|fpsBtn|ambBtn|musBtn)$/],['Guerra',null],['Mundo',null]];
  const secEl={};SECS.forEach(([n])=>{const h=document.createElement('h4');h.textContent=n;const d=document.createElement('div');d.className='sec';secEl[n]=d;menu.appendChild(h);menu.appendChild(d);});
  const pick=b=>{const id=b.id||'',t=b.textContent||'';
    for(const [n,re] of SECS)if(re&&re.test(id))return n;
    if(/guerra|⚔|ejérc|ejerc|alianz|bajas|batalla|conflicto|tropa/i.test(t))return 'Guerra';
    if(/estaci|clima|🌸|☀|❄|🍂|lluvia|nieve/i.test(t))return 'Estaciones y clima';
    return 'Mundo';};
  const top=document.createElement('div');top.id='wosTop';document.body.appendChild(top);
  const tb=document.createElement('div');tb.id='wosTopBtns';
  let topDone=false;
  function organize(){
    document.querySelectorAll('.ui.bot button,.ui.bot .chip').forEach(b=>{if(!b.closest('#wosMenu')){b.style.cssText=(b.style.cssText||'')+';position:static';(b.id==='spd'?bar:secEl[pick(b)]).appendChild(b);}});
    if(!topDone){const t=document.querySelector('.ui.top');if(t){top.appendChild(t);top.appendChild(tb);topDone=true;}}
    const gb=[...document.querySelectorAll('button')].find(b=>/Etiquetas geogr/.test(b.textContent)&&!b.closest('#wosMenu'));
    const nb=[...document.querySelectorAll('button')].find(b=>/Noticias \/ Mundo/.test(b.textContent)&&!b.closest('#wosMenu'));
    if(nb&&nb.parentNode!==tb){nb.style.cssText+=';position:static;left:auto;top:auto;right:auto';tb.appendChild(nb);nb.addEventListener('click',()=>setTimeout(()=>{const p=$('wosCyberPanel');if(p&&p.style.display!=='none'&&gp())gp().style.display='none';},0));}
    if(gb&&gb.parentNode!==tb){gb.style.cssText+=';position:static;left:auto;top:auto;right:auto';tb.appendChild(gb);gb.addEventListener('click',()=>setTimeout(()=>{const p=gp();if(p&&p.style.display!=='none'&&$('wosCyberPanel'))$('wosCyberPanel').style.display='none';},0));}
    const p=$('wosCyberPanel');if(p&&!p.dataset.fx){p.dataset.fx=1;p.style.cssText+=';left:12px;right:auto;top:calc(env(safe-area-inset-top,0px) + 100px);max-height:60vh';}
    const g=gp();if(g&&!g.dataset.fx){g.dataset.fx=1;g.style.cssText+=';left:12px;right:auto;top:calc(env(safe-area-inset-top,0px) + 100px);max-height:60vh';}
  }
  function gp(){const c=document.getElementById('geoClose');return c?c.closest('div[style*="position:fixed"]'):null;}
  $('wosMenuBtn').onclick=()=>{menu.classList.toggle('on');};
  new MutationObserver(organize).observe(document.body,{childList:true,subtree:true});
  organize();
})();
