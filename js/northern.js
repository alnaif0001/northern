/* Northern Borders only: the thermometer (home), the walk along the pipe (pipe.html), and photo strips */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},all=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},w=$('when');
if(w){var M=JSON.parse(w.dataset.months),bs=all('[data-m]',w),th=w.querySelector('.thm'),
 set=function(n){var m=M[n];$('u-n').textContent=m[0]+'°';$('u-d').textContent=m[1]+'°';th.style.setProperty('--a',m[2]+'%');th.style.setProperty('--b',m[3]+'%');$('u-t').textContent=m[4];$('u-v').textContent=m[5];$('u-w').textContent=m[6];bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var c=$('cut');
if(c){var D=JSON.parse(c.dataset.cut),r=$('cut-r'),car=c.querySelector('.car'),li=all('.belts li',c),dt=all('.bd',c);c.classList.add('js');
 var go=function(){var k=+r.value,p=D.p,i=1;while(i<p.length-1&&p[i][3]<k)i++;var a=p[i-1],b=p[i],t=Math.max(0,Math.min(1,(k-a[3])/((b[3]-a[3])||1))),h=Math.round(a[2]+(b[2]-a[2])*t),n=0,m=1e9;
  car.setAttribute('transform','translate('+(a[0]+(b[0]-a[0])*t).toFixed(1)+' '+(a[1]+(b[1]-a[1])*t).toFixed(1)+')');$('pp-k').textContent=k;$('pp-h').textContent=h;$('pp-t').textContent=Math.round(k/D.v);r.setAttribute('aria-valuetext',k+' كيلومتر من رفحاء');
  D.b.forEach(function(q,j){var e=Math.abs(q[3]-k);if(e<m){m=e;n=j}});li.forEach(function(e,j){e.classList.toggle('on',j===n)});dt.forEach(function(e,j){e.classList.toggle('on',j===n)})};
 r.addEventListener('input',go);dt.forEach(function(e,j){e.addEventListener('click',function(){r.value=Math.round(D.b[j][3]);go()})});go()}
all('[data-fm]').forEach(function(b){b.addEventListener('click',function(){var f=$(b.dataset.fm);f.scrollBy({left:-(+b.dataset.by)*(f.firstElementChild.getBoundingClientRect().width+16),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})});
})();
