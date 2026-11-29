(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}

/* ---------- data ---------- */
var G='https://github.com/AhmedBsher/';
var PROJECTS=[
{c:'mechanical',cat:'Mechanical design',t:'Truck Tailgate 4-Bar Mechanism',img:'images/truck-tilgate.png',
 d:'Design, analysis and physical prototype of a four-bar linkage for a truck tailgate. SolidWorks for the CAD, analytical kinematics, MATLAB for simulation and data processing.',
 g:'A linkage that lifts and lowers the tailgate smoothly, with the theory checked against a physical prototype.',
 s:['SolidWorks','MATLAB','Kinematic analysis','CAD'],
 f:['Four-bar linkage design','Kinematic analysis','Computational simulation','Physical prototype','Stress analysis','Motion optimization'],gh:'Truck-Tailgate-Motion-4-Bar-Mechanism-Project'},
{c:'mechanical',cat:'Thermo-fluids and hardware',t:'Saybolt Viscometer',img:'images/saybolt-viscometer.jpg',
 d:'A semi-automated take on the classical Saybolt viscometer. It times a fixed volume of fluid through a standard orifice and turns that time into kinematic viscosity, with live readings.',
 g:'Measure the kinematic viscosity of Newtonian fluids with live feedback.',
 s:['ESP32','SolidWorks','MATLAB','Python'],
 f:['Semi-automated flow-time measurement','Live viscosity calculation','Real-time data dashboard','Standardized BOM generation'],gh:'Saybolt-Viscometer-Project'},
{c:'mechanical',cat:'Numerical thermodynamics',t:'Heat Transfer Project',img:'images/heat-transfer.png',
 d:'Two heat conduction problems solved numerically in MATLAB.',
 g:'Solve two conduction problems with numerical methods.',
 s:['MATLAB','Heat transfer','Visualization'],
 f:['Steady-state and transient cases','Internal heat generation','Varying boundary conditions'],gh:'Heat_Transfer_Project'},
{c:'mechanical',cat:'Signals and analysis',t:'MATLAB Signal Analysis',img:'',
 d:'MATLAB scripts exploring harmonic superposition, beat phenomena and Fast Fourier Transform spectral analysis in the time and frequency domains.',
 g:'Understand how signals combine and how an FFT reveals their content.',
 s:['MATLAB','FFT','Signal analysis'],f:['Harmonic superposition','Beat phenomena','FFT spectra'],gh:'MATLAB-Signal-Analysis'},
{c:'web',cat:'Front-end',t:'Personal Finance Tracker',img:'images/Personal Finance Tracker.png',
 d:'A web app to track income, expenses and savings goals in real time. Built to sharpen front-end skills.',
 g:'Simple personal budgeting in the browser.',
 s:['HTML','CSS','JavaScript','LocalStorage'],
 f:['Real-time expense tracking','Spending by category','Monthly reports','Responsive dashboard'],gh:'Personal-Finance-Tracke',demo:'https://ahmedbsher.github.io/Personal-Finance-Tracke/'},
{c:'web',cat:'Front-end',t:'To-Do List',img:'images/To-Do-List.png',
 d:'A task manager with filtering, editing and drag-to-reorder.',
 g:'A clean interface for daily goals.',
 s:['HTML','CSS','JavaScript'],
 f:['Task prioritization','Drag-and-drop ordering','Persistent storage','Mobile friendly'],gh:'To-Do-List',demo:'https://ahmedbsher.github.io/To-Do-List/'}
];
var TOOLS=[
['CAD','SolidWorks','CSWP and CSWA certified. My main design tool.'],
['CAD','AutoCAD','2D drafting and mechanical drawings.'],
['SIM','ANSYS','Simulation and analysis of parts.'],
['MATH','MATLAB','Numerical analysis, heat transfer, kinematics, signals.'],
['MATH','EES','Thermodynamics and fluid property calculations.'],
['HW','Arduino / ESP32','Sensors and control for prototypes like the viscometer.'],
['WEB','HTML / CSS / JS','Responsive front-end work. Meta Front-End certificate.'],
['ART','Photoshop','Visual design for drawings and web.'],
['PY','Python','Data handling and small tools.']
];

