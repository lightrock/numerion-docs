/* Numerion mathematical plates. All geometry is WebGL; readable labels are
   ordinary DOM text. Charts use recorded quantities or independently computed
   finite identities, never simulated native performance. */
(function(global){
'use strict';
const W=760,H=460,P={ink:'#2b2822',slate:'#315363',green:'#2f654e',red:'#923e2d',plum:'#725271',ochre:'#89602c',grid:'#d9cdb7',paper:'#fdf9ee',fill:'#e8dfcb',greenFill:'#e3ecdf',redFill:'#f1e2d6',slateFill:'#e3e9e8',white:'#fffdf4'};
const fmt=n=>typeof n==='number'?n.toLocaleString('en-US',{maximumFractionDigits:3}):String(n);
const tick=n=>Math.abs(n)>=1e9?Number((n/1e9).toPrecision(3))+'B':Math.abs(n)>=1e6?Number((n/1e6).toPrecision(3))+'M':Math.abs(n)>=1e3?Number((n/1e3).toPrecision(3))+'k':Number(n.toPrecision(4)).toString();
const E=global.NUMERION_EVIDENCE,I=global.NUMERION_INFRA_EVIDENCE;
const rgb=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const lerp=(a,b,t)=>a+(b-a)*t, TAU=2*Math.PI;
function plate(type,description){
 const verts=[],labels=[],bounds=[];
 function tri(a,b,c,color,alpha=1){const q=rgb(P[color]||color);for(let p of [a,b,c])verts.push(p[0],p[1],...q,alpha)}
 function rect(x,y,w,h,color,alpha=1){if(w<=0||h<=0)return;tri([x,y],[x+w,y],[x+w,y+h],color,alpha);tri([x,y],[x+w,y+h],[x,y+h],color,alpha)}
 function line(x1,y1,x2,y2,color='slate',width=2,alpha=1){let dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(!d)return;let u=-dy/d*width/2,v=dx/d*width/2;tri([x1+u,y1+v],[x2+u,y2+v],[x2-u,y2-v],color,alpha);tri([x1+u,y1+v],[x2-u,y2-v],[x1-u,y1-v],color,alpha)}
 function path(ps,color='slate',width=2,alpha=1){for(let i=1;i<ps.length;i++)line(...ps[i-1],...ps[i],color,width,alpha)}
 function dashed(x1,y1,x2,y2,color='slate',width=1.6){let d=Math.hypot(x2-x1,y2-y1),n=Math.ceil(d/9);for(let j=0;j<n;j+=2){let a=j/n,b=Math.min(1,(j+1)/n);line(lerp(x1,x2,a),lerp(y1,y2,a),lerp(x1,x2,b),lerp(y1,y2,b),color,width)}}
 function disk(x,y,r,color,alpha=1){for(let i=0;i<40;i++){let a=i*TAU/40,b=(i+1)*TAU/40;tri([x,y],[x+r*Math.cos(a),y+r*Math.sin(a)],[x+r*Math.cos(b),y+r*Math.sin(b)],color,alpha)}}
 function ring(x,y,r,color='slate',width=2){path(Array.from({length:121},(_,i)=>[x+r*Math.cos(TAU*i/120),y+r*Math.sin(TAU*i/120)]),color,width)}
 function outline(x,y,w,h,c='grid',t=1.5){path([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],c,t)}
 function arrow(x,y,X,Y,c='slate',width=2){line(x,y,X,Y,c,width);let a=Math.atan2(Y-y,X-x),r=10;tri([X,Y],[X-r*Math.cos(a-.48),Y-r*Math.sin(a-.48)],[X-r*Math.cos(a+.48),Y-r*Math.sin(a+.48)],c)}
 function label(x,y,text,opts={}){labels.push({x,y,text:String(text),size:opts.size||17,color:opts.color||'ink',align:opts.align||'center',weight:opts.weight||500,width:opts.width||0,tone:opts.tone||'',valign:opts.valign||'center'});}
 function box(x,y,w,h,title,sub='',c='slate'){const f=c==='green'?'greenFill':c==='red'?'redFill':c==='ochre'?'fill':'slateFill';rect(x,y,w,h,f);outline(x,y,w,h,c,1.7);rect(x,y,4,h,c);label(x+w/2,y+h*(sub?.34:.50),title,{size:title.length>22?16:19,weight:700,color:c,width:w-16});if(sub)label(x+w/2,y+h*.72,sub,{size:14,width:w-14});}
 function tag(x,y,text,c='slate',size=17){label(x,y,text,{color:c,weight:650,size})}
 function note(text,y=422){label(380,y,text,{color:'ink',size:15,width:680})}
 function flow(nodes,opts={}){
  const gap=opts.gap||23,n=nodes.length,w=(680-gap*(n-1))/n,y=opts.y||157,h=opts.h||112,x=40;
  nodes.forEach((a,i)=>{if(i)arrow(x+i*(w+gap)-gap+3,y+h/2,x+i*(w+gap)-3,y+h/2,'slate',2);box(x+i*(w+gap),y,w,h,a[0],a[1]||'',a[2]|| (i===n-1?'green':'slate'));});
 }
 function fork(top,a,b,bottom){box(262,29,236,72,top[0],top[1]||'','ochre');box(58,165,280,84,a[0],a[1]||'','slate');box(422,165,280,84,b[0],b[1]||'','slate');arrow(333,101,198,165);arrow(427,101,562,165);box(235,326,290,86,bottom[0],bottom[1]||'','green');arrow(198,249,315,326,'green');arrow(562,249,445,326,'green');}
 function bars(rows,unit){const max=Math.max(...rows.map(r=>r[1]),unit==='Maximum-likelihood probability'?1:0),left=260,right=620,barW=right-left,t=rows.length,spacing=Math.min(82,300/t),y0=94+(300-t*spacing)/2;tag(460,33,unit,'slate',16);line(left,65,left,400,'ink',1.5);
  for(let i=0;i<=4;i++){let x=left+barW*i/4;line(x,65,x,400,'grid',1);label(x,421,tick(max*i/4),{size:14,color:'slate'});}
  rows.forEach(([name,n,c='slate'],i)=>{let y=y0+i*spacing,dx=barW*n/max;label(left-14,y+13,name,{width:225,align:'right',size:16,weight:600});rect(left,y-3,dx,32,c,.91);if(dx<2)disk(left+dx,y+13,n===0?3:2.1,c);label(744,y+13,fmt(n),{align:'right',size:17,weight:700,color:c});});
 }
 function stepChart(items,unit){const max=Math.max(...items.map(x=>x[1])),min=0,xs=items.map((_,i)=>125+i*510/Math.max(1,items.length-1)),y=v=>350-260*(v-min)/(max-min||1);tag(380,25,unit,'slate',16);
  for(let i=0;i<=4;i++){let v=max*i/4,Y=y(v);line(75,Y,690,Y,'grid',1);label(63,Y,fmt(v),{align:'right',size:13});}line(75,350,690,350,'ink',1.5);
  for(let i=1;i<items.length;i++)arrow(xs[i-1],y(items[i-1][1]),xs[i],y(items[i][1]),i===items.length-1?'green':'slate',3);
  items.forEach(([name,n,c],i)=>{disk(xs[i],y(n),7,c||'slate');label(xs[i],y(n)-20,fmt(n),{size:19,weight:700,color:c||'slate'});label(xs[i],379,name,{width:160,size:15});});}
 function axes({xmin=0,xmax=1,ymin=0,ymax=1,xlabel='x',ylabel='y',xticks=4,yticks=4,frame=[95,55,645,350]}={}){
  let [x0,y0,x1,y1]=frame, X=x=>x0+(x-xmin)/(xmax-xmin)*(x1-x0),Y=y=>y1-(y-ymin)/(ymax-ymin)*(y1-y0);
  const fx=n=>Math.abs(n)<1e-12?'0':Number(n.toPrecision(4)).toString();
  for(let i=0;i<=xticks;i++){let x=lerp(xmin,xmax,i/xticks),p=X(x);line(p,y0,p,y1,'grid',1);label(p,y1+20,fx(x),{size:14,color:'slate'});}
  for(let i=0;i<=yticks;i++){let y=lerp(ymin,ymax,i/yticks),p=Y(y);line(x0,p,x1,p,'grid',1);label(x0-12,p,fx(y),{align:'right',size:14,color:'slate'});}
  line(x0,y1,x1,y1,'ink',1.8);line(x0,y0,x0,y1,'ink',1.8);label((x0+x1)/2,y1+47,xlabel,{size:15,weight:650});label(x0,y0-24,ylabel,{align:'left',size:15,weight:650});
  return {X,Y,plot(fn,c='green',n=180,width=3){let ps=[];for(let i=0;i<=n;i++){let x=lerp(xmin,xmax,i/n),y=fn(x);if(Number.isFinite(y)&&y>=ymin&&y<=ymax){ps.push([X(x),Y(y)])}else{path(ps,c,width);ps=[]}}path(ps,c,width)},dot(x,y,c='green',r=6){disk(X(x),Y(y),r,c)},stem(x,y,c='slate',w=3){line(X(x),Y(ymin),X(x),Y(y),c,w)},band(a,b,c='green'){rect(X(a),y0,X(b)-X(a),y1-y0,c,.12)}};
 }
 function circleMod(n,v){let cx=380,cy=220,r=158;ring(cx,cy,r,'slate',2);for(let i=0;i<n;i++){let a=-Math.PI/2+i*TAU/n,r0=r-(i%10===0?12:5);line(cx+r0*Math.cos(a),cy+r0*Math.sin(a),cx+r*Math.cos(a),cy+r*Math.sin(a),i===v?'green':'slate',i===v?4:1.2);if(i%10===0&&Math.min(Math.abs(i-v),n-Math.abs(i-v))>3){label(cx+(r+23)*Math.cos(a),cy+(r+23)*Math.sin(a),i,{size:13,color:'slate'});}}let a=-Math.PI/2+v*TAU/n;arrow(cx+84*Math.cos(a),cy+84*Math.sin(a),cx+(r-4)*Math.cos(a),cy+(r-4)*Math.sin(a),'green',3.2);disk(cx+r*Math.cos(a),cy+r*Math.sin(a),8,'green');label(cx+(r+28)*Math.cos(a),cy+(r+28)*Math.sin(a),v,{weight:750,color:'green',size:20});tag(cx,cy-21,'mod '+n,'slate',19);tag(cx,cy+21,'residue '+v,'green',24);}
 function unitCircle(selected=3){let x=380,y=221,r=142;line(x-r-48,y,x+r+48,y,'grid',1.7);line(x,y-r-48,x,y+r+48,'grid',1.7);ring(x,y,r,'slate',2.2);[['1',r,0],['i',0,-r],['−1',-r,0],['−i',0,r]].forEach(([l,dx,dy],i)=>{disk(x+dx,y+dy,8,i===selected?'green':'slate');label(x+dx*1.24,y+dy*1.24,l,{weight:700,size:22,color:i===selected?'green':'slate'});if(i===selected)arrow(x,y,x+dx,y+dy,'green',3)});}
 function bitstrip(bits,x,y,w,h=34,labelText=''){let sw=w/bits.length;bits.forEach((b,i)=>{let c=b?'green':'fill';rect(x+i*sw+1,y,sw-2,h,c);outline(x+i*sw+1,y,sw-2,h,b?'green':'grid',1);if(sw>18)label(x+(i+.5)*sw,y+h/2,b,{color:b?'#fffdf4':'ink',size:15,weight:650})});if(labelText)label(x+w/2,y+h+20,labelText,{size:14,width:w});}
 function bitGrid(values,cols,x,y,cell){values.forEach((b,i)=>{let X=x+(i%cols)*cell,Y=y+Math.floor(i/cols)*cell;rect(X+1,Y+1,cell-2,cell-2,b?'green':'fill');outline(X+1,Y+1,cell-2,cell-2,b?'green':'grid',1);if(cell>=24)label(X+cell/2,Y+cell/2,b,{color:b?'#fffdf4':'ink',size:15,weight:650})});}
 function tree(levels){let prev=[];for(let d=0;d<levels.length;d++){let cur=levels[d].map((a,i)=>({x:80+(i+.5)*600/levels[d].length,y:55+d*320/Math.max(1,levels.length-1),a}));if(d){cur.forEach((p,i)=>{let q=prev[Math.floor(i*prev.length/cur.length)];arrow(q.x,q.y+21,p.x,p.y-21,'slate',1.7)})}cur.forEach(p=>{disk(p.x,p.y,19,d===levels.length-1?'green':'slate');label(p.x,p.y,p.a,{size:13,weight:700,color:'#fffdf4',width:38})});prev=cur;}}
 return {type,description,verts,labels,tri,rect,line,path,dashed,disk,ring,outline,arrow,label,box,tag,note,flow,fork,bars,stepChart,axes,circleMod,unitCircle,bitstrip,bitGrid,tree};
}
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
const bits=(n,k)=>Array.from({length:k},(_,i)=>Number((BigInt(n)>>BigInt(i))&1n));
function formula(title,nodes,caption){let q=plate('Exact transformation diagram',title);q.flow(nodes);if(caption)q.note(caption,344);return q;}
function measured(title,rows,unit){let q=plate('Measured comparison · zero baseline',title);q.bars(rows,unit);return q}
function proof(title,a,b,c,d){let q=plate('Directed proof-dependency diagram',title);q.fork(a,b,c,d);return q;}
function process(title,nodes,caption){let q=plate('Directed process diagram',title);q.flow(nodes,{y:155,h:124});if(caption)q.note(caption,345);return q;}
function steps(title,items,unit){let q=plate('Step comparison · zero baseline',title);q.stepChart(items,unit);return q}
function rare(n){let q=plate('Logarithmic probability comparison','Exact probability of repeated fair independent outcomes, shown on a decimal exponent scale.');let x0=100,x1=680,y=213;const exp=n*Math.log10(2),end=Math.ceil(exp/50)*50,x=v=>x0+(v/end)*(x1-x0);for(let e=0;e<=end;e+=50){let X=x(e);q.line(X,150,X,264,'grid',1.3);q.label(X,278,e===0?'1':'10^−'+e,{size:13});}q.line(x0,y,x1,y,'slate',2);q.disk(x(exp),y,9,'green');q.dashed(x(exp),112,x(exp),y,'green',2);q.label(x(exp)-7,85,'2^−'+n,{weight:700,size:22,color:'green',align:'right'});q.label(x(exp)-7,112,'≈ 10^−'+exp.toFixed(2),{align:'right',size:15});q.tag(380,322,'Probability decreases →','slate',16);q.note('Exact multiplication of '+fmt(n)+' factors of ½; no floating-point sampling.',396);return q;}
function pmf(){let q=plate('Discrete probability mass function','Hypergeometric probability for 0 through 5 marked objects.');let v=Array.from({length:6},(_,i)=>choose(13,i)*choose(39,5-i)/choose(52,5)),a=q.axes({xmin:0,xmax:5,ymax:.5,xticks:5,yticks:5,xlabel:'Number of marked objects k',ylabel:'P(X = k)'});v.forEach((n,i)=>{a.stem(i,n,i===2?'green':'slate',18);q.label(a.X(i),a.Y(n)-18,n.toFixed(3),{size:14,color:i===2?'green':'slate',weight:i===2?700:500});});q.note('Highlighted k = 2: exact probability 9139 / 33320',426);return q}
function bayes(){let q=plate('Density plot · prior and posterior','Exact Beta(2,3) prior and Beta(10,5) posterior densities.');let a=q.axes({ymax:4,yticks:4,xlabel:'Success probability θ',ylabel:'Probability density'});a.plot(x=>12*x*(1-x)**2,'ochre');a.plot(x=>10010*x**9*(1-x)**4,'green');q.line(398,29,425,29,'ochre',3);q.label(435,29,'Beta(2,3)',{align:'left',color:'ochre',size:15});q.line(554,29,581,29,'green',3);q.label(591,29,'Beta(10,5)',{align:'left',color:'green',size:15});q.note('Posterior from 8 successes and 2 failures; mean 2/3.',424);return q}
function residue(){let q=plate('Residue clock','A finite residue of the hereditary power, modulo 97.');q.circleMod(97,61);return q}
function unit(which,title){let q=plate('Complex plane · unit circle',title);q.unitCircle(which);return q;}
function compression(k){let d=I.codec[k],rows=k==='tensor'?[['Original',d.inputBytes,'ochre'],['Direct NLC1',d.direct,'slate'],['Tree NTR1',d.prior,'plum'],['Selected NMX1',d.winner,'green']]:k==='reloc'?[['Original .rela.plt',d.inputBytes,'ochre'],['Direct frame',d.direct,'slate'],['Selected frame',d.winner,'green']]:k==='binary'?[['Original ls',d.inputBytes,'ochre'],['zlib 9',d.zlib,'slate'],['XZ default',d.xz,'green'],['Numerion',d.winner,'plum']]:[['Original gzip',d.inputBytes,'slate'],['Raw frame',d.winner,'ochre']];return measured('Complete encoded sizes, including framing overhead.',rows,'Complete bytes');}
function parallelRecovery(){
 let q=plate('Recovered parallel work · recorded dependency waves','Native seven-node hereditary product recipe; four authorized TCP dispatch lanes, one refused endpoint, three retained successes, missing peer recovery and two cold local dependency waves. The final root is exactly verified; not a timing chart.');
 q.box(220,22,320,68,'4 authorized TCP lanes','4 retained cross-products','ochre');
 q.arrow(320,90,205,125,'slate');q.arrow(440,90,555,125,'slate');
 q.box(54,125,302,74,'3 successful siblings','independently checked & committed','green');
 q.box(404,125,302,74,'1 refused endpoint','missing work remains incomplete','red');
 q.arrow(205,199,205,235,'green');q.arrow(555,199,555,235,'slate');
 q.box(54,235,302,68,'Recover 3 results','reopen accepted archives','green');
 q.box(404,235,302,68,'Retry missing peer','original authorized work','green');
 q.arrow(205,303,303,339,'green');q.arrow(555,303,457,339,'green');
 q.box(171,339,418,74,'2 cold local dependency waves','Exact root = independently settled parent product','green');
 q.note('Separate processes/stores · loopback TCP · no fleet-scale timing claim.',443);return q;
}
function topology(s){let q=plate('Deployment topology · proposed architecture','Schematic placement, not observed network performance.');let center=s.placement==='hub'?'Coordinator':s.placement==='cluster'?'Task descriptor':'Authorized peer';q.box(262,30,236,75,center,'scope + grant','ochre');for(let i=0;i<3;i++){let x=65+i*250;q.box(x,188,130,84,s.placement==='lan'?'Peer '+(i+1):'Worker '+(i+1),'verify locally','slate');q.arrow(380,105,x+65,188);q.arrow(x+65,272,380,342,'green');}q.box(250,342,260,80,s.placement==='lan'?'Shared NAS':'Immutable artifacts','local evidence only','green');return q}
// Recorded digit observations and normalized hereditary precision diagrams.
// Coordinate transformations are mathematical illustrations, never timed runs.
function digitWindow(digits,kind){
 let q=plate('Exact decimal window · compressed position',kind==='offset'?'Native 24-digit window of 1/97 immediately after hereditary fractional position H. The preceding prefix is not enumerated.':'Last 18 decimal digits of the retained 10,000-place rounded coefficient. The omitted prefix is not drawn to scale.');
 const n=digits.length,w=Math.min(31,624/n),x=(W-n*w)/2,y=212;
 q.tag(380,41,kind==='offset'?'H = 2^(2^65536)':'10,000 correctly rounded decimal places','slate',22);
 q.label(380,84,kind==='offset'?'Preceding H fractional digits':'Preceding 9,982 fractional places',{size:16,weight:650});
 q.rect(92,111,576,42,'fill');q.outline(92,111,576,42,'ochre',1.6);q.dashed(111,132,182,132,'ochre',2.4);q.dashed(578,132,649,132,'ochre',2.4);
 q.label(380,132,kind==='offset'?'omitted prefix · never constructed':'omitted from this figure',{color:'ink',size:17,weight:650,width:480});
 q.arrow(380,156,380,195,'slate',2.5);
 [...digits].forEach((d,i)=>{let X=x+i*w;q.rect(X+1,y,w-2,50,'greenFill');q.outline(X+1,y,w-2,50,'green',1.2);q.label(X+w/2,y+25,d,{size:19,weight:750,color:'green'});});
 q.line(x,279,x+n*w,279,'slate',1.5);q.line(x,272,x,286,'slate',1.6);q.line(x+n*w,272,x+n*w,286,'slate',1.6);
 q.label(x,300,kind==='offset'?'H+1':'9,983',{align:'left',weight:650,size:16,color:'slate'});q.label(x+n*w,300,kind==='offset'?'H+24':'10,000',{align:'right',weight:650,size:16,color:'slate'});
 q.tag(380,346,kind==='offset'?'24 exact fractional digits':'18 exact coefficient suffix digits','green',22);
 q.note(kind==='offset'?'Positions are fractional-digit indices. The omitted H-digit span is symbolic.':'The full rounded coefficient is retained; only its exact suffix is shown.',417);return q;
}
function expPrecision(){
 let q=plate('Certified interval · normalized logarithmic coordinate','Exact retained bounds 2^(-8H) and 2^(-4H) on exp(-4H), displayed against target 10^(-H) using a=-log2(value)/H. Increasing a means smaller positive value.');
 const X=a=>75+a*610/9,Y=244,th=Math.log2(10);
 q.tag(380,31,'H = 2^(2^65536)','slate',22);
 q.label(380,65,'a = −log₂(value) / H  ·  larger a means smaller value',{size:16,weight:650,width:690});
 q.dashed(X(th),108,X(th),Y+38,'ochre',2);q.label(X(th),93,'10^(−H) target',{size:16,weight:700,color:'ochre'});
 q.rect(X(4),165,X(8)-X(4),56,'greenFill');q.outline(X(4),165,X(8)-X(4),56,'green',2);
 q.tag((X(4)+X(8))/2,193,'certified interval','green',18);
 q.line(X(4),155,X(4),Y+5,'green',2.1);q.line(X(8),155,X(8),Y+5,'green',2.1);
 q.tag(X(4),139,'2^(−4H)','green',20);q.tag(X(8),139,'2^(−8H)','green',20);
 q.line(X(0),Y,X(9),Y,'ink',1.9);for(let a of [0,2,4,6,8]){q.line(X(a),Y-5,X(a),Y+6,'ink',1.6);q.label(X(a),Y+20,a,{size:15,color:'slate'});}
 q.disk(X(4),Y,5,'green');q.disk(X(8),Y,5,'green');
 q.label(X(th)-7,296,'a = log₂(10)',{size:15,align:'right',color:'ochre',weight:650});
 q.arrow(X(4)+10,298,X(8),298,'green',2);q.tag((X(4)+X(8))/2,320,'all enclosed values < 10^(−H)','green',17);
 q.tag(380,365,'0 < enclosure width < 10^(−H)','green',25);
 q.note('Axis shows exact normalized exponent coordinates, not decimal digit expansion.',425);return q;
}
function analyticBound(kind){
 const isLog=kind==='log',q=plate('Exact endpoint bracket · symbolic positions',isLog?'The verified log1p interval is [x−x²,x], x=2^(-4H); its width is exactly x².':'The verified near-one power interval is [1+t,1+t+t²], t=H·2^(-8H); its width is exactly t².');
 q.tag(380,35,'H = 2^(2^65536)','slate',21);
 q.tag(380,78,isLog?'x = 2^(−4H)':'t = H · 2^(−8H)','ochre',22);
 q.label(380,113,isLog?'Enclose log(1+x)':'Enclose (1+2^(−8H))^H',{size:20,weight:650});
 let l=173,r=587,y=229;
 q.rect(l,y-22,r-l,44,'greenFill');q.outline(l,y-22,r-l,44,'green',2);q.line(l,y-40,l,y+40,'green',2.5);q.line(r,y-40,r,y+40,'green',2.5);
 q.tag(l,164,isLog?'x − x²':'1 + t','green',23);q.tag(r,164,isLog?'x':'1 + t + t²','green',23);
 q.label(380,y,'verified enclosure',{size:20,color:'green',weight:700});
 q.line(l,286,r,286,'slate',2);q.line(l,276,l,296,'slate',2);q.line(r,276,r,296,'slate',2);
 q.tag(380,315,isLog?'width = x² = 2^(−8H)':'width = t²','green',23);
 q.tag(380,364,'0 < width < 10^(−H)','green',24);
 q.note('Symbolic bracket; endpoint locations are not plotted on a numerical scale.',423);return q;
}
function rotation30(){
 const q=plate('Exact ring state + period-length comparison','Native Rule 30 eight-cell state at hereditary time H is 7. Full period 40 and rotation-quotient period 5; the two bars share a linear period scale.');
 q.tag(380,27,'Rule 30 · H = 2^(2^65536)','slate',20);
 q.tag(180,70,'Exact eight-cell ring','slate',17);
 const cx=180,cy=205,rad=94;q.ring(cx,cy,rad,'slate',2);
 bits(7,8).forEach((b,i)=>{let a=-Math.PI/2+i*TAU/8,x=cx+rad*Math.cos(a),y=cy+rad*Math.sin(a);q.disk(x,y,17,b?'green':'fill');q.ring(x,y,17,b?'green':'ochre',1.5);q.label(x,y,b,{color:b?'#fffdf4':'ink',size:17,weight:700});});
 q.tag(cx,cy-10,'state','slate',17);q.tag(cx,cy+20,'7','green',30);
 q.label(cx,cy+124,'Bit 0 at top, clockwise',{size:14,width:255});
 q.line(347,61,347,344,'grid',1.5);
 q.tag(548,70,'Recorded cycle lengths','slate',17);
 const l=390,r=690,ww=r-l;
 for(let n=0;n<=40;n+=10){let x=l+ww*n/40;q.line(x,135,x,279,'grid',1);q.label(x,299,n,{size:13,color:'slate'});}
 q.line(l,279,r,279,'ink',1.7);
 q.label(l,115,'Full-state period',{align:'left',size:16,weight:650});q.rect(l,144,ww,35,'ochre');q.tag(r-12,160,'40','#fffdf4',19);
 q.label(l,211,'Rotation-quotient period',{align:'left',size:16,weight:650});q.rect(l,230,ww*5/40,35,'green');q.tag(l+ww*5/40+16,247,'5','green',19);
 q.tag(548,326,'8× smaller period','green',20);
 q.tag(380,376,'Full prefix 1  ·  shift 3 per quotient period','slate',18);
 q.note('The period ratio is exact; it is not a measured timing speedup.',428);return q;
}

// Ten-frontier plates: symbolic extents, actual native observations, and measured physical resources.
function frontierBracket(title,arg,left,right,width,target){
 let q=plate('Exact endpoint bracket · symbolic positions',title);
 q.tag(380,42,arg,'slate',19);q.label(380,84,title,{size:17,width:680,weight:650});
 let l=150,r=610,y=210;
 q.rect(l,y-23,r-l,46,'greenFill');q.outline(l,y-23,r-l,46,'green',2);
 q.line(l,y-44,l,y+42,'green',2.5);q.line(r,y-44,r,y+42,'green',2.5);
 q.label(l,145,left,{size:21,weight:700,color:'green',width:250});
 q.label(r,145,right,{size:21,weight:700,color:'green',width:250});
 q.tag(380,y,'certified exact endpoints','green',19);
 q.line(l,274,r,274,'slate',2);q.line(l,264,l,284,'slate',2);q.line(r,264,r,284,'slate',2);
 q.tag(380,313,width,'green',21);q.tag(380,362,target,'green',23);
 q.note('Symbolic bracket; endpoint spacing is not a numerical scale.',427);return q;
}
function towerPlate(){
 let q=plate('Tower-expression observations · residue table','A and B have hereditary heights. Only exact residues modulo 1,000,000,007 are shown; residues do not measure tower magnitudes.');
 q.box(48,44,310,90,'A = tetration(2,T)','T = 2^(2^65536)','ochre');
 q.box(402,44,310,90,'B = tetration(3,R)','R = 2^T','ochre');
 q.tag(380,166,'Exact residues mod 1,000,000,007','slate',19);
 [['A','661,944,226'],['B','409,530,057'],['A+B','71,474,276'],['A^B','40,405,846']].forEach(([n,v],i)=>{let x=48+(i%2)*354,y=192+Math.floor(i/2)*87;q.box(x,y,310,74,n,v,i===3?'green':'slate')});
 q.note('Structured tower specifications; verified comparison A < B. Residues are not sizes.',423);return q;
}
function fileTower(){
 let q=plate('Physical inputs → retained expression → exact residue','Three actual files are admitted as unsigned integers. The mixed tower expression gives residue 659 independently checked; physical file sizes, timing and accounted memory are distinct quantities.');
 [['ls','158,632 bytes'],['bash','1,298,416 bytes'],['Generated noise','1,073,741,824 bytes']].forEach(([a,b],i)=>{let x=34+i*236;q.box(x,39,220,78,a,b,'ochre');q.arrow(x+110,120,380+(i-1)*116,158,'slate',1.7)});
 q.box(117,165,526,101,'((X + H)^(Y^R) + Z·S) mod 1009','H = tetration(2,T); T = 2^(2^65536)','slate');
 q.arrow(380,270,380,303,'green',2.5);
 q.box(264,310,232,67,'659','exact verified residue','green');
 q.note('2.962 s snapshot/query/oracle; 185,833 B accounted RAM; input snapshots remain on disk.',426);return q;
}
function tensorFrontier(){
 let q=plate('Compressed factor incidence · exact calculus','Three logical axes T,R,S and two rank-2 factors sharing axis R; supplied single-class geometry, with exact contracted value, gradient and Hessian-vector.');
 q.tag(380,32,'Logical tensor shape T × R × S','slate',22);
 for(let [x,a] of [[110,'T'],[380,'R'],[650,'S']]){q.disk(x,102,28,'ochre');q.label(x,102,a,{size:23,weight:700,color:'#fffdf4'});}
 q.box(100,173,204,68,'Factor 1','axes T,R','slate');q.box(456,173,204,68,'Factor 2','axes R,S','slate');
 for(let [x,z] of [[110,202],[380,202],[380,558],[650,558]])q.line(x,130,z,172,'slate',2);
 q.arrow(202,244,325,284,'green',2);q.arrow(558,244,435,284,'green',2);
 q.tag(380,286,'M = T·R·S','green',19);
 [['Value','M·T·R'],['Gradient','[M·R, M·T]'],['Hessian-vector','[M, M]']].forEach(([a,b],i)=>q.box(35+i*238,314,214,69,a,b,'green'));
 q.note('All five scalar comparisons agree. One retained class per axis; not a dense tensor.',432);return q;
}
function rebasedPlate(){
 let q=plate('Sparse binary window · compressed addresses','Native R-bit slice begins at bit S; its exact rebased value equals 1+2^(R−1). Positions are symbolic.');
 q.tag(380,44,'T = 2^(2^65536)   R = 2^T   S = 2^R','slate',19);
 q.box(67,154,106,82,'1','bit S','green');q.box(587,154,106,82,'1','bit S+R−1','green');
 q.rect(192,174,376,40,'fill');q.outline(192,174,376,40,'ochre');q.tag(380,194,'0 … 0','ochre',22);
 q.arrow(380,244,380,286,'slate',2);
 q.tag(380,319,'1 + 2^(R−1)','green',26);
 q.note('Rebase at S; the R-bit span is retained, not expanded or drawn to scale.',420);return q;
}
function build(s,st,c){
 const key=c?.key||s.mode;
 if(s.kind==='topology')return topology(s);
 if(s.kind==='scale'){
  if(st.obs===0)return residue();if(st.obs===3)return formula('Cancellation of identical hereditary terms.',[['2H + 3','left operand','ochre'],['− (2H − 5)','remove common 2H','slate'],['8','exact result','green']],'The common term cancels before materialization.');
  let q=plate('Compressed bit-address diagram','Only the boundary bits are shown; the omitted run has the exact indicated length.');let y=183; q.box(55,140,100,88,st.obs===1?'1':'1','highest bit','green');q.rect(177,y,348,30,'fill');q.outline(177,y,348,30,'ochre');q.label(351,y+15,st.obs===1?'0 … 0':'1 … 1',{weight:700,size:24});q.box(550,140,150,88,st.obs===1?'0':'1','least-significant bit','slate');q.line(55,266,700,266,'slate',2);q.line(55,256,55,276);q.line(700,256,700,276);q.tag(378,298,st.obs===1?'Bit length = 2^'+st.scale+' + 1':'Population = 2^'+st.scale,'green',23);q.note('Compressed address; the span is symbolic, not a linear bit-count scale.',384);return q;
 }
 if(s.kind==='ai'){let k=st.bench;if(k==='timing')return measured('Matched CPU timing, same product.',[['Earlier',25652.331,'red'],['Adaptive',651.087,'green']],'CPU milliseconds');const [a,b]=E.work[k];return measured('Matched native evaluation work.',[[k==='fold'?'Forced fold':'Entry-by-entry',a,'red'],[k==='fold'?'Frequency discovery':'Whole renderer',b,'green']],'Governed work credits');}
 if(s.kind==='lab'){
  if(s.challenge==='probability')return rare(1001);if(s.challenge==='algebra')return formula('Exact shared-term cancellation.',[['2H + 3','left','ochre'],['−(2H − 5)','cancel 2H','slate'],['8','exact','green']],'H = 2^(2^4096)');
  if(s.challenge==='tensor')return measured('Physical coefficient count before and after joint coalescence.',[['Original rank 2',10,'ochre'],['Reduced rank 1',4,'green']],'Physical coefficients');
  if(s.challenge==='ca')return anchor('L');
  let q=plate('Sparse indexed array · broken scale','The exact requested projection at hereditary index H.');q.line(80,220,335,220,'slate',3);q.dashed(335,220,470,220,'ochre',3);q.line(470,220,680,220,'slate',3);for(const [x,v,l] of [[110,3,'index 0'],[520,7,'index H'],[650,2,'index H+1']]){q.disk(x,220,7,'slate');q.line(x,220,x,130,'green',2.5);q.disk(x,130,16,'green');q.label(x,130,v,{color:'#fffdf4',weight:700,size:17});q.label(x,250,l,{size:17});}q.tag(380,185,'… 2^(2^1000) …','ochre',16);q.note('Requested order: H, H+1, 0 → [7, 2, 3]',333);return q;
 }
 if(s.kind==='files'){if(s.case==='tower')return fileTower();let d=I.file[s.case];if(s.case==='tiles')return measured('Identical snapshot; physical calls each direction.',[['4 KiB tiles',d.smallCalls,'red'],['64 KiB tiles',d.bulkCalls,'green']],'Calls per direction');if(s.case==='durable')return process('Native session saved and reopened.',[['H','2^(2^1000)','ochre'],['2,685 B','saved session','slate'],['269,165,086','same residue','green']],'Immutable record → fresh process → independent exact observation.');return process('Physical files and virtual mathematical value are different quantities.',[['1.138 GB','two physical files','ochre'],['52.576 PB','virtual radicand','slate'],['21','exact remainder','green']],'Peak engine-accounted RAM: 138,044 bytes; virtual operand not expanded.');}
 if(s.kind==='compress')return compression(s.case);
 if(s.kind==='share'){if(s.case==='parallel')return parallelRecovery();let d=I.lookup[s.case];if(s.case==='resident')return measured('One import; comparison of subsequent evaluation costs.',[['Unseeded',d.unseeded,'red'],['Resident table',d.resident,'green']],'Governed work credits');if(s.case==='durable')return measured('Exact row generation, cold retrieval and warm retrieval.',[['Generate',d.generate,'ochre'],['Cold',d.cold,'slate'],['Warm',d.warm,'green']],'Governed work credits');if(s.case==='hereditary')return measured('Same exact retained histogram product.',[['Direct',d.direct,'red'],['Retained product',d.product,'green']],'Evaluation work credits');return process('Local durable task protocol.',[['Scoped task','immutable input','ochre'],['Native worker','governed work','slate'],['Independent check','admit result','green']],'Native spool / durable task fixtures, not a measured distributed deployment.');}
 // Cases use their semantic key, not shared legacy decorative scene names.
 switch(key){
 case 'digitS':{let q=digitWindow('360824742268041237113402','offset');q.description='Exact fractional digits of 1/97 after S = 2^(2^(2^(2^65536))) places; omitted prefix is not constructed.';for(let l of q.labels){l.text=l.text.replace('H = 2^(2^65536)','S = 2^R; R = 2^T; T = 2^(2^65536)').replace('Preceding H','Preceding S').replace('H+','S+').replace('H-digit','S-digit')}return q;}
 case 'bitsR':return rebasedPlate();
 case 'mixedS':return formula('Three exact retained arithmetic identities.',[['Root','(2^(496T))^(1/496)=R','ochre'],['Divide','SR/R = S','slate'],['Cancel','(S−R)+R = S','green']],'Three entire-value comparisons agree; not unrestricted GCD/LCM.');
 case 'precisionS':return frontierBracket('ln(1+x), x = 2^(−4S)','S = 2^R, R = 2^T, T = 2^(2^65536)','x − x²','x','width = x² = 2^(−8S)','0 < width < 10^(−S)');
 case 'sinR':return frontierBracket('sin(x), x = 2^(−4R)','R = 2^T; T = 2^(2^65536)','x − x³','x + x³','width = 2x³','width < 2^(−R)');
 case 'coshS':return frontierBracket('cosh(y), y = 2^(−4S)','S = 2^R; R = 2^T','1 + y²/2','1 + y²/2 + y⁴','width = y⁴','width < 2^(−S)');
 case 'derivativeS':return formula('Exact monomial derivative coefficient observation.',[['R·x^S','hereditary degree S','ochre'],['Differentiate T times','hereditary order','slate'],['Degree S−T','coefficient mod 1009 = 0','green']],'A residue of zero is not a zero derivative. (S)₅ mod 1009 = 419.');
 case 'integralTS':return formula('Exact sparse polynomial definite integral.',[['x^T + R·x^(T+1)','retained polynomial','ochre'],['Integrate on [0,1]','exact monomial identity','slate'],['1/(T+1)+R/(T+2)','verified rational result','green']],'T and R are hereditary; whole-result equality is verified.');
 case 'towerHeights':return towerPlate();
 case 'tensorS':return tensorFrontier();
 case 'rareS':return frontierBracket('Probability of any success in T independent trials','p = 2^(−S) > 0','Tp − C(T,2)p²','Tp','positive lower endpoint','P(all zero in S fair trials) = 2^(−S)');
 case 'hyperS':return formula('Exact hypergeometric moments with hereditary population.',[['S, R, T','population, successes, draws','ochre'],['Mean RT/S','exact rational','slate'],['Variance','mean·(S−R)/S·(S−T)/(S−1)','green']],'Both complete retained moment formulas compare exactly equal.');
 case 'proofTowerReuse':return measured('Proof acquisition credits for the same verified factor proof across different tower queries; producer residue 960, consumer residue 548.',[['Producer: acquire',559,'ochre'],['Consumer: verified HIT',281,'green']],'Proof acquisition work credits');
 case 'decimalwindow':return digitWindow('360824742268041237113402','offset');
 case 'decimalcoefficient':return formula('Exact terminating coefficient and independently checked residue.',[['3/2','exact rational','ochre'],['3·2^(H−1)·5^H','retained integer C','slate'],['C mod 97 = 4','finite observation','green']],'C / 10^H = 3/2 exactly; H = 2^(2^65536).');
 case 'cancel':return formula('Multiplication and division preserve exact retained factors.',[['A × B','retained product','ochre'],['÷ A','shared-factor cancellation','slate'],['B','exact equality','green']],'A and B have hereditary repetition counts.');
 case 'radicals':return formula('Nonzero common algebraic factor cancels.',[['i√(3·2^T)','numerator','ochre'],['i√(3·2^T)','denominator','slate'],['1','exact quotient','green']],'T = 2^40 as exponent in the displayed radicand.');
 case 'fractions':{let q=plate('Fraction strip · common denominator','Exact rational addition with 36 equal parts.');for(let [i,n,col] of [[0,21,'ochre'],[1,10,'slate'],[2,31,'green']]){let y=84+i*117;q.tag(85,y+15,['7/12','5/18','31/36'][i],col,20);for(let j=0;j<36;j++){q.rect(160+j*14.5,y,13,35,j<n?col:'fill');}q.label(697,y+18,n+'/36',{align:'right',weight:700,color:col,size:16});}q.note('Same denominator: 21 + 10 = 31 parts of 36.',425);return q}
 case 'mod':case 'ntmod':return residue();
 case 'padic':return proof('Prime-local valuation and lifting routes.', ['X','2^T · 3^(T+7)'],['2-adic','v₂(X) = T'],['3-adic','v₃(X) = T+7'],['7-adic lift','then residue 32,554']);
 case 'complex':{let q=plate('Complex plane · norm identity','The quotient of a nonzero complex number by its conjugate lies on the unit circle.');q.ring(380,224,150,'slate',2.4);q.line(190,224,570,224,'grid',2);q.line(380,34,380,414,'grid',2);q.label(575,224,'Re',{align:'left',size:15});q.label(380,25,'Im',{size:15});q.ring(380,224,150,'green',3);q.tag(380,204,'|Q|² = 1','green',25);q.note('All points on the unit circle have norm 1; the actual angle is not plotted.',428);return q}
 case 'cyclo':return unit(0,'Hereditary power i^H reduces to 1 by the four-cycle.');
 case 'prime':{let q=plate('Exact decision comparison','Two tested finite integers.');q.box(73,109,287,213,'65,537','Prime','green');q.box(400,109,287,213,'65,535','Composite','red');q.note('Independent native primality decisions; not approximate scores.',399);return q}
 case 'count':return formula('Exact unordered selection.',[['100','available items','ochre'],['choose 50','binomial coefficient','slate'],['C(100,50)','exact integer','green']],'100,891,344,545,564,193,334,812,497,256');
 case 'poly':{let q=plate('Signed polynomial coefficient chart','Exact output coefficients by degree.');let a=q.axes({xmin:0,xmax:3,ymin:-4,ymax:8,xticks:3,yticks:6,xlabel:'Degree k',ylabel:'Coefficient of x^k'});q.line(a.X(0),a.Y(0),a.X(3),a.Y(0),'ink',2);[3,5,7,-3].forEach((v,i)=>{q.line(a.X(i),a.Y(0),a.X(i),a.Y(v),v<0?'red':'green',18);q.label(a.X(i),a.Y(v)+(v<0?19:-17),v,{weight:700,size:19,color:v<0?'red':'green'});});return q}
 case 'gf2':{let q=plate('Sparse GF(2) coefficient tape','Six exact nonzero coefficient addresses, separated by hereditary gaps.');let xs=[80,145,340,405,600,665],labels=['0','1','T','T+1','2T','2T+1'];q.line(60,205,700,205,'grid',2);xs.forEach((x,i)=>{q.rect(x-16,170,32,35,'green');q.label(x,188,'1',{color:'#fffdf4',size:16,weight:700});q.label(x,230,labels[i],{size:15,weight:650});});q.dashed(169,186,312,186,'ochre');q.dashed(429,186,572,186,'ochre');q.tag(380,295,'Selected four-bit observation: 0111','green',19);q.note('Index gaps symbolic; T = 2^(2^65536).',386);return q}
 case 'root':{let q=plate('Certified interval · magnified bracket','Sturm-type exact root count; no approximate root coordinate asserted.');q.rect(126,162,508,88,'greenFill');q.outline(126,162,508,88,'green',2);q.line(88,206,672,206,'slate',2);q.line(126,145,126,268,'green',3);q.line(634,145,634,268,'green',3);q.label(126,292,'0.6929077063',{size:19,weight:700});q.label(634,292,'0.6929077064',{size:19,weight:700});q.tag(380,184,'Exactly 1 distinct root','green',23);q.tag(380,337,'Width 10⁻¹⁰','slate',20);q.note('The shaded bracket is certified; the root itself is not placed at an invented location.',413);return q}
 case 'fields':return formula('Algebraic quotient-field identity.',[['α² = 11','field relation','ochre'],['β = α − 2','change of generator','slate'],['β²+4β−7 = 0','exact annihilator','green']],'Polynomial reduction in the quotient field, not floating-point root evaluation.');
 case 'matrix':{let q=plate('Linear equation system · intersection','Two exact linear equations; unique intersection gives the rational solution.');let a=q.axes({xmin:-2,xmax:2,ymin:-2,ymax:2,xlabel:'x₁',ylabel:'x₂'});a.plot(x=>(-16/15-2*x)/3,'ochre');a.plot(x=>(-38/15-x)/4,'slate');a.dot(2/3,-4/5,'green',8);q.label(a.X(2/3)+15,a.Y(-4/5)+27,'(2/3, −4/5)',{color:'green',align:'left',weight:700,size:16});q.note('Determinant = 5; the intersection is exact.',425);return q}
 case 'dynamics':{let q=plate('Four-state matrix rotation cycle','Quarter-turn rotation powers repeat every four steps.');q.unitCircle(0);q.note('I + R + R² + R³ = 0; H is divisible by 4.',426);return q}
 case 'tensor':return proof('Primal and reverse-mode retained tensor calculation.', ['Weighted input','H retained'],['Primal value','2 (normalized)'],['Reverse gradient','1 (normalized)'],['Hessian-vector','[0,0]']);
 case 'deriv':{let q=plate('Normalized linear-function plot','For f(x)=Hx, dividing vertical coordinates by H gives f/H=x.');let a=q.axes({xmin:-1,xmax:1,ymin:-1,ymax:1,xlabel:'x',ylabel:'f(x) / H'});a.plot(x=>x,'green');a.dot(0,0,'green');q.note('Slope in normalized units is 1; exact unscaled derivative is H.',425);return q}
 case 'taylor':{let q=plate('Taylor approximation plot','Function and fourth-order polynomial on a bounded ordinary interval.');let a=q.axes({xmin:-1,xmax:1,ymin:0,ymax:2.5,xlabel:'x',ylabel:'Function value',yticks:5});a.plot(x=>Math.exp(Math.sin(x)),'green');a.plot(x=>1+x+x*x/2-x**4/8,'ochre',180,2);q.line(433,32,461,32,'green',3);q.label(469,32,'exp(sin x)',{align:'left',size:15,color:'green'});q.line(594,32,622,32,'ochre',3);q.label(630,32,'Taylor₄',{align:'left',size:15,color:'ochre'});q.note('Exact Taylor coefficients [1, 1, 1/2, 0, −1/8]. Curves independently evaluated.',425);return q}
 case 'integral':{let q=plate('Definite integral · area under curve','Integral of x to the fourth over [0,1].');let a=q.axes({ylabel:'x⁴',xlabel:'x'});for(let i=0;i<140;i++){let x=i/140,qx=(i+1)/140;q.tri([a.X(x),a.Y(0)],[a.X(qx),a.Y(0)],[a.X(qx),a.Y(qx**4)],'green',.24);q.tri([a.X(x),a.Y(0)],[a.X(x),a.Y(x**4)],[a.X(qx),a.Y(qx**4)],'green',.24);}a.plot(x=>x**4,'green');q.note('Exact area = 1/5; lower and upper certificate bounds coincide.',426);return q}
 case 'real':return digitWindow('762163752413822373','rounding');
 case 'hereditaryprecision':return expPrecision();
 case 'precisionlog':return analyticBound('log');
 case 'precisionpower':return analyticBound('power');
 case 'powerprecision':return formula('Exact power with hereditary base, exponent and requested decimal precision.',[['B = 2^H','retained base','ochre'],['Raise to H','hereditary exponent','slate'],['2^(H²)','exact endpoints','green']],'H = 2^(2^65536) decimal places requested; exact enclosure width zero.');
 case 'ode':{let q=plate('Equilibrium solution plot','Exact stationary solution y(t)=1. Horizontal coordinate t/H.');let a=q.axes({ymax:1.5,ylabel:'y(t)',xlabel:'Normalized time t / H',yticks:3});a.plot(()=>1,'green');a.dot(0,1,'green');a.dot(1,1,'green');q.note('dy/dt = y − y² = 0 at y=1 for the entire hereditary horizon.',427);return q}
 case 'wave':{let q=plate('Exact wave solution · normalized displacement','u(x,t)=x+t, so u−t=x at every time.');let a=q.axes({xmin:-1,xmax:1,ymin:-1,ymax:1,xlabel:'x',ylabel:'u(x,t) − t'});a.plot(x=>x,'green');q.note('All times, including t=H, share this exact line after subtracting t.',425);return q}
 case 'special':return formula('Special-function exact identities and bounded enclosures.',[['B(½,½)','beta function','ochre'],['π','exact identity','green'],['Γ(½)=√π','gamma identity','slate']],'Native rational enclosure width ≤ 2⁻²⁴.');
 case 'moments':return formula('Hereditary power moment via exact integration.',[['X ∼ U[0,1]','density 1','ochre'],['∫₀¹ x^H dx','power antiderivative','slate'],['1/(H+1)','exact moment','green']],'Cancellation verifies the product with H+1 equals 1.');
 case 'statistics':case 'sbayes':return bayes();
 case 'opt':return measured('Exact hereditary-normalized quantities. Distinct derivatives, not a loss trajectory.',[['Loss / H',12,'ochre'],['Gradient / H',36,'slate'],['HVP / H',48,'green']],'Exact normalized value');
 case 'ntfactor':return proof('Exact prime valuation of retained product.', ['P','(2^T)^T · 3^T'],['Prime 2','v₂(P)=T²'],['Prime 3','v₃(P)=T'],['Exact factorization','2^(T²) · 3^T']);
 case 'ntecpp':{let q=plate('ECPP certificate dependency chain','Recorded two linked ECPP steps, plus independent replay.');q.box(207,34,346,84,'17,179,893,547','prime candidate','ochre');q.arrow(380,118,380,170,'slate');q.label(395,143,'curve / subgroup witness',{align:'left',size:14});q.box(207,170,346,84,'4,294,973,387','interior prime','slate');q.arrow(380,254,380,303,'green');q.label(395,278,'verified descent',{align:'left',size:14});q.box(207,303,346,84,'Guardian','independent certificate check','green');q.note('Two linked steps in the recorded chain.',427);return q}
 case 'ntwide':return measured('Verified ECPP certificate chain lengths.',[['256-bit prime',12,'slate'],['521-bit prime',18,'green']],'Linked certificate steps');
 case 'ntecm':return comparison(c,'Shared elliptic-curve stage-two work.');
 case 'ntsea':{let q=plate('Finite-field scatter plot','All 248 affine points of y²=x³+x+1 over F257, independently enumerated.');let a=q.axes({xmin:0,xmax:256,ymax:256,xticks:4,yticks:4,xlabel:'Field element x',ylabel:'Field element y',frame:[100,50,604,350]});let count=0;for(let x=0;x<257;x++)for(let y=0;y<257;y++)if(y*y%257===(x*x*x+x+1)%257){a.dot(x,y,'slate',2.8);count++;}q.disk(665,92,13,'green');q.label(665,124,'∞',{size:22,weight:700,color:'green'});q.label(665,151,'at infinity',{size:13,width:85});q.note(count+' affine points + 1 at infinity = 249; trace 9.',426);return q}
 case 'ntcm':{let q=plate('Algebraic tower · dependency branching','Relative tower root search, with eight matching roots in the recorded bundle.');q.box(253,25,254,73,'D = 95','reciprocal Weber bundle','ochre');q.arrow(380,98,213,155);q.arrow(380,98,547,155);q.box(90,155,246,78,'Relative branch A','schematic','slate');q.box(424,155,246,78,'Relative branch B','schematic','slate');for(let i=0;i<8;i++){let x=82+i*85,from=i<4?213:547;q.arrow(from,233,x,322,'slate',1.6);q.disk(x,337,14,'green');q.label(x,337,'j'+(i+1),{color:'#fffdf4',size:13,weight:650})}q.note('Eight matching roots; branch arrangement illustrative, not inferred degree data.',426);return q}
 case 'ntboundary':return comparison(c,'Matched bounded searches; neither miss certifies composite.');
 case 'caedge':{let q=plate('Exact moving-edge bit window','Actual 64-bit observation shown as eight rows in increasing bit-index order.');let word=bits(0xb3d2d2b5cb5aa946n,64);q.bitGrid(word,8,245,49,32);for(let j=0;j<8;j++)q.label(228,65+j*32,j*8,{align:'right',size:14,color:'slate'});q.tag(373,330,'b3d2d2b5cb5aa946','green',22);q.note('Time T+1000, distance 49; wrapping into rows is for readability only.',399);return q}
 case 'carotation':return rotation30();
 case 'carotation170':{
  let q=plate('Exact bit pattern + cycle lengths','Recorded Rule 170 state on a 62-cell ring at H is 2^60; full period 62, quotient period 1, shift 61.');
  q.tag(380,32,'Rule 170 · H = 2^(2^65536)','slate',20);
  q.label(380,68,'62-cell state in increasing bit-index order',{size:16,weight:650});
  const cell=19,x=(760-31*cell)/2,y=86;q.bitGrid(bits(1152921504606846976n,62),31,x,y,cell);
  q.label(x-10,y+cell/2,'0–30',{align:'right',size:12,color:'slate'});q.label(x-10,y+cell*1.5,'31–61',{align:'right',size:12,color:'slate'});
  q.tag(380,148,'Set bit at index 60 · state = 2^60','green',18);
  const l=245,w=450,axis=355;
  for(let n=0;n<=70;n+=10){let X=l+w*n/70;q.line(X,196,X,axis,'grid',1);q.label(X,374,n,{size:13,color:'slate'});}
  q.line(l,axis,l+w,axis,'ink',1.6);
  for(let [label,n,Y,col] of [['Full-state period',62,221,'ochre'],['Rotation quotient',1,299,'green']]){q.label(l-15,Y+15,label,{align:'right',size:16,weight:650,width:218});q.rect(l,Y,w*n/70,30,col);q.label(l+w*n/70+9,Y+15,n,{align:'left',size:17,weight:700,color:col});}
  q.note('Shift 61 per quotient period; exact period counts, not CPU time.',427);return q}

 case 'carings':{let q=plate('Cyclic cellular-automaton states','Exact recorded finite ring states at generation 2^1000+1.');for(let [cx,n,v] of [[203,9,385],[557,13,5350]]){let cy=194,r=115;q.ring(cx,cy,r,'slate',2);bits(v,n).forEach((b,i)=>{let a=-Math.PI/2+i*TAU/n,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);q.disk(x,y,15,b?'green':'fill');q.ring(x,y,15,b?'green':'ochre',1.5);q.label(x,y,b,{color:b?'#fffdf4':'ink',size:15,weight:700});});q.tag(cx,cy-10,n+' cells','slate',20);q.tag(cx,cy+20,String(v),'green',26);}q.note('Bit 0 at the top, increasing clockwise; states are actual recorded answers.',404);return q}
 case 'catile':{let q=plate('Periodic spatial quotient · exact tiles','Three recorded motif values; repeated strips visualize the same five-cell quotient.');[7,25,14].forEach((v,i)=>{let y=67+i*115;q.label(90,y+18,['Seed','One step','Future window'][i],{align:'center',width:125,size:15,weight:650});q.bitstrip([...bits(v,5),...bits(v,5),...bits(v,5)],165,y,525,35);q.label(690,y+18,v,{align:'left',weight:700,color:'green'});});q.note('Five-bit motifs are exact; the intervening hereditary copies are omitted.',427);return q}
 case 'caaffine':return formula('Affine recurrence uses GF(2) shift composition.',[['Seed 23','7-cell ring','ochre'],['Frobenius','compose shift/XOR','slate'],['16 rules','independent checks','green']],'Time = 2^(2^100)+1; no complete row-by-row evolution.');
 case 'caanchor':return anchor('T');
 case 'capivot':{let q=plate('Triangular causal-dependency diagram','Two distinct extreme-left pivots constrain two variables.');for(let t=0;t<5;t++){let y=64+t*64,n=2+2*t;for(let i=0;i<n;i++){let x=380+(i-(n-1)/2)*42;q.rect(x-13,y-13,26,26,i<2&&t===4?'green':'fill');q.outline(x-13,y-13,26,26,'slate',1.3);if(t<4){for(let d=0;d<3;d++)q.line(x,y+13,x+(d-1)*42,y+51,'grid',1.2)}}}q.label(380,348,'Two determined pivots · all remaining variables free',{weight:650,color:'green',size:17});q.note('Exact count 2^(W−2), with W=2^T; cone geometry is schematic.',421);return q}
 case 'catransfer':return comparison(c,'Exact matched constraint count: explicit runs versus transfer power.');
 case 'cacenter':{let q=plate('Spacetime comparison · applicability boundary','Fixed distance from an advancing edge versus center-column distance that grows with time.');let left=128,right=632,top=48,bottom=366,mid=380;q.tri([mid,top],[left,bottom],[right,bottom],'slate',.08);q.line(mid,top,left,bottom,'slate',2.6);q.line(mid,top,right,bottom,'slate',2.6);q.dashed(mid,top,mid,bottom,'red',3);q.line(mid-18,top+27,right-39,bottom,'green',3);q.tag(621,128,'Fixed edge offset','green',16);q.tag(248,185,'Center column','red',16);q.label(380,397,'distance grows with t: no general jump claim',{size:17,color:'red',weight:650});return q}
 case 'proofroute':return formula('Scoped implication chain from admitted evidence.',[['Deficient rank','admitted square matrix','ochre'],['det(A)=0','rank implication','slate'],['det(Aᵀ)=0','transpose invariance','green']],'The exact subject and applicable rule premises must match.');
 case 'proofguard':return process('Raw certificate is untrusted until independently replayed.',[['Raw record','lookup MISS','red'],['Guardian','subject-bound replay','slate'],['Admitted','verified owner','green']],'Retiring the admitted owner makes lookup miss again.');
 case 'proofreuse':case 'proofhereditary':case 'proofeconomics':return comparison(c,c.title);
 case 'proofdag':{let q=plate('Proof ownership DAG','Three selected owners reuse shared premises rather than duplicating records.');q.box(254,32,252,76,'Shared premise','one verified owner','ochre');q.box(87,167,214,78,'Lemma A','reference','slate');q.box(459,167,214,78,'Lemma B','reference','slate');q.arrow(320,108,194,167);q.arrow(440,108,566,167);q.box(253,318,254,80,'Combined theorem','shared DAG','green');q.arrow(194,245,316,318,'green');q.arrow(566,245,444,318,'green');q.note('12,745 → 7,227 packed bytes on the matched native fixture.',438);return q}
 case 'prooflogic':return proof('Typed conjunction and projection use independently admitted premises.', ['Conjunction','two admitted facts'],['Rank implication','exact guarded rule'],['Fisher probability','exact guarded rule'],['Projection','recover exact premise']);
 case 'proofmarkov':return formula('Exact finite Markov power admission.',[['P = swap','two states','ochre'],['P^(2^1000+1)','odd exponent','slate'],['P','exact result replay','green']],'Native collector admits the exact matrix shape (21,803 credits).');
 case 'tcontract':{let q=plate('Tensor contraction · weighted factor graph','Schematic factor graph with two physical elimination axes and a retained measure.');const nodes=[[104,112,'Factor A','ochre'],[380,78,'Axis 1','slate'],[656,112,'Factor B','ochre'],[380,237,'Axis 2','slate'],[380,365,'Result','green']];for(let [a,b] of [[0,1],[2,1],[0,3],[2,3],[1,3],[3,4]]){let [x,y]=nodes[a],[X,Y]=nodes[b];q.arrow(x,y+22,X,Y-22,'slate',2.3)}nodes.forEach(([x,y,n,col],i)=>{q.disk(x,y,i===4?30:25,col);q.label(x,y,i===4?'Σ':i===1?'1':i===3?'2':i===0?'A':'B',{color:'#fffdf4',size:19,weight:700});q.label(x,y+43,n,{size:16,weight:650,color:col});});q.tag(610,332,'H retained','ochre',17);q.tag(610,365,'915 mod 1009','green',20);return q}
 case 'tcoalesce':return measured('CP rank 2→1; hereditary class extent retained.',[['Original coefficients',10,'ochre'],['Reduced coefficients',4,'green']],'Physical coefficients');
 case 'tmerge':return proof('Mixed-radix quotient merges nonadjacent classes.', ['Retained classes','H-scale labels'],['Grouping A','weighted sum'],['Grouping B','weighted sum'],['Merged quotient','243 mod 1009']);
 case 'torder':{let q=plate('Contraction trade-off · operation/space scatter','Three exact recorded candidate orders; price = operations + twice peak cells.');let a=q.axes({xmin:800,xmax:1000,ymin:80,ymax:160,xticks:4,yticks:4,xlabel:'Modeled operations',ylabel:'Peak cells'});for(let [x,y,l,col,dx,dy] of [[962,96,'Greedy','ochre',-12,22],[818,144,'Operation optimum','slate',13,-16],[890,96,'Joint optimum','green',0,-22]]){a.dot(x,y,col,8);q.label(a.X(x)+dx,a.Y(y)+dy,l,{align:dx>0?'left':dx<0?'right':'center',size:15,color:col,weight:650});}q.note('Joint optimum: 890 + 2·96 = 1,082; all 24 orders considered.',428);return q}
 case 'tlook':return steps('Exact bounded lookahead through a temporarily worse shape.',[['Initial',17,'ochre'],['Singleton split',18,'red'],['Retire label',16,'green']],'Structural slots');
 case 'tspectral':return proof('Exact tensor-cut slack/submodularity observation.', ['Diagonal tensor','two shared axes'],['Cut A','retained rank measure'],['Cut B','retained rank measure'],['Slack / H','2']);
 case 'ttree':{let q=plate('Tensor tree · factorization and leaves','Nine physical sites; schematic tree, not the exact recovered network topology.');let prev=Array.from({length:9},(_,i)=>({x:65+i*79,y:344}));prev.forEach((p,i)=>{q.disk(p.x,p.y,16,'slate');q.label(p.x,p.y,i+1,{size:15,color:'#fffdf4',weight:700})});for(let j=0;prev.length>1;j++){let next=[];for(let i=0;i<prev.length;i+=2){if(i+1===prev.length){next.push(prev[i]);continue}let a=prev[i],b=prev[i+1],p={x:(a.x+b.x)/2,y:270-j*68};q.arrow(a.x,a.y-16,p.x,p.y+13);q.arrow(b.x,b.y-16,p.x,p.y+13);q.disk(p.x,p.y,13,prev.length===2?'green':'ochre');next.push(p);}prev=next}q.note('32,768 original bytes; complete frame 3,421 → 463 B.',428);return q}
 case 'tportfolio':{let q=plate('Pareto scatter · byte/work trade-off','Two actual nondominated encoding choices.');let a=q.axes({xmin:0,xmax:700,ymin:0,ymax:6000,xticks:7,yticks:3,xlabel:'Complete encoded bytes',ylabel:'Inverse work credits'});a.dot(600,1864,'ochre',8);a.dot(207,5444,'green',8);q.dashed(a.X(207),a.Y(5444),a.X(600),a.Y(1864),'slate',1.6);q.label(a.X(207)+13,a.Y(5444)-19,'Mixed (207, 5,444)',{align:'left',size:14,color:'green',weight:700});q.label(a.X(600)-12,a.Y(1864)+24,'Raw (600, 1,864)',{align:'right',size:14,color:'ochre',weight:700});q.note('Neither point dominates the other; no unobserved frontier implied.',428);return q}
 case 'tlearn':return comparison(c,'Complete byte totals for 15 matched runs; seven wins and eight ties.');
 case 'sbeta':{let q=plate('Beta CDF · exact hereditary tail','P(X≤x)=x² for Beta(2,1); tiny query location shown symbolically.');let a=q.axes({xlabel:'x',ylabel:'CDF F(x)'});a.plot(x=>x*x,'green');q.dashed(a.X(0),a.Y(0),a.X(0)+37,a.Y(0)-31,'ochre',2);q.tag(246,297,'x = 1/H (symbolic)','ochre',15);q.label(376,129,'F(1/H) = 1/H²',{weight:700,size:22,color:'green'});q.note('The hereditary coordinate is too small to place on this linear axis; callout not to scale.',427);return q}
 case 'smle':return measured('Exact normalized equal-count probabilities.',[['Category A: H',.5,'slate'],['Category B: H',.5,'green']],'Maximum-likelihood probability');
 case 'smoment':return formula('Hereditary-order beta moment.',[['Beta(½,1)','density ∝ x^−½','ochre'],['Integrate x^H','rising-factor cancellation','slate'],['1/(2H+1)','exact moment','green']],'Native equality: moment × (2H+1) = 1.');
 case 'srare':return rare(1200);
 case 'shyper':return pmf();
 case 'sconfidence':{let q=plate('Exact confidence endpoint enclosure','Independent Clopper–Pearson endpoint checks; positions schematic, not numeric confidence limits.');q.tag(380,45,'10 trials · 3 successes · α = 1/20','slate',18);q.line(110,222,650,222,'grid',2);for(let [x,l] of [[180,'Lower endpoint'],[580,'Upper endpoint']]){q.rect(x-23,170,46,104,'greenFill');q.outline(x-23,170,46,104,'green',2);q.line(x-23,158,x-23,286,'green',2);q.line(x+23,158,x+23,286,'green',2);q.tag(x,142,l,'slate',17);q.tag(x,312,'≤ 2⁻²⁴','green',21);}q.line(203,222,557,222,'slate',3);q.note('Each numerical endpoint has a certified narrow bracket. This is not the confidence interval width.',398);return q}
 case 'sconvolve':{let q=plate('Discrete convolution · normalized coefficients','Independent exact finite coefficient shape, normalized vertically to its maximum.');let w=Array.from({length:127},(_,i)=>{let s=0;for(let j=0;j<64;j++){let k=i-j;if(k>=0&&k<64)s+=(j+1)*(k+1)}return s}),m=Math.max(...w),a=q.axes({xmin:0,xmax:126,xticks:6,xlabel:'Output coefficient index',ylabel:'Coefficient / maximum'});w.forEach((v,i)=>a.stem(i,v/m,'slate',2.4));q.path(w.map((v,i)=>[a.X(i),a.Y(v/m)]),'green',2.5);q.note('All 127 exact coefficients match the native baseline; 537.73× fewer governed credits.',426);return q}
 case 'sfisher':{let q=plate('Contingency table · observed counts','Exact 2×2 fixed-margin Fisher test; cells show observed counts only.');const n=[[1,9],[11,3]];for(let i=0;i<2;i++)for(let j=0;j<2;j++){let x=242+j*156,y=99+i*114;q.rect(x,y,152,110,'slate',.1+n[i][j]/18);q.outline(x,y,152,110,'slate',1.6);q.label(x+76,y+55,n[i][j],{size:32,weight:700});}['Col 1','Col 2'].forEach((v,j)=>q.tag(318+j*156,77,v,'slate',15));['Row 1','Row 2'].forEach((v,i)=>q.label(223,154+i*114,v,{align:'right',size:15}));q.tag(380,365,'p = 41 / 14858','green',25);q.note('Two-sided exact p-value sums qualifying fixed-margin tables.',426);return q}
 case 'sreg':{let q=plate('Observed versus fitted values · residual plot','Exact weighted ridge fixture; vertical residuals shown by observation index.');let a=q.axes({xmin:1,xmax:3,ymax:5,xticks:2,yticks:5,xlabel:'Observation index',ylabel:'Response'});[3,4,1].forEach((v,i)=>{const x=i+1,f=[1,2,1][i];q.line(a.X(x),a.Y(v),a.X(x),a.Y(f),'ochre',3);a.dot(x,v,'red',7);a.dot(x,f,'green',7)});q.disk(455,30,6,'red');q.label(468,30,'observed',{align:'left',size:15,color:'red'});q.disk(581,30,6,'green');q.label(594,30,'fitted',{align:'left',size:15,color:'green'});q.note('β=[1,2]; weighted squared residuals 12; ridge penalty 10.',426);return q}
 case 'smarkov':{let q=plate('Directed Markov state graph','Exact transition matrix and stationary probabilities.');q.disk(210,210,57,'slate');q.disk(550,210,57,'green');q.label(210,210,'A',{color:'#fffdf4',size:26,weight:700});q.label(550,210,'B',{color:'#fffdf4',size:26,weight:700});q.arrow(267,190,493,190,'slate',3);q.arrow(493,231,267,231,'green',3);q.tag(380,163,'1/2','slate',19);q.tag(380,257,'1/4','green',19);for(let [x,col,val] of [[210,'slate','1/2'],[550,'green','3/4']]){let pts=Array.from({length:45},(_,i)=>[x+55*Math.sin(i/44*TAU),116-32*Math.cos(i/44*TAU)]);q.path(pts,col,2.2);q.arrow(...pts[42],...pts[43],col,2.2);q.tag(x,66,val,col,19);}q.tag(210,310,'π(A)=1/3','slate',22);q.tag(550,310,'π(B)=2/3','green',22);q.note('Exact stationary distribution; retained long-time calculations use verified structure.',415);return q}
 case 'sproof':return process('Exact statistical witness admission.',[['E[X³]=1/4','ordinary exact result','ochre'],['Deferred witness','scope + premises','slate'],['Verified','independent replay','green']],'Uniform distribution on [0,1].');
 case 'oderiv':return formula('Sparse monomial derivative with hereditary exponent.',[['x^H','retained exponent','ochre'],['Power rule','coefficient H','slate'],['H·x^(H−1)','exact expression','green']],'H = 2^(2^1000); both output fields checked independently.');
 case 'olp':{let q=plate('Linear objective on normalized feasible interval','Maximize x on [0,H], shown in x/H units.');let a=q.axes({xlabel:'x / H',ylabel:'Objective / H'});a.plot(x=>x,'green');a.dot(1,1,'green',8);q.label(a.X(1)-12,a.Y(1)+22,'x*=H',{align:'right',size:19,weight:700,color:'green'});q.note('Primal and dual certificates agree exactly at the upper endpoint.',427);return q}
 case 'ocp':return measured('Exact alternatives on the hereditary-weighted CP fixture; not a sampled loss surface.',[['Original',4,'red'],['Lattice patch −1/3',1,'ochre'],['Exact patch −2/3',0,'green']],'Normalized loss');
 case 'osparse':return measured('Exact sparse objective before and after the native patch.',[['Before',58,'ochre'],['After',34,'green']],'Objective value');
 case 'ocomplex':return unit(3,'Exponent reduction of i to the exact Gaussian unit −i.');
 case 'oradical':return formula('Exact algebraic candidate and independent equality replay.',[['√((√2+√3+√5)²)','retained expression','ochre'],['Nonnegative branch','check candidate','slate'],['√2+√3+√5','exact equality','green']],'No numerical approximation is required to prove this equality.');
 case 'ojet':return formula('Selected implicit algebraic root and derivatives.',[['Selected root','exact embedding','ochre'],['Implicit jet','differentiate relation','slate'],['4 equalities','independently checked','green']],'Local derivatives validated against exact algebraic identities; no invented curve.');
 case 'ononlinear':return proof('Scoped exact nonlinear optimum certificate.', ['Feasible box','signed derivative'],['Lower bound','3'],['Feasible endpoint','objective 3'],['Global minimum','3']);
 case 'oproof':return proof('Exact primal/dual equality and theorem admission.', ['LP: max 2x','0≤x≤3'],['Primal x=3','objective 6'],['Dual λ=(2,0)','objective 6'],['Admitted theorem','exact duality']);
 default:throw Error('Missing mathematical plate: '+JSON.stringify({scene:s,key}));
 }
}
function comparison(c,title){const d=c.comparison;if(!d)throw Error('Missing benchmark for '+c.key);return measured(title,[[d.a,d.before,'ochre'],[d.b,d.after,'green']],d.unit);}
function anchor(sym){let q=plate('Hereditary constraint strip · ancestor count','Overlapping contexts constrain boundary bits; the interior remains a retained wildcard span.');q.tag(380,46,'Rule 30 · depth 2','slate',20);q.box(70,155,148,55,'4 bits','','slate');q.box(542,155,148,55,'4 bits','','slate');q.rect(237,155,286,55,'fill');q.outline(237,155,286,55,'ochre');q.label(380,182,'… wildcard interior …',{size:19,color:'ochre',weight:650});q.label(144,124,'Fixed context',{size:15,weight:650});q.label(616,124,'Fixed context',{size:15,weight:650});q.arrow(380,235,380,300,'green',3);q.tag(380,327,'2^('+sym+'−4) valid ancestors','green',24);q.note('Boundary contexts are retained; the interior span is symbolic.',425);return q;}
// WebGL triangle renderer: fixed orthographic coordinates, readable labels,
// no rotating chart axes or misleading perspective. All meaningful choices
// remain interactive in the existing mathematics controls.
let gl=null,program,buffer,pos,col,canvas,overlay,stage,last=null,backend='WebGL';
function init(){
 canvas=document.getElementById('universe');overlay=document.getElementById('plate-labels');stage=document.getElementById('plate-stage');
 try{
 gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl)throw Error('No WebGL');
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 aPos;attribute vec4 aColor;varying mediump vec4 vColor;void main(){gl_Position=vec4(aPos.x/380.0-1.0,1.0-aPos.y/230.0,0.0,1.0);vColor=aColor;}'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying mediump vec4 vColor;void main(){gl_FragColor=vColor;}'));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);buffer=gl.createBuffer();pos=gl.getAttribLocation(program,'aPos');col=gl.getAttribLocation(program,'aColor');gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
 }catch(e){gl=null;backend='Unavailable';console.warn('Numerion WebGL',e);}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();document.getElementById('fallback').hidden=false;});
 canvas.addEventListener('webglcontextrestored',()=>{init();if(last)paint(last)});
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(last)paint(last,false)}).observe(stage);
}
function paint(q,relabel=true){
 if(!canvas)init();last=q;
 const width=stage.clientWidth||W,height=stage.clientHeight||H,scale=width/W,dpr=Math.min(global.devicePixelRatio||1,2);
 if(relabel){overlay.replaceChildren();q.labels.forEach(o=>{let el=document.createElement('span');el.textContent=o.text;el.className='plate-label';el.style.left=(o.x/W*100)+'%';el.style.top=(o.y/H*100)+'%';el.style.color=P[o.color]||o.color;el.style.fontWeight=o.weight;el.dataset.align=o.align;el.dataset.size=o.size;if(o.width)el.style.width=(o.width/W*100)+'%';overlay.appendChild(el);});canvas.setAttribute('aria-label',q.description);stage.dataset.figure=q.type;document.getElementById('viz-type').textContent=q.type;document.getElementById('plate-summary').textContent=q.description;}
 for(let e of overlay.children)e.style.fontSize=Math.max(11,Number(e.dataset.size)*scale)+'px';
 if(gl&&!gl.isContextLost()){
  const w=Math.round(width*dpr),h=Math.round(height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(q.verts),gl.STATIC_DRAW);gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(col);gl.vertexAttribPointer(col,4,gl.FLOAT,false,24,8);gl.drawArrays(gl.TRIANGLES,0,q.verts.length/6);document.getElementById('fallback').hidden=true;
 }else document.getElementById('fallback').hidden=false;
}
global.NumerionPlates={build,paint,palette:P};
})(window);
