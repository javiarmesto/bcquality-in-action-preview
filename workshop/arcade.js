'use strict';
// A and B have the same meaning on the slide, with a pointer and in flight.
function fly(){
 const dialog=document.createElement('dialog'), k=page/2-4, q=labs[k-1][lang].quiz;
 dialog.className='flight';
 dialog.setAttribute('aria-labelledby','flightTitle');
 dialog.innerHTML=`<div class="rail"><strong>Task Force · ${skillNames[k-1]}</strong><button id="leave">${t('Volver','Return')} ×</button></div>
 <h2 id="flightTitle">${q[0]}</h2><div class="sky" style="--art:url(art/${k}.webp)">
 <img alt="" src="workshop/art/0.webp">
 ${[0,1].map(n=>`<button data-planet="${n}"><canvas aria-hidden="true" width="13" height="9"></canvas><span>${n?'B':'A'} · ${q[n+1]}</span></button>`).join('')}</div>
 <p aria-live="polite" id="report">${t('Usa ↑ o ↓ para apuntar y espacio para disparar. También puedes tocar una respuesta.','Aim with ↑ or ↓ and fire with Space. You can also tap an answer.')}</p>
 <div class="rail"><button id="again">${t('Reintentar','Retry')}</button><a class="btn primary" href="${url(k,2)}">${t('Ir al ejercicio','Open exercise')} →</a></div>`;
 $('#reader').append(dialog);
 const sky=dialog.querySelector('.sky'),targets=[...sky.querySelectorAll('button')],report=dialog.querySelector('#report');
 const patterns=[
 ['  1   1','  11 12','   1122',' 122222','1223333','12 2222','1  1122','  11  1','  1    '],
 ['1     1','12   12',' 222222','1221122',' 123333','  12222','  11 1 ',' 11  1 ',' 1   1 '],
 ['   1111','  12222',' 122332','1222333',' 122222','  12211','  12221',' 1 11 1','1  1  1'],
 ['1  1  1',' 112112','  12222',' 123333','1223222',' 122333',' 112222',' 1 11 1','1   1 1']
 ];
 targets.forEach((b,j)=>{
 const ctx=b.querySelector('canvas').getContext('2d');
 const colors=j?['','#b44851','#fc9762','#fff0ad']:['','#345ba0','#60e6d0','#ffffda'];
 patterns[k-1].forEach((row,y)=>[...row].forEach((c,x)=>{
 if(c===' ')return;
 ctx.fillStyle=colors[+c];ctx.fillRect(x,y,1,1);ctx.fillRect(12-x,y,1,1)
 }));
 b.onclick=()=>fire(j)
 });
 let aim=0,locked=false,timer;
 const initial=report.textContent;
 function point(n){if(locked)return;aim=n;sky.dataset.aim=n;targets.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))}
 function fire(n){
 if(locked)return;
 point(n);locked=true;sky.classList.add('blast');
 timer=setTimeout(()=>{
 sky.classList.add('freeze');
 targets[n].classList.add('hit');
 report.textContent=(n===q[3]?t('Correcto. ','Correct. '):t('Revisa la evidencia. ','Check the evidence. '))+q[4];
 },matchMedia('(prefers-reduced-motion: reduce)').matches?0:250)
 }
 dialog.querySelector('#again').onclick=()=>{
 clearTimeout(timer);locked=false;sky.className='sky';targets.forEach(b=>b.classList.remove('hit'));
 report.textContent=initial;point(0);sky.focus()
 };
 dialog.onkeydown=e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();point(+(e.key==='ArrowDown'));sky.focus()}
 if(e.code==='Space'&&e.target===sky){e.preventDefault();fire(aim)}
 if(['a','b'].includes(e.key.toLowerCase()))fire(+(e.key.toLowerCase()==='b'))
 };
 dialog.querySelector('#leave').onclick=()=>dialog.close();
 dialog.onclose=()=>{clearTimeout(timer);dialog.remove()};
 sky.tabIndex=0;point(0);dialog.showModal();sky.focus()
}