/* ---------- theme, nav, progress ---------- */
var root=document.documentElement;
if(localStorage.getItem('theme'))root.setAttribute('data-theme',localStorage.getItem('theme'));
$('#theme').onclick=function(){var n=root.getAttribute('data-theme')==='light'?'dark':'light';root.setAttribute('data-theme',n);localStorage.setItem('theme',n)};
$('#burger').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(function(a){a.onclick=function(){$('#nav').classList.remove('open')}});
$('#yr').textContent=new Date().getFullYear();
var secs=$$('main section[id]');
function onScroll(){
  var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight);
  $('#progress').style.width=(p*100)+'%';
  var y=h.scrollTop+innerHeight*.4,cur='';
  secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
  $$('#nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
  var r=$('#rail').getBoundingClientRect(),f=Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height));
  $('#rail-fill').style.height=(f*100)+'%';
  gScroll=h.scrollTop;
}
var gScroll=0;addEventListener('scroll',onScroll,{passive:true});

/* crosshair */
var xh=$('#xhair');
addEventListener('mousemove',function(e){xh.style.opacity=1;xh.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
 $('#xy').textContent='X '+String(e.clientX).padStart(4,'0')+' Y '+String(e.clientY).padStart(4,'0')});
document.addEventListener('mouseleave',function(){xh.style.opacity=0});

/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
function watch(){$$('.reveal').forEach(function(el){io.observe(el)})}
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
 var n=+e.target.dataset.count,t0=performance.now();setTimeout(function(){e.target.textContent=n},1300);(function f(t){var k=Math.min(1,(t-t0)/1200);e.target.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})});
$$('[data-count]').forEach(function(el){co.observe(el)});

/* rotating role */
var words=['mechanisms','SolidWorks models','heat transfer problems','test rigs','fast websites'],wi=0,ci=0,del=false,rot=$('#rotator');
(function type(){
  if(reduce){rot.textContent=words[0];return}
  var w=words[wi];ci+=del?-1:1;rot.textContent=w.slice(0,ci);
  var d=del?35:75;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}
  setTimeout(type,d);
})();

/* ---------- projects ---------- */
var cards=$('#cards');
PROJECTS.forEach(function(p,i){
  var b=document.createElement('button');b.className='card reveal';b.dataset.c=p.c;b.type='button';
  b.innerHTML='<div class="ph"></div><div class="body"><small></small><h3></h3><p></p><span class="more">Open spec sheet →</span></div>';
  $('small',b).textContent=p.cat;$('h3',b).textContent=p.t;$('p',b).textContent=p.d.split('. ')[0].replace(/\.$/,'')+'.';
  var ph=$('.ph',b);
  if(p.img){var im=new Image();im.alt='';im.loading='lazy';im.src=p.img;im.onerror=function(){im.remove();ph.innerHTML=gearSvg()};ph.appendChild(im)}else ph.innerHTML=gearSvg();
  b.onclick=function(){openM(p)};
  b.addEventListener('mousemove',function(e){if(reduce)return;var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.transform='perspective(700px) rotateY('+x*8+'deg) rotateX('+(-y*8)+'deg)'});
  b.addEventListener('mouseleave',function(){b.style.transform=''});
  cards.appendChild(b);
});
function gearSvg(){return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><circle cx="32" cy="32" r="10"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7"/><circle cx="32" cy="32" r="20"/></svg>'}
$$('#filters button').forEach(function(b){b.onclick=function(){
  $$('#filters button').forEach(function(x){x.classList.toggle('on',x===b)});
  $$('.card').forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f)});
}});
var modal=$('#modal'),lastFocus;
function openM(p){
  lastFocus=document.activeElement;
  $('#m-cat').textContent=p.cat.toUpperCase();$('#m-title').textContent=p.t;$('#m-desc').textContent=p.d;$('#m-goal').textContent=p.g;
  var im=$('#m-img');if(p.img){im.src=p.img;im.hidden=false;im.onerror=function(){im.hidden=true}}else im.hidden=true;
  var st=$('#m-stack');st.innerHTML='';p.s.forEach(function(s){var e=document.createElement('span');e.textContent=s;st.appendChild(e)});
  var fl=$('#m-feat');fl.innerHTML='';p.f.forEach(function(s){var e=document.createElement('li');e.textContent=s;fl.appendChild(e)});
  var L=$('#m-links');L.innerHTML='';
  function link(h,t,pr){var a=document.createElement('a');a.className='btn'+(pr?' primary':'');a.href=h;a.target='_blank';a.rel='noopener';a.textContent=t;L.appendChild(a)}
  if(p.demo)link(p.demo,'Live demo',true);link(G+p.gh,'Source on GitHub',!p.demo);
  modal.hidden=false;document.body.style.overflow='hidden';$('#m-close').focus();
}
function closeM(){modal.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
$('#m-close').onclick=closeM;modal.onclick=function(e){if(e.target===modal)closeM()};
addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeM()});

