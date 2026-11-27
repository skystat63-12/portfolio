(function(){
var root=document.documentElement,btn=document.getElementById('theme');
function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function label(){btn.textContent=isDark()?'Light mode':'Dark mode'}
try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
btn.addEventListener('click',function(){var n=isDark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}label()});
label();
document.getElementById('yr').textContent=new Date().getFullYear();

var W=520,H=340,P=34,svg=document.getElementById('chart'),NS='http://www.w3.org/2000/svg';
var pts=[[1,2.2],[2,2.8],[3,3.6],[4,4.4],[5,4.3],[6,6.0],[7,6.5],[8,7.6],[9,7.4],[10,9.1]],drag=-1;
function sx(x){return P+x/11*(W-2*P)}function sy(y){return H-P-y/10*(H-2*P)}
function ix(p){return (p-P)/(W-2*P)*11}function iy(p){return (H-P-p)/(H-2*P)*10}
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function fit(){var n=pts.length,mx=0,my=0;pts.forEach(function(p){mx+=p[0];my+=p[1]});mx/=n;my/=n;
var a=0,b=0,c=0;pts.forEach(function(p){a+=(p[0]-mx)*(p[0]-mx);b+=(p[0]-mx)*(p[1]-my);c+=(p[1]-my)*(p[1]-my)});
var m=a?b/a:0;return{a:my-m*mx,b:m,r:(a&&c)?b*b/(a*c):0}}
function draw(){svg.innerHTML='';var f=fit(),i;
for(i=0;i<=10;i+=2)svg.appendChild(el('line',{x1:P,x2:W-P,y1:sy(i),y2:sy(i),stroke:'var(--line)'}));
svg.appendChild(el('line',{x1:P,x2:W-P,y1:H-P,y2:H-P,stroke:'var(--muted)'}));
svg.appendChild(el('line',{x1:P,x2:P,y1:P-10,y2:H-P,stroke:'var(--muted)'}));
pts.forEach(function(p){svg.appendChild(el('line',{x1:sx(p[0]),x2:sx(p[0]),y1:sy(p[1]),y2:sy(f.a+f.b*p[0]),stroke:'var(--muted)','stroke-dasharray':'3 3'}))});
svg.appendChild(el('line',{x1:sx(0),x2:sx(11),y1:sy(f.a),y2:sy(f.a+f.b*11),stroke:'var(--ink)','stroke-width':2.5}));
pts.forEach(function(p,k){var c=el('circle',{cx:sx(p[0]),cy:sy(p[1]),r:7,fill:'var(--ink)',stroke:'var(--bg)','stroke-width':2,style:'cursor:grab'});c.dataset.i=k;svg.appendChild(c)});
document.getElementById('eq').textContent='y = '+f.a.toFixed(2)+(f.b<0?' − ':' + ')+Math.abs(f.b).toFixed(2)+'x';
document.getElementById('r2').textContent=f.r.toFixed(3);document.getElementById('n').textContent=pts.length}
function loc(e){var r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
svg.addEventListener('pointerdown',function(e){var t=e.target;
if(t.tagName==='circle'){drag=+t.dataset.i;svg.setPointerCapture(e.pointerId);return}
var l=loc(e);if(l[0]>P&&l[0]<W-P&&l[1]>P-10&&l[1]<H-P){pts.push([cl(ix(l[0]),.2,10.8),cl(iy(l[1]),.2,9.8)]);draw()}});
svg.addEventListener('pointermove',function(e){if(drag<0)return;var l=loc(e);pts[drag]=[cl(ix(l[0]),.2,10.8),cl(iy(l[1]),.2,9.8)];draw()});
['pointerup','pointercancel'].forEach(function(n){svg.addEventListener(n,function(){drag=-1})});
draw();
})();
