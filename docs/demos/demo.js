'use strict';
const E=window.NUMERION_EVIDENCE, F=E.cases, W=E.work, $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString('en-US'), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tower=e=>'2<sup>2<sup>'+e+'</sup></sup>', metric=(v,l)=>'<div class="metric"><strong>'+v+'</strong><small>'+l+'</small></div>', buttons=(items,active,key)=>'<div class="control-grid">'+items.map(([v,t])=>'<button data-control="'+key+'" data-value="'+v+'" class="'+(v===active?'active':'')+'" aria-pressed="'+(v===active)+'">'+t+'</button>').join('')+'</div>';
const state={tab:'scale',scale:1000,obs:0,bench:'fold',challenge:'sparse',paused:matchMedia('(prefers-reduced-motion: reduce)').matches};
const scales=[80,512,1000,4096], obs=['Remainder mod 97','Bit length','Population (H−1)','Cancel H'];
const challenges={
 sparse:{name:'Sparse parameter space',title:'An index beyond ordinary space',question:'Can I inspect parameters at an index of 2^(2^1000) without creating the entire vector?',id:'Q967',headline:'[7, 2, 3]',description:'The exact projection reads two exceptions and a default value from a vector of extent H + 5, where H = 2^(2^1000).',detail:'Selects the far exception, its preceding default, then index zero. Native sparse projection, not a dense vector.',stat:['2','explicit exception positions'],scene:'sparse'},
 tensor:{name:'Tensor × radix',title:'Make structure smaller',question:'Can I merge redundant low-rank components and radix classes while preserving a hereditary-sized tensor?',id:'Q959',headline:'2 → 1',description:'Exact CP rank reduction and joint class coalescence; 10 → 4 physical coefficients. A class extent is H = 2^(2^1000).',detail:'Q958 independently confirms the hereditary extent survives coalescence; [2,1,1,1,5,4,10,4] is the complete recorded statistics vector.',stat:['10 → 4','physical coefficients'],scene:'tensor'},
 probability:{name:'Extreme probability',title:'Exact odds, not floating noise',question:'What are the exact odds of 1,001 consecutive fair coin flips all being heads?',id:'Q105',headline:'1 / 2<sup>1001</sup>',description:'A probability far below 10⁻³⁰⁰, returned as a complete exact rational rather than rounding to zero.',detail:'This finite probability illustrates structured powers; the same engine also verified hereditary powers and population observations in demo 01. The branching visual is a schematic, not an enumeration.',stat:['302','denominator decimal digits'],scene:'probability'},
 ca:{name:'Cellular automata',title:'Count impossible-to-enumerate histories',question:'How many valid Rule 30 ancestors fit a hereditary-width, wildcard interior with fixed boundary contexts after two generations?',headline:'2<sup>L−4</sup>',description:'Native exact retained predecessor count with width L = 2^(2^65536), two generations and fixed four-bit contexts.',detail:'This is a constrained finite-cone counting result, not arbitrary Rule 30 forecasting, nor a solution of a conjecture.',stat:['988','governed credits'],scene:'ca',source:E.sources.ca},
 algebra:{name:'Hereditary cancellation',title:'Remove vast shared intermediates',question:'What is (2H + 3) − (2H − 5) for H = 2^(2^4096)?',id:'Q243',headline:'8',description:'Both enormous shared terms cancel exactly. The engine returns 8 without displaying the integers.',detail:'The native and portable fixture agree on the exact result and status. No expanded timing baseline is possible.',stat:['13,741','evaluation credits'],scene:'algebra'}
};
function receipt({title,description,source,expr,actual,question,extra}){
 $('receipt').innerHTML='<div><div class="eyebrow">Recorded native evidence</div><h2>'+title+'</h2><p>'+description+'</p><p style="margin-top:8px">Engine checkpoint <code>'+E.commit.slice(0,12)+'</code> · <a href="evidence.html">Methods and source paths ↗</a></p></div><div>'+(expr?'<div class="section-label">Exact qualified request</div><pre class="code">'+esc(expr)+'</pre>':'<div class="section-label">Reproduction source</div><pre class="code">'+esc(source)+'</pre>')+(actual?'<details><summary>Full recorded answer</summary><pre class="code">'+esc(actual)+'</pre></details>':'')+(extra?'<p style="margin-top:8px">'+extra+'</p>':'')+'<div class="row" style="margin-top:10px"><button class="primary" id="copy">Copy request for your AI</button><span id="copied" class="subtle" role="status"></span></div></div>';
 const req='Using the native Numerion engine at https://github.com/lightrock/numerion, read AGENTS.md and use the appropriate governed math operations. '+question+(expr?' Execute this exact calculator expression: '+expr+'.':' Reproduce the evidence fixture '+source+'.')+' Return a compact answer with scope, verification and resource details. Do not expand hereditary-scale intermediates.';
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(req);$('copied').textContent='Copied.'}catch{const t=document.createElement('textarea');t.value=req;t.setAttribute('readonly','');$('receipt').appendChild(t);t.select();$('copied').textContent='Select and copy the request below.'}};
}
function visual(label,title,note,scene){$('viz-label').textContent=label;$('viz-title').textContent=title;$('viz-note').textContent=note;setScene(scene);}
function scale(){
 const i=scales.indexOf(state.scale), e=state.scale,c=F['Q'+(228+4*i+state.obs)], H=tower(e);
 const values=['61','2<sup>'+e+'</sup> + 1','2<sup>'+e+'</sup>','8'];
 const explanation=['Exact modular observation of H without writing out H.','Exact bit count of H. The decimal count itself is available below.','H−1 is a run of ones. Numerion returns its exact population count.','The shared hereditary term cancels, so the exact result is small.'];
 $('panel').innerHTML='<div class="eyebrow">The hereditary scale</div><h2>Size is not the same as work.</h2><p>Explore four recorded powers of powers. Each H has only one set bit, at an address that grows exponentially.</p><div class="section-label">Choose H = 2 raised to 2 raised to …</div>'+buttons(scales.map(n=>[n,String(n)]),e,'scale')+'<div class="section-label">Ask the engine</div>'+buttons(obs.map((v,i)=>[i,v]),state.obs,'obs')+'<div class="result"><div class="section-label">Native exact answer</div><div class="big">'+values[state.obs]+'</div><p>'+explanation[state.obs]+'</p></div><div class="metrics">'+metric(fmt(c.eval_credits),'evaluation work credits')+metric('2<sup>'+e+'</sup> + 1','logical bits in H')+'</div><div class="notice"><strong>Even beyond this:</strong> Numerion evaluated a product of 2<sup>2<sup>65536</sup></sup> + 2 alternating signed units as −1, visiting just two orbit positions (16,789 work credits). Not arbitrary-power acceleration.</div>';
 visual('Hierarchical number structure','H = 2^(2^'+e+')','Schematic nested address; not a materialized number.',{kind:'scale',level:i,obs:state.obs});
 receipt({title:c.id+' · '+obs[state.obs],description:'Recorded exact answer, matched native and portable backends. The full numerical representation is not needed for the selected observation. Work credits are internal governed units, not seconds or AI tokens.',source:c.evidence,expr:c.expression,actual:c.actual,question:c.question});
}
function bars(a,b,al,bl){let max=Math.max(a,b);return '<div class="barrow"><span>'+al+'</span><strong>'+fmt(a)+'</strong><div class="bar"><i style="width:'+(100*a/max)+'%"></i></div></div><div class="barrow green"><span>'+bl+'</span><strong>'+fmt(b)+'</strong><div class="bar"><i style="width:'+(100*b/max)+'%"></i></div></div>'}
function ai(){
 const fold=state.bench==='fold', [a,b]=fold?W.fold:W.extract;
 const description=fold?'The same 8,001-factor exact product: group equal factors instead of repeatedly multiplying each one.':'The same already-retained 3×3 rational inverse: return the complete structured result instead of querying nine individual entries.';
 const labels=fold?['Ordinary forced fold','Automatic frequency discovery']:['Entry-by-entry extraction','Whole-matrix renderer'];
 $('panel').innerHTML='<div class="eyebrow">AI collaboration</div><h2>More mathematics. Less repeated work.</h2><p>Structure, exactness and concise answers give an AI less arithmetic to reason through and less expanded text to exchange.</p>'+buttons([['fold','Repeated factors'],['extract','Compact answer']],state.bench,'bench')+'<div class="result"><div class="section-label">Measured engine-work reduction</div><div class="big">'+(a/b).toFixed(1)+'×</div><p>'+description+'</p></div>'+bars(a,b,...labels)+'<div class="metrics">'+metric(fold?'8,001 → 7':'18 → 1',fold?'factors → distinct keys':'extraction calls')+metric(fold?'2<sup>96</sup>':'9',''+(fold?'factors in separate orbit test':'individual entry retirements avoided'))+'</div><div class="notice"><strong>Token economy:</strong> The exact recorded bit-length answer for H = 2<sup>2<sup>4096</sup></sup> is 1234 ASCII bytes. Its mathematically equivalent display formula <code>2^4096+1</code> is 8 bytes (154.25× smaller text). This is a display comparison, not a measured token or latency benchmark.</div><p class="subtle">At the recorded checkpoint: <strong>1,118 exact</strong> and <strong>81 checked enclosures</strong> out of 1,264 native test questions, plus 60 expected refusals and 5 unmapped scopes.</p>';
 visual('Measured computation paths',fold?'8,001 factors → retained frequencies':'Nine entry projections → one structured answer','Node count is schematic; bars show measured governed work.',{kind:'ai',fold});
 receipt({title:fold?'Automatic repeated-factor product':'Structured result extraction',description:description+' The baseline and optimized route return the same mathematical result. '+(fold?'Independent ordinary-fold and modular checks.':'The baseline includes nine retirement calls; initial matrix inversion is excluded in both paths.'),source:fold?E.sources.fold:E.sources.extract,expr:fold?'prod(i,0,8001,mod(mod(i,257),7)+4294967311)':null,question:description+' Compare the full workflow and separately measure any model tokens on your own AI.',extra:'Hereditary counterpart: the verified 2^(2^65536)+2 signed-unit product returns −1 with two orbit visits; no dense comparator is feasible.'});
}
function lab(){
 const c=challenges[state.challenge],r=c.id?F[c.id]:null;
 $('panel').innerHTML='<div class="eyebrow">Your AI research laboratory</div><h2>Ask extraordinary questions.</h2><div class="challenge-grid">'+Object.entries(challenges).map(([k,v])=>'<button class="challenge '+(k===state.challenge?'active':'')+'" aria-pressed="'+(k===state.challenge)+'" data-control="challenge" data-value="'+k+'">'+v.name+'</button>').join('')+'</div><p><strong>'+esc(c.question)+'</strong></p><div class="result"><div class="section-label">Native recorded result</div><div class="big">'+c.headline+'</div><p>'+c.description+'</p></div><div class="metrics">'+metric(c.stat[0],c.stat[1])+metric(r?fmt(r.eval_credits):'2',''+(r?'evaluation credits':'generations in fixture'))+'</div><div class="notice">'+c.detail+'</div><p class="subtle">Copy the exact request below to try the native engine with your own AI environment.</p>';
 visual('Research challenge',c.title,'Geometric schematic of the selected recorded result.',{kind:'lab',challenge:c.scene});
 receipt({title:(r?r.id+' · ':'')+c.name,description:c.detail,source:r?r.evidence:c.source,expr:r?.expression,actual:r?.actual,question:c.question});
}
function update(){document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===state.tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});({scale,ai,lab}[state.tab])();}
function hash(){let t=location.hash.slice(1);state.tab=['scale','ai','lab'].includes(t)?t:'scale';update();}
window.addEventListener('hashchange',hash);
$('panel').addEventListener('click',ev=>{let b=ev.target.closest('[data-control]');if(!b)return;let k=b.dataset.control;state[k]=['obs','scale'].includes(k)?Number(b.dataset.value):b.dataset.value;update();let next=$('panel').querySelector('[data-control="'+k+'"][data-value="'+b.dataset.value+'"]');next?.focus({preventScroll:true});});
// WebGL renders bounded schematic geometry. All math and benchmark values above
// are recorded native results, never derived from the animated geometry.
const canvas=$('universe'), gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
let points=[],lines=[],scene={kind:'scale',level:2,obs:0},angle=.24,tilt=.23,last=0,dirty=true,drag=null,anim=0,lost=false;
const cyan=[.34,.88,1],mint=[.48,1,.74],gold=[1,.62,.28],blue=[.27,.44,.76],violet=[.61,.45,1],muted=[.22,.38,.59];
const tau=2*Math.PI;
function point(p,c,s=7,a=1){points.push(...p,...c,a,s)}
function line(a,b,c,opacity=.42){lines.push(...a,...c,opacity,1,...b,...c,opacity,1)}
function mix(a,b,t){return a.map((v,i)=>v*(1-t)+b[i]*t)}
function ring(r,y,c,n=100,opacity=.3,phase=0){for(let i=0;i<n;i++){let a=tau*i/n+phase,b=tau*(i+1)/n+phase;line([r*Math.cos(a),y,r*Math.sin(a)],[r*Math.cos(b),y,r*Math.sin(b)],c,opacity)}}
function cube(x,y,z,s,c,opacity=.5){let v=[];for(let i=0;i<8;i++)v.push([x+(i&1?1:-1)*s,y+(i&2?1:-1)*s,z+(i&4?1:-1)*s]);for(let i=0;i<8;i++)for(let j=0;j<3;j++)if(!(i&(1<<j)))line(v[i],v[i|(1<<j)],c,opacity);return v;}
function netNode(p,c,s){point(p,c,s,.9);point(p,c,s*.34,1)}
function stars(){let seed=24681357;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);for(let i=0;i<460;i++)point([(rand()-.5)*10,(rand()-.5)*7,(rand()-.5)*9],i%9===0?cyan:blue,.7+rand()*1.9,.16+rand()*.35)}
function scaffold(){for(let j=-4;j<=4;j++){line([j*.42,-1.48,-1.9],[j*.42,-1.48,1.9],muted,.22);line([-1.9,-1.48,j*.42],[1.9,-1.48,j*.42],muted,.22)}ring(2,-1.48,blue,100,.4);}
function build(){
 points=[];lines=[];stars();
 if(scene.kind==='scale'){
  let N=scene.level+3;
  for(let k=0;k<N;k++){let r=.38+k*.27,y=(k-(N-1)/2)*.44,c=mix(cyan,violet,k/(N-1));ring(r,y,c,96,.7);ring(r+.025,y+.015,c,96,.17);for(let j=0;j<24;j++){let a=tau*j/24+k*.3,p=[r*Math.cos(a),y,r*Math.sin(a)];point(p,c,j%6===0?6:2.7,j%6===0?.9:.6);if(k<N-1&&j%3===0){let r2=r+.27,b=a+.3;line(p,[r2*Math.cos(b),y+.44,r2*Math.sin(b)],c,.26)}}}
  for(let i=0;i<3;i++)cube(0,0,0,.24+i*.12,i===0?mint:cyan,.38);
  const top=(N-1)*.22;netNode([0,top+.49,0],gold,17);line([0,top+.49,0],[0,-top-.32,0],mint,.63);
  if(scene.obs===3){line([-.85,0,0],[.85,0,0],gold,.8);netNode([0,0,0],mint,19)}else if(scene.obs===2){for(let i=0;i<50;i++)point([Math.cos(i*tau/50)*1.63,-top-.15,Math.sin(i*tau/50)*1.63],mint,3,.8)}else if(scene.obs===0){netNode([1.45,top+.1,0],mint,13);line([0,top+.49,0],[1.45,top+.1,0],mint,.75)}
 }else if(scene.kind==='ai'){
  scaffold();
  let L=[-1.62,0,0], R=[1.62,0,0], n=scene.fold?21:9;netNode(L,gold,14);netNode(R,mint,17);
  for(let i=0;i<n;i++){let a=i*tau/n,r=scene.fold?.93:.88,p=[-.86,Math.cos(a)*r,Math.sin(a)*r];netNode(p,gold,5.8);line(L,p,gold,.32);if(i>0){let a0=(i-1)*tau/n;line(p,[-.86,Math.cos(a0)*r,Math.sin(a0)*r],gold,.45)}}
  const rightN=scene.fold?7:1;
  for(let i=0;i<rightN;i++){let a=i*tau/rightN,p=[.78,Math.cos(a)*.64,Math.sin(a)*.64];netNode(p,mint,8.6);line(p,R,mint,.7);line(p,[0,0,0],cyan,.45)}
  netNode([0,0,0],cyan,19);cube(0,0,0,.25,cyan,.77);line(L,[0,0,0],gold,.5);line([0,0,0],R,mint,.8);
 }else{
  scaffold();const k=scene.challenge;
  if(k==='sparse'){for(let i=0;i<90;i++){let x=-1.8+i*3.6/89;line([x,-.12,-.13],[x,-.12,.13],muted,.33);point([x,-.12,0],cyan,2,.35)}line([-1.8,-.12,0],[1.8,-.12,0],cyan,.8);
    for(const [x,height,c] of [[-1.72,.65,cyan],[1.5,1.25,mint]]){line([x,-.12,0],[x,height,0],c,.8);netNode([x,height,0],c,20);cube(x,height,0,.15,c,.7)}ring(.62,-.12,violet,80,.35);netNode([1.32,-.12,0],gold,7);}
  else if(k==='tensor'){for(let j=0;j<2;j++){let base=-1.15+j*2.3, count=j?1:2;for(let t=0;t<count;t++){let y=(t-(count-1)/2)*1.08;cube(base,y,0,.46,j?mint:gold,.8);for(let p=0;p<8;p++){let pos=[base+(p&1?.46:-.46),y+(p&2?.46:-.46),p&4?.46:-.46];netNode(pos,j?mint:gold,5.5)}}}for(let i=0;i<5;i++){let y=(i-2)*.34;line([-.65,y,0],[.65,y*.55,0],cyan,.45)}netNode([0,0,0],mint,15);}
  else if(k==='probability'){let prev=[[0,1.28,0]];netNode(prev[0],gold,15);for(let level=1;level<=6;level++){let next=[];let r=.24*level,y=1.3-level*.39;prev.forEach((p,i)=>{for(let b=0;b<2;b++){let ix=2*i+b,a=tau*ix/(prev.length*2)+level*.08,q=[r*Math.cos(a),y,r*Math.sin(a)];next.push(q);line(p,q,ix===0?mint:blue,ix===0?.84:.15);point(q,ix===0?mint:cyan,ix===0?9:3,ix===0?1:.5)}});prev=next;ring(r,y,blue,90,.15)}}
  else if(k==='ca'){// Schematic two-generation finite cone, not actual ancestor enumeration.
   for(let j=0;j<3;j++){let n=11-2*j,y=.9-j*.78;for(let i=0;i<n;i++){let x=(i-(n-1)/2)*.32,c=(i<2||i>=n-2)?gold:(j===2?mint:cyan);cube(x,y,0,.126,c,.64);netNode([x,y,0],c,4.5);if(j>0){for(let dx=-1;dx<=1;dx++)line([x+dx*.32,y+.78,0],[x,y,0],blue,.22)}}}ring(1.55,-1.3,mint,96,.28);}
  else{for(let j=0;j<2;j++){let x=j?1:-1;for(let i=0;i<4;i++)cube(x,0,0,.18+i*.16,j?gold:cyan,.45);line([x,0,0],[0,0,0],j?gold:cyan,.75);netNode([x,0,0],j?gold:cyan,10)}netNode([0,0,0],mint,23);ring(.42,0,mint,100,.66)}
 }
 dirty=true;
 if(gl&&!lost){upload();}
}
let program,bufP,bufL,loc={};
const vs='attribute vec3 aPos;attribute vec4 aColor;attribute float aSize;uniform float uAngle,uTilt,uAspect,uDpr;varying mediump vec4 vColor;void main(){float c=cos(uAngle),s=sin(uAngle);vec3 p=vec3(c*aPos.x+s*aPos.z,aPos.y,-s*aPos.x+c*aPos.z);float ct=cos(uTilt),st=sin(uTilt);p=vec3(p.x,ct*p.y-st*p.z,st*p.y+ct*p.z);float z=7.0-p.z;float f=2.8;gl_Position=vec4(p.x*f/uAspect,p.y*f,0.0,z);gl_PointSize=clamp(aSize*uDpr*7.0/z,1.0,48.0);vColor=aColor;}';
const fs='precision mediump float;varying mediump vec4 vColor;uniform float uPoints;void main(){float a=vColor.a;if(uPoints>0.5){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;a*=exp(-d*d*9.0)*(1.0-smoothstep(.35,.5,d));}gl_FragColor=vec4(vColor.rgb,a);}';
function shader(type,src){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
function init(){program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);bufP=gl.createBuffer();bufL=gl.createBuffer();for(let k of ['aPos','aColor','aSize'])loc[k]=gl.getAttribLocation(program,k);for(let k of ['uAngle','uTilt','uAspect','uDpr','uPoints'])loc[k]=gl.getUniformLocation(program,k);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.clearColor(0,0,0,0);gl.disable(gl.DEPTH_TEST);}
function upload(){if(!bufP)return;for(const [buffer,data] of [[bufP,points],[bufL,lines]]){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)}}
function draw(buffer,mode,count,p){gl.bindBuffer(gl.ARRAY_BUFFER,buffer);for(const [key,size,offset] of [['aPos',3,0],['aColor',4,12],['aSize',1,28]]){gl.enableVertexAttribArray(loc[key]);gl.vertexAttribPointer(loc[key],size,gl.FLOAT,false,32,offset)}gl.uniform1f(loc.uPoints,p);gl.drawArrays(mode,0,count);}
function frame(t){anim=0;if(!gl||lost)return;let dpr=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;dirty=true;}if(!state.paused&&!drag&&last)angle+=Math.min(t-last,40)*.00013;last=t;if(dirty||!state.paused){gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(loc.uAngle,angle);gl.uniform1f(loc.uTilt,tilt);gl.uniform1f(loc.uAspect,Math.max(.85,w/h));gl.uniform1f(loc.uDpr,dpr);draw(bufL,gl.LINES,lines.length/8,0);draw(bufP,gl.POINTS,points.length/8,1);dirty=false;}if(!state.paused||drag)schedule()}
function schedule(){if(!anim&&gl&&!lost)anim=requestAnimationFrame(frame)}
function setScene(s){scene=s;angle=.24;tilt=.23;build();schedule();}
$('pause').onclick=()=>{state.paused=!state.paused;$('pause').textContent=state.paused?'Play':'Pause';$('pause').setAttribute('aria-pressed',String(state.paused));dirty=true;schedule();};
$('pause').textContent=state.paused?'Play':'Pause';$('pause').setAttribute('aria-pressed',String(state.paused));
canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);schedule()});
canvas.addEventListener('pointermove',e=>{if(!drag)return;angle+=(e.clientX-drag.x)*.008;tilt=Math.max(-1.15,Math.min(1.15,tilt+(e.clientY-drag.y)*.006));drag={x:e.clientX,y:e.clientY};dirty=true;schedule()});
for(let evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,()=>{drag=null;dirty=true;schedule()});
canvas.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();angle+=(e.key==='ArrowLeft'?-.1:e.key==='ArrowRight'?.1:0);tilt=Math.max(-1.15,Math.min(1.15,tilt+(e.key==='ArrowUp'?-.1:e.key==='ArrowDown'?.1:0)));dirty=true;schedule()});
window.addEventListener('resize',()=>{dirty=true;schedule()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;$('fallback').hidden=false});
canvas.addEventListener('webglcontextrestored',()=>{lost=false;try{init();build();$('fallback').hidden=true;schedule()}catch(e){lost=true;}});
if(gl){try{init()}catch(e){lost=true;$('fallback').hidden=false;console.warn('WebGL initialization failed',e)}}else $('fallback').hidden=false;
hash();
