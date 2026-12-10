(function(){
  /* language + gate + form: */
  var doc=document.documentElement;function T(x){return (window.LAOHI_T||{})[x]||x}
  function setLang(l){doc.lang=l;document.querySelectorAll('[data-'+l+']').forEach(function(el){el.innerHTML=el.getAttribute('data-'+l)});
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});try{localStorage.setItem('laohi-lang',l)}catch(e){}}
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});
  
  var gate=document.getElementById('gate'),ok=false;try{ok=sessionStorage.getItem('laohi-hcp')==='1'}catch(e){}
  if(!ok&&!/[?&]nogate/.test(location.search)){gate.classList.add('show');document.getElementById('gate-yes').focus()}
  document.getElementById('gate-yes').addEventListener('click',function(){gate.classList.remove('show');try{sessionStorage.setItem('laohi-hcp','1')}catch(e){}});
  document.querySelectorAll('[data-pick]').forEach(function(a){a.addEventListener('click',function(){var r=document.getElementById(a.dataset.pick==='dist'?'t-dist':(a.dataset.pick==='data'?'t-data':'t-clinic'));if(r)r.checked=true})});
  var fm=document.getElementById('form');if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var f=e.target;if(!f.reportValidity())return;var d=new FormData(f),ty=f.querySelector('input[name=type]:checked'),lb=ty?f.querySelector('label[for='+ty.id+']').textContent:'';var body=['Type: '+lb,'Name: '+(d.get('name')||''),'Clinic / company: '+(d.get('org')||''),'E-mail: '+(d.get('email')||''),'Country: '+(d.get('country')||''),'Laser model / markets: '+(d.get('detail')||''),'','Message:',d.get('message')||''].join('\n');if(f.dataset.busy)return;var su='[LaOhi inquiry] '+lb+' — '+(d.get('org')||''),gm='https://mail.google.com/mail/?view=cm&fs=1&to=jino.kim%40ohitech.co.kr&su='+encodeURIComponent(su)+'&body='+encodeURIComponent(body),bt=f.querySelector('button[type=submit]'),dn=document.getElementById('done'),fl=document.getElementById('fail');f.dataset.busy='1';if(bt){bt.disabled=true;bt.setAttribute('aria-busy','true')}if(fl)fl.style.display='none';var ac=window.AbortController?new AbortController():null,tm=ac?setTimeout(function(){ac.abort()},20000):0;fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},signal:ac?ac.signal:undefined,body:JSON.stringify({type:'laohi-'+(ty?ty.value:'general'),company_name:d.get('org')||'',contact_name:d.get('name')||'',email:d.get('email')||'',country:d.get('country')||'',subject:su,message:body+'\n\nSite: '+location.pathname+' ('+document.documentElement.lang+')'})}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(j){clearTimeout(tm);delete f.dataset.busy;if(bt)bt.removeAttribute('aria-busy');if(j&&j.success===true){dn.style.display='block';return}if(bt)bt.disabled=false;if(!fl){fl=document.createElement('p');fl.id='fail';fl.className='form-done';fl.setAttribute('role','alert');dn.parentNode.insertBefore(fl,dn.nextSibling)}fl.textContent=T('Sorry, your inquiry could not be sent. Please e-mail jino.kim@ohitech.co.kr directly.')+' ';var a=document.createElement('a');a.href=gm;a.target='_blank';a.rel='noopener';a.textContent=T('Open Gmail')+' →';fl.appendChild(a);fl.style.display='block'})});
  function pickFromHash(){var m=location.hash.match(/^#contact-(clinic|dist|data)$/);if(!m)return;var r=document.getElementById('t-'+m[1]);if(r)r.checked=true;var c=document.getElementById('contact');if(c)c.scrollIntoView()}
  pickFromHash();addEventListener('hashchange',pickFromHash);
  /* mobile menu */
  var bg=document.getElementById('burger'),mn=document.getElementById('menu');
  bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
  mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');bg.setAttribute('aria-expanded',false)})});
  /* hero signature — first-version concept animation, recoloured to the black/white system.
     Concept cross-section: laser pulse on patch -> shockwave into dermis / fat. Red = laser only. */
  var cv=document.getElementById('wave');if(!cv)return;var ctx=cv.getContext('2d');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W,H,dpr,L,FS,lobules=[],fibers=[],waves=[],hits=[],n=0,last=-9999,beam=0,bx=0;
  function rnd(s){var x=Math.sin(s*9301+49297)*233280;return x-Math.floor(x)}
  function size(){dpr=Math.min(devicePixelRatio||1,2);var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);build()}
  function build(){
    var narrow=W<520,x0=W*.02,x1=W*(narrow?.6:.66);
    FS=Math.max(11,Math.min(14,W*.022));
    L={x0:x0,x1:x1,tx:W*(narrow?.65:.71),patch:H*.24,epi:H*.27,der:H*.305,sub:H*.52,bot:H*.93};
    lobules=[];var i=0,y=L.sub+10;
    while(y<L.bot-6){var x=x0+(rnd(i)*14);
      while(x<x1-8){var r=11+rnd(i*7+x)*9;if(y+r<L.bot)lobules.push({x:x+r,y:y+rnd(x+i)*6,r:r});x+=r*2+2+rnd(x)*4;i++}
      y+=26;i++}
    fibers=[];for(var f=0;f<7;f++)fibers.push({y:L.der+12+f*(L.sub-L.der-20)/6,ph:rnd(f+3)*6,a:2+rnd(f)*2});
  }
  function KO(){return false}
  function label(t,y,ly){ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L.x1-4,ly);ctx.lineTo(L.x1+14,ly);ctx.lineTo(L.tx-6,y);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.66)';ctx.font='500 '+FS+'px "Pretendard Variable",system-ui';ctx.textBaseline='middle';ctx.fillText(t,L.tx,y)}
  function draw(t){
    ctx.clearRect(0,0,W,H);var x0=L.x0,x1=L.x1,w=x1-x0,pt=L.patch-H*.018;
    ctx.save();ctx.beginPath();ctx.rect(x0,pt,w,L.bot-pt);ctx.clip();
    var g=ctx.createLinearGradient(0,L.epi,0,L.bot);g.addColorStop(0,'#1d1d1d');g.addColorStop(.25,'#171717');g.addColorStop(1,'#121212');ctx.fillStyle=g;ctx.fillRect(x0,L.epi,w,L.bot-L.epi);
    ctx.fillStyle='#2b2b2b';ctx.fillRect(x0,L.epi,w,L.der-L.epi);
    ctx.lineWidth=.8;fibers.forEach(function(F){ctx.strokeStyle='rgba(225,225,225,.17)';ctx.beginPath();for(var x=x0;x<=x1;x+=4){var d=0;waves.forEach(function(v){var dd=Math.hypot(x-v.x,F.y-L.patch);d+=Math.exp(-Math.pow((dd-v.r)/10,2))*3*v.a});ctx.lineTo(x,F.y+Math.sin(x*.035+F.ph)*F.a+d)}ctx.stroke()});
    lobules.forEach(function(o){var p=0;waves.forEach(function(v){var dd=Math.hypot(o.x-v.x,o.y-L.patch);p+=Math.exp(-Math.pow((dd-v.r)/14,2))*v.a});var r=o.r*(1-.12*p);
      ctx.beginPath();ctx.ellipse(o.x,o.y,r,r*.86,0,0,Math.PI*2);ctx.fillStyle='rgba(210,210,210,'+(.06+.09*p)+')';ctx.fill();ctx.strokeStyle='rgba(230,230,230,'+(.2+.4*p)+')';ctx.lineWidth=.8;ctx.stroke()});
    for(var i=waves.length-1;i>=0;i--){var v=waves[i];v.r=(t-v.t)*.15;v.a=Math.max(0,1-v.r/(H*.8));if(v.a<=0){waves.splice(i,1);continue}
      for(var j=0;j<3;j++){var rr=v.r-j*9;if(rr<=0)continue;ctx.beginPath();ctx.arc(v.x,L.patch,rr,0,Math.PI);ctx.strokeStyle='rgba(255,255,255,'+(v.a*(j?.18:.55))+')';ctx.lineWidth=j?.7:1.3;ctx.stroke()}}
    ctx.restore();
    // patch: black, irradiated spots turn white (the built-in marker)
    var ph=L.epi-L.patch+H*.018;
    ctx.fillStyle='#000';ctx.fillRect(x0,pt,w,ph);
    hits.forEach(function(h){h.v=Math.min(1,h.v+.03);var gg=ctx.createLinearGradient(h.x-w*.045,0,h.x+w*.045,0),c='rgba(240,240,240,';gg.addColorStop(0,c+'0)');gg.addColorStop(.5,c+(.88*h.v)+')');gg.addColorStop(1,c+'0)');ctx.fillStyle=gg;ctx.fillRect(h.x-w*.045,pt,w*.09,ph)});
    ctx.fillStyle='rgba(255,255,255,.16)';for(var s=0;s<90;s++)ctx.fillRect(x0+rnd(s)*w,pt+2+rnd(s+50)*(ph-4),1,1);
    ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=1;ctx.strokeRect(x0+.5,pt+.5,w-1,L.bot-pt-1);
    if(beam>0){var gb=ctx.createLinearGradient(0,H*.07,0,pt);gb.addColorStop(0,'rgba(224,87,60,0)');gb.addColorStop(1,'rgba(224,87,60,'+beam+')');ctx.strokeStyle=gb;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(bx,H*.07);ctx.lineTo(bx,pt);ctx.stroke();
      var gl=ctx.createRadialGradient(bx,pt,0,bx,pt,22);gl.addColorStop(0,'rgba(255,150,120,'+beam+')');gl.addColorStop(1,'rgba(224,87,60,0)');ctx.fillStyle=gl;ctx.fillRect(bx-22,pt-22,44,44);beam=Math.max(0,beam-.022)}
    var ko=KO();
    label(T('Black diamond patch'),L.patch-H*.035,L.patch-H*.004);
    label(T('Epidermis'),(L.epi+L.der)/2+H*.015,(L.epi+L.der)/2);
    label(T('Dermis'),(L.der+L.sub)/2,(L.der+L.sub)/2);
    label(T('Subcutaneous fat'),(L.sub+L.bot)/2,(L.sub+L.bot)/2);
    ctx.font='600 '+FS+'px "Pretendard Variable",system-ui';ctx.textBaseline='alphabetic';
    ctx.fillStyle='#e0573c';ctx.fillText('Q-switched Nd:YAG · 1064 nm',x0,H*.045);
    if(W>=520){ctx.fillStyle='rgba(255,255,255,.45)';ctx.textAlign='right';ctx.fillText(T('Pulse ')+String(n).padStart(3,'0'),x1,H*.045);ctx.textAlign='left'}
  }
  function fire(t){var w=L.x1-L.x0,step=w/14,i=n%13;if(i===0&&n>0)hits=[];bx=L.x0+step*(i+1);hits.push({x:bx,v:.05});waves.push({x:bx,t:t,r:0,a:1});beam=1;n++;last=t}
  var raf=null;function loop(t){if(t-last>1300)fire(t);draw(t);raf=requestAnimationFrame(loop)}
  size();addEventListener('resize',function(){size();if(reduce)still()});
  function still(){hits=[];waves=[];bx=L.x0+(L.x1-L.x0)*.4;for(var q=1;q<6;q++)hits.push({x:L.x0+(L.x1-L.x0)/14*q,v:1});waves.push({x:bx,t:-900,r:0,a:1});draw(0)}
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){if(reduce)still()})});
  if(reduce)still();
  else if('IntersectionObserver' in window)new IntersectionObserver(function(e){if(e[0].isIntersecting){if(!raf)raf=requestAnimationFrame(loop)}else{cancelAnimationFrame(raf);raf=null}}).observe(cv);
  else raf=requestAnimationFrame(loop);
})();