/* ---------- toolbox ---------- */
var tl=$('#tools'),ti=$('#toolinfo');
TOOLS.forEach(function(t){
  var b=document.createElement('button');b.className='tool';b.type='button';b.innerHTML='<b></b><span></span>';
  $('b',b).textContent=t[0];$('span',b).textContent=t[1];
  function show(){$$('.tool').forEach(function(x){x.classList.toggle('on',x===b)});ti.textContent=t[1]+': '+t[2]}
  b.onmouseenter=show;b.onfocus=show;b.onclick=show;tl.appendChild(b);
});

/* ---------- hero gears ---------- */
var gc=$('#gears'),gx=gc.getContext('2d'),W,H,dpr=1,mx=.5,my=.5,spin=0,vel=0;
function sizeG(){dpr=Math.min(2,devicePixelRatio||1);var r=gc.getBoundingClientRect();W=r.width;H=r.height;gc.width=W*dpr;gc.height=H*dpr;gx.setTransform(dpr,0,0,dpr,0,0)}
sizeG();addEventListener('resize',sizeG);
addEventListener('mousemove',function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight});
function gear(x,y,R,n,ang,col,fill){
  var tooth=R*.17,step=Math.PI*2/n;
  gx.beginPath();
  for(var i=0;i<n;i++){var a=ang+i*step;
    var p=[[a-step*.28,R-tooth*.2],[a-step*.18,R+tooth],[a+step*.18,R+tooth],[a+step*.28,R-tooth*.2]];
    p.forEach(function(q,k){var X=x+Math.cos(q[0])*q[1],Y=y+Math.sin(q[0])*q[1];(i===0&&k===0)?gx.moveTo(X,Y):gx.lineTo(X,Y)});
  }
  gx.closePath();if(fill){gx.fillStyle=fill;gx.fill()}gx.strokeStyle=col;gx.lineWidth=2;gx.stroke();
  gx.beginPath();gx.arc(x,y,R*.28,0,7);gx.stroke();
  gx.globalAlpha=.55;gx.lineWidth=1.5;
  for(var s=0;s<5;s++){var a2=ang+s*Math.PI*2/5;gx.beginPath();gx.moveTo(x+Math.cos(a2)*R*.28,y+Math.sin(a2)*R*.28);gx.lineTo(x+Math.cos(a2)*R*.8,y+Math.sin(a2)*R*.8);gx.stroke()}
  gx.beginPath();gx.arc(x,y,R*.8,0,7);gx.stroke();gx.globalAlpha=1;
}
function drawG(){
  gx.clearRect(0,0,W,H);
  var acc=css('--acc'),cy=css('--cy'),line=css('--line'),bg2=css('--bg2');
  var m=Math.min(W,H*1.1)/52;                 // module scale
  var cx=W*.55+(mx-.5)*30,cyy=H*.46+(my-.5)*24;
  var nA=24,nB=14,nC=32,rA=nA*m*.5,rB=nB*m*.5,rC=nC*m*.5;
  var A={x:cx,y:cyy},tB=-.55,B={x:A.x+Math.cos(tB)*(rA+rB),y:A.y+Math.sin(tB)*(rA+rB)};
  var tC=.9,Cc={x:A.x+Math.cos(tC)*(rA+rC),y:A.y+Math.sin(tC)*(rA+rC)};
  var a=spin;
  var aB=-a*nA/nB+Math.PI/nB+tB*(1+nA/nB)-0;     // meshing phase
  var aC=-a*nA/nC+Math.PI/nC+tC*(1+nA/nC);
  gear(Cc.x,Cc.y,rC,nC,aC,line,'rgba(79,209,255,.05)');
  gear(B.x,B.y,rB,nB,aB,cy,'rgba(79,209,255,.08)');
  gear(A.x,A.y,rA,nA,a,acc,'rgba(255,176,32,.08)');
  gx.fillStyle=acc;gx.font='11px JetBrains Mono, monospace';
  gx.fillText('Z='+nA,A.x-12,A.y+4);
  gx.fillStyle=cy;gx.fillText('Z='+nB,B.x-12,B.y+4);
  gx.fillStyle=css('--mute');gx.fillText('Z='+nC,Cc.x-12,Cc.y+4);
  gx.fillText('ratio A:B = '+(nA/nB).toFixed(2)+':1',Math.max(10,A.x-rA),H-24);
}
var lastS=0;
/* ---------- four-bar linkage ---------- */
var lc=$('#linkage'),lx=lc.getContext('2d'),LW=900,LH=460,ground=200,th=1.0,playing=!reduce,dragging=false;
var r1=$('#r1'),r2=$('#r2'),r3=$('#r3'),playBtn=$('#play');
[['r1','o1'],['r2','o2'],['r3','o3']].forEach(function(p){$('#'+p[0]).oninput=function(){$('#'+p[1]).textContent=this.value}});
var O2={x:330,y:330},O4={x:O2.x+ground,y:330};
function solve(t){
  var a=+r1.value,b=+r2.value,c=+r3.value,s=1.55;
  var A={x:O2.x+a*s*Math.cos(t),y:O2.y-a*s*Math.sin(t)};
  var dx=O4.x-A.x,dy=O4.y-A.y,d=Math.hypot(dx,dy),R1=b*s,R2=c*s;
  if(d>R1+R2||d<Math.abs(R1-R2)||d===0)return null;
  var k=(R1*R1-R2*R2+d*d)/(2*d),h=Math.sqrt(Math.max(0,R1*R1-k*k));
  var px=A.x+k*dx/d,py=A.y+k*dy/d;
  return {A:A,B:{x:px+h*dy/d,y:py-h*dx/d}};   // upper branch
}
function drawL(){
  lx.clearRect(0,0,LW,LH);
  var acc=css('--acc'),cy=css('--cy'),line=css('--line'),ink=css('--ink'),mute=css('--mute');
  lx.strokeStyle=line;lx.lineWidth=1;
  for(var i=0;i<LW;i+=30){lx.beginPath();lx.moveTo(i,0);lx.lineTo(i,LH);lx.stroke()}
  for(var j=0;j<LH;j+=30){lx.beginPath();lx.moveTo(0,j);lx.lineTo(LW,j);lx.stroke()}
  lx.setLineDash([6,6]);lx.strokeStyle=mute;lx.beginPath();lx.moveTo(O2.x,O2.y);lx.lineTo(O4.x,O4.y);lx.stroke();lx.setLineDash([]);
  var sol=solve(th),note=$('#note');
  if(!sol){note.textContent='This crank angle cannot assemble. Try another angle or lengths.';
    var A0={x:O2.x+(+r1.value)*1.55*Math.cos(th),y:O2.y-(+r1.value)*1.55*Math.sin(th)};
    lx.strokeStyle=acc;lx.lineWidth=7;lx.lineCap='round';lx.beginPath();lx.moveTo(O2.x,O2.y);lx.lineTo(A0.x,A0.y);lx.stroke();pivot(O2);pivot(O4);return}
  note.textContent='';
  lx.lineCap='round';
  // tailgate panel on coupler
  var A=sol.A,B=sol.B,vx=B.x-A.x,vy=B.y-A.y,L=Math.hypot(vx,vy),nx=-vy/L,ny=vx/L,t=26;
  lx.fillStyle='rgba(79,209,255,.12)';lx.strokeStyle=cy;lx.lineWidth=2;lx.beginPath();
  lx.moveTo(A.x,A.y);lx.lineTo(B.x,B.y);lx.lineTo(B.x+nx*t,B.y+ny*t);lx.lineTo(A.x+nx*t,A.y+ny*t);lx.closePath();lx.fill();lx.stroke();
  lx.lineWidth=7;lx.strokeStyle=cy;lx.beginPath();lx.moveTo(A.x,A.y);lx.lineTo(B.x,B.y);lx.stroke();
  lx.strokeStyle=ink;lx.beginPath();lx.moveTo(O4.x,O4.y);lx.lineTo(B.x,B.y);lx.stroke();
  lx.strokeStyle=acc;lx.beginPath();lx.moveTo(O2.x,O2.y);lx.lineTo(A.x,A.y);lx.stroke();
  [A,B].forEach(pivot);pivot(O2);pivot(O4);
  lx.fillStyle=acc;lx.beginPath();lx.arc(A.x,A.y,13,0,7);lx.globalAlpha=.25;lx.fill();lx.globalAlpha=1;
  // trace of coupler midpoint
  lx.strokeStyle=acc;lx.globalAlpha=.35;lx.lineWidth=1.5;lx.beginPath();var first=true;
  for(var q=0;q<360;q+=3){var s2=solve(q*Math.PI/180);if(!s2){first=true;continue}var mxp=(s2.A.x+s2.B.x)/2+(-(s2.B.y-s2.A.y)/Math.hypot(s2.B.x-s2.A.x,s2.B.y-s2.A.y))*13,myp=(s2.A.y+s2.B.y)/2+((s2.B.x-s2.A.x)/Math.hypot(s2.B.x-s2.A.x,s2.B.y-s2.A.y))*13;
    first?lx.moveTo(mxp,myp):lx.lineTo(mxp,myp);first=false}
  lx.stroke();lx.globalAlpha=1;
  lx.fillStyle=mute;lx.font='12px JetBrains Mono, monospace';lx.fillText('O2',O2.x-26,O2.y+22);lx.fillText('O4',O4.x+10,O4.y+22);lx.fillText('ground = '+ground+' mm (fixed)',O2.x,O2.y+46);
  var rock=Math.atan2(-(B.y-O4.y),B.x-O4.x)*180/Math.PI;
  $('#read').innerHTML='Crank '+Math.round(((th*180/Math.PI)%360+360)%360)+'°<br>Rocker '+Math.round(rock)+'°';
}
function pivot(p){lx.fillStyle=css('--bg');lx.strokeStyle=css('--ink');lx.lineWidth=2;lx.beginPath();lx.arc(p.x,p.y,7,0,7);lx.fill();lx.stroke()}
function pt(e){var r=lc.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return{x:(t.clientX-r.left)*LW/r.width,y:(t.clientY-r.top)*LH/r.height}}
function setAngle(e){var p=pt(e);th=Math.atan2(-(p.y-O2.y),p.x-O2.x)}
lc.addEventListener('pointerdown',function(e){dragging=true;lc.setPointerCapture(e.pointerId);setAngle(e);lc.style.cursor='grabbing'});
lc.addEventListener('pointermove',function(e){if(dragging)setAngle(e)});
lc.addEventListener('pointerup',function(){dragging=false;lc.style.cursor='grab'});
playBtn.textContent=playing?'Pause':'Play';
playBtn.onclick=function(){playing=!playing;playBtn.textContent=playing?'Pause':'Play'};

/* ---------- loop (only draws visible canvases) ---------- */
var vis={g:true,l:true};
new IntersectionObserver(function(es){vis.g=es[0].isIntersecting}).observe(gc);
new IntersectionObserver(function(es){vis.l=es[0].isIntersecting}).observe(lc);
var prev=performance.now();
function loop(t){
  var dt=Math.min(.05,(t-prev)/1000);prev=t;
  if(vis.g){var target=(reduce?0:.25)+(mx-.5)*1.2;vel+=(target-vel)*.05;spin+=vel*dt*2+(gScroll-lastS)*.004;lastS=gScroll;drawG()}
  if(vis.l){if(playing&&!dragging)th+=dt*.9;drawL()}
  requestAnimationFrame(loop);
}
watch();onScroll();requestAnimationFrame(loop);
})();
