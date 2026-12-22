'use strict';
const E=window.NUMERION_EVIDENCE, I=window.NUMERION_INFRA_EVIDENCE, M=window.NUMERION_MATH_EVIDENCE, R=window.NUMERION_RESEARCH_EVIDENCE, X=window.NUMERION_FRONTIER_EVIDENCE, F=E.cases, W=E.work, $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString('en-US'), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tower=e=>'2<sup>2<sup>'+e+'</sup></sup>', metric=(v,l)=>'<div class="metric"><strong>'+v+'</strong><small>'+l+'</small></div>', buttons=(items,active,key)=>'<div class="control-grid">'+items.map(([v,t])=>'<button data-control="'+key+'" data-value="'+v+'" class="'+(v===active?'active':'')+'" aria-pressed="'+(v===active)+'">'+t+'</button>').join('')+'</div>';
const state={tab:'scale',scale:1000,obs:0,bench:'fold',challenge:'sparse',fileCase:'huge',codecCase:'tensor',lookupCase:'resident',placement:'local',numbersCase:'cancel',algebraCase:'gf2',analysisCase:'deriv',ntCase:'ntecpp',caCase:'caedge',proofCase:'proofreuse',tensorsCase:'tcontract',statsCase:'sbeta',symbolicCase:'ocp',paused:matchMedia('(prefers-reduced-motion: reduce)').matches};
const scales=[80,512,1000,4096], obs=['Remainder mod 97','Bit length','Population (H−1)','Cancel H'];
const challenges={
 sparse:{name:'Sparse parameter space',title:'An index beyond ordinary space',question:'Can I inspect parameters at an index of 2^(2^1000) without creating the entire vector?',id:'Q967',headline:'[7, 2, 3]',description:'The exact projection reads two exceptions and a default value from a vector of extent H + 5, where H = 2^(2^1000).',detail:'Selects the far exception, its following default, then index zero. Native sparse projection, not a dense vector.',stat:['2','explicit exception positions'],scene:'sparse'},
 tensor:{name:'Tensor × radix',title:'Make structure smaller',question:'Can I merge redundant low-rank components and radix classes while preserving a hereditary-sized tensor?',id:'Q959',headline:'2 → 1',description:'Exact CP rank reduction and joint class coalescence; 10 → 4 physical coefficients. A class extent is H = 2^(2^1000).',detail:'Q958 independently confirms the hereditary extent survives coalescence; [2,1,1,1,5,4,10,4] is the complete recorded statistics vector.',stat:['10 → 4','physical coefficients'],scene:'tensor'},
 probability:{name:'Extreme probability',title:'Exact odds, not floating noise',question:'What are the exact odds of 1,001 consecutive fair coin flips all being heads?',id:'Q105',headline:'1 / 2<sup>1001</sup>',description:'A probability far below 10⁻³⁰⁰, returned as a complete exact rational rather than rounding to zero.',detail:'This finite probability illustrates structured powers; the same engine also verified hereditary powers and population observations in demo 01. The branching visual is a schematic, not an enumeration.',stat:['302','denominator decimal digits'],scene:'probability'},
 ca:{name:'Cellular automata',title:'Count impossible-to-enumerate histories',question:'How many valid Rule 30 ancestors fit a hereditary-width, wildcard interior with fixed boundary contexts after two generations?',headline:'2<sup>L−4</sup>',description:'Native exact retained predecessor count with width L = 2^(2^65536), two generations and fixed four-bit contexts.',detail:'This is a constrained finite-cone counting result, not arbitrary Rule 30 forecasting, nor a solution of a conjecture.',stat:['988','governed credits'],scene:'ca',source:E.sources.ca},
 algebra:{name:'Hereditary cancellation',title:'Remove vast shared intermediates',question:'What is (2H + 3) − (2H − 5) for H = 2^(2^4096)?',id:'Q243',headline:'8',description:'Both enormous shared terms cancel exactly. The engine returns 8 without displaying the integers.',detail:'The native and portable fixture agree on the exact result and status. No expanded timing baseline is possible.',stat:['13,741','evaluation credits'],scene:'algebra'}
};
function receipt({title,description,source,expr,actual,question,extra,checkpoint=E.commit}){
 $('receipt').innerHTML='<div><div class="eyebrow">Recorded native evidence</div><h2>'+title+'</h2><p>'+description+'</p><p style="margin-top:8px">Engine checkpoint <code>'+checkpoint.slice(0,12)+'</code> · <a href="evidence.html?v=bibliography1">Methods and source paths ↗</a> · <a href="evidence.html?v=bibliography1#bibliography">Mathematical bibliography ↗</a></p></div><div>'+(expr?'<div class="section-label">Exact qualified request</div><pre class="code">'+esc(expr)+'</pre>':'<div class="section-label">Reproduction source</div><pre class="code">'+esc(source)+'</pre>')+(actual?'<details><summary>Full recorded answer</summary><pre class="code">'+esc(actual)+'</pre></details>':'')+(extra?'<p style="margin-top:8px">'+extra+'</p>':'')+'<div class="row" style="margin-top:10px"><button class="primary" id="copy">Copy request for your AI</button><span id="copied" class="subtle" role="status"></span></div></div>';
 const req='Using the native Numerion engine at https://github.com/lightrock/numerion, read AGENTS.md and use the appropriate governed math operations. '+question+(expr?' Execute this exact calculator expression: '+expr+'.':' Reproduce the evidence fixture '+source+'.')+' Return a compact answer with scope, verification and resource details. Do not expand hereditary-scale intermediates.';
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(req);$('copied').textContent='Copied.'}catch{const t=document.createElement('textarea');t.value=req;t.setAttribute('readonly','');$('receipt').appendChild(t);t.select();$('copied').textContent='Select and copy the request below.'}};
}
function visual(label,title,note,scene){$('viz-legend').hidden=true;$('viz-label').textContent=label;$('viz-title').textContent=title;$('viz-note').textContent=note;setScene(scene);}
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
 if(state.bench==='timing'){
   const a=25652.331,b=651.087, description='Native multiplication of 1,048,588-byte and 524,292-byte integers, earlier eligible route versus the adaptive planner and shared-transform route. The full product was independently checked.';
   $('panel').innerHTML='<div class="eyebrow">AI collaboration</div><h2>More mathematics. Less repeated work.</h2><p>Give the AI native mathematical machinery instead of asking it to perform enormous arithmetic in text.</p>'+buttons([['fold','Repeated factors'],['extract','Compact answer'],['timing','Measured CPU time']],state.bench,'bench')+'<div class="result"><div class="section-label">Measured CPU time reduction</div><div class="big">'+(a/b).toFixed(1)+'×</div><p>'+description+'</p></div>'+bars(a,b,'Earlier route · milliseconds','New route · milliseconds')+'<div class="metrics">'+metric('25.652 s','earlier CPU time')+metric('0.651 s','new CPU time')+'</div><div class="notice">One matched dense workload, not an AI latency benchmark. The hereditary counterpart goes beyond a physical baseline: 2<sup>2<sup>65536</sup></sup> + 2 alternating factors reduce to −1 in two visits.</div><p class="subtle">Compact hereditary expressions and structured results can avoid unnecessary token-heavy expansions. See the compact-answer comparison for actual text-byte measurements.</p>';
   visual('Measured native CPU time','Adaptive multiplication and transform reuse','Schematic of routed computation; bars show measured CPU milliseconds.',{kind:'ai',fold:true});
   receipt({title:'DESIGN-97 · Matched native multiplication',description:description+' A single matched benchmark on the recorded hardware and build. No universal speedup or model-token claim.',source:'evidence/arch-design-97-shared-spectrum/README.md',question:'Reproduce the matched dense multiplication benchmark and compare routes.',extra:'Earlier/new work credits: 34,369,831,094 / 390,070,547. Additional peak memory was used.'});return;
 }
 const fold=state.bench==='fold', [a,b]=fold?W.fold:W.extract;
 const description=fold?'The same 8,001-factor exact product: group equal factors instead of repeatedly multiplying each one.':'The same already-retained 3×3 rational inverse: return the complete structured result instead of querying nine individual entries.';
 const labels=fold?['Ordinary forced fold','Automatic frequency discovery']:['Entry-by-entry extraction','Whole-matrix renderer'];
 $('panel').innerHTML='<div class="eyebrow">AI collaboration</div><h2>More mathematics. Less repeated work.</h2><p>Structure, exactness and concise answers give an AI less arithmetic to reason through and less expanded text to exchange.</p>'+buttons([['fold','Repeated factors'],['extract','Compact answer'],['timing','Measured CPU time']],state.bench,'bench')+'<div class="result"><div class="section-label">Measured engine-work reduction</div><div class="big">'+(a/b).toFixed(1)+'×</div><p>'+description+'</p></div>'+bars(a,b,...labels)+'<div class="metrics">'+metric(fold?'8,001 → 7':'18 → 1',fold?'factors → distinct keys':'extraction calls')+metric(fold?'2<sup>96</sup>':'9',''+(fold?'factors in separate orbit test':'individual entry retirements avoided'))+'</div><div class="notice"><strong>Token economy:</strong> The exact recorded bit-length answer for H = 2<sup>2<sup>4096</sup></sup> is 1234 ASCII bytes. Its mathematically equivalent display formula <code>2^4096+1</code> is 8 bytes (154.25× smaller text). This is a display comparison, not a measured token or latency benchmark.</div><p class="subtle">At the recorded checkpoint: <strong>1,118 exact</strong> and <strong>81 checked enclosures</strong> out of 1,264 native test questions, plus 60 expected refusals and 5 unmapped scopes.</p>';
 visual('Measured computation paths',fold?'8,001 factors → retained frequencies':'Nine entry projections → one structured answer','Node count is schematic; bars show measured governed work.',{kind:'ai',fold});
 receipt({title:fold?'Automatic repeated-factor product':'Structured result extraction',description:description+' The baseline and optimized route return the same mathematical result. '+(fold?'Independent ordinary-fold and modular checks.':'The baseline includes nine retirement calls; initial matrix inversion is excluded in both paths.'),source:fold?E.sources.fold:E.sources.extract,expr:fold?'prod(i,0,8001,mod(mod(i,257),7)+4294967311)':null,question:description+' Compare the full workflow and separately measure any model tokens on your own AI.',extra:'Hereditary counterpart: the verified 2^(2^65536)+2 signed-unit product returns −1 with two orbit visits; no dense comparator is feasible.'});
}
function lab(){
 const c=challenges[state.challenge],r=c.id?F[c.id]:null;
 $('panel').innerHTML='<div class="eyebrow">Your AI research laboratory</div><h2>Ask extraordinary questions.</h2><div class="challenge-grid">'+Object.entries(challenges).map(([k,v])=>'<button class="challenge '+(k===state.challenge?'active':'')+'" aria-pressed="'+(k===state.challenge)+'" data-control="challenge" data-value="'+k+'">'+v.name+'</button>').join('')+'</div><p><strong>'+esc(c.question)+'</strong></p><div class="result"><div class="section-label">Native recorded result</div><div class="big">'+c.headline+'</div><p>'+c.description+'</p></div><div class="metrics">'+metric(c.stat[0],c.stat[1])+metric(r?fmt(r.eval_credits):'2',''+(r?'evaluation credits':'generations in fixture'))+'</div><div class="notice">'+c.detail+'</div><p class="subtle">Copy the exact request below to try the native engine with your own AI environment.</p>';
 visual('Research challenge',c.title,'Geometric schematic of the selected recorded result.',{kind:'lab',challenge:c.scene});
 receipt({title:(r?r.id+' · ':'')+c.name,description:c.detail,source:r?r.evidence:c.source,expr:r?.expression,actual:r?.actual,question:c.question});
}
const placementOptions=[['local','Local / SSD'],['lan','LAN / NAS'],['cluster','Cluster'],['hub','Central hub']];
const placementCopy={
 local:'Verified native local storage, cold process reload and local spool protocols. Records can be copied and independently admitted.',
 lan:'Proposed placement: authorized peers read immutable file extents from shared NAS, rather than relaying entire operands through the AI.',
 cluster:'Proposed placement: independently governed workers receive small task descriptors and resolve authorized immutable references near the data.',
 hub:'Proposed placement: a coordinator distributes scoped tasks and grants; workers return candidate references and verification evidence to be admitted.'
};
function placementBox(){
 return '<div class="section-label">Explore deployment placement</div>'+buttons(placementOptions,state.placement,'placement')+'<div class="notice"><strong>'+(state.placement==='local'?'Native local evidence':'Architecture illustration — not a deployed network')+'</strong><br>'+placementCopy[state.placement]+'</div>';
}
function infraVisual(kind,title,note,details){
 if(state.placement==='local')visual('Native recorded result',title,note,{kind,...details});
 else visual('Proposed deployment · '+placementOptions.find(x=>x[0]===state.placement)[1],title,'Topology schematic only. Figures describe the selected local native fixture.',{kind:'topology',placement:state.placement,resource:kind});
 const labels=state.placement!=='local'?['Coordinator / task origin','Worker / validation','Immutable artifact']:kind==='files'?['Physical data','Retained structure','Exact observation']:kind==='compress'?['Source bytes','Reversible structure','Verified frame']:['Disk / cold acquisition','Resident resource','Reusable exact answer'];
 $('viz-legend').innerHTML=labels.map((t,i)=>'<span><i class="dot d'+i+'"></i>'+t+'</span>').join('');$('viz-legend').hidden=false;
}
function evidenceBars(rows){
 const max=Math.max(...rows.map(x=>x[1]));
 return rows.map(([name,n,isWinner])=>'<div class="barrow '+(isWinner?'green':'')+'"><span>'+esc(name)+'</span><strong>'+fmt(n)+'</strong><div class="bar"><i style="width:'+100*n/max+'%"></i></div></div>').join('');
}
function files(){
 const k=state.fileCase,d=I.file[k];let body,title,note,desc,question;
 if(k==='huge'){
  title='Real files × virtual petabytes';note='Two physical inputs, bounded native workspace, a virtual radicand and a small exact answer.';
  desc='Two real input files (898 MB and 240 MB) were imported as exact integers through governed file snapshots. The root/mixed arithmetic/modular-power chain used a structured 52.576 PB virtual radicand; the final exact remainder is 21.';
  question='Run the native astronomical_values example on its original reproducible inputs and verify the exact remainder. Report actual snapshot I/O, governed RAM and host timing separately.';
  body='<div class="result"><div class="section-label">Exact final remainder</div><div class="big">'+d.result+'</div><p>1.138 GB of actual input files + 52.576 PB virtual radicand, never expanded as a dense operand.</p></div><div class="metrics">'+metric(fmt(d.peakAccountedBytes)+' B','peak engine-accounted RAM')+metric(d.seconds.toFixed(3)+' s','historical median elapsed time')+metric('1.138 GB','immutable disk snapshots')+metric('52.576 PB','virtual radicand extent')+'</div><p class="subtle">Actual input still occupies disk; accounted RAM excludes OS cache and is not process RSS. The fixture is a supported structured mathematical reduction, not arbitrary petabyte I/O.</p>';
 }else if(k==='tiles'){
  title='Governed bulk I/O';note='Illustrative physical tiles. Counts show real native calls per direction.';
  desc='The same 134,217,731-byte immutable snapshot was imported using 4 KiB or 64 KiB scratch tiles. Each route copied every byte, including the odd final tile. Native tests include source mutation, injected failure, cancellation and rollback.';
  question='Reproduce the native ARCH-CLOSURE-37 snapshot fixture at the small and bulk RAM grants. Compare physical calls, credits and peak accounted RAM.';
  body='<div class="result"><div class="section-label">Physical transfer-call reduction</div><div class="big">'+(d.smallCalls/d.bulkCalls).toFixed(2)+'×</div><p>Same 128 MiB + 3 byte input, ordinary snapshot; less transfer-call overhead at higher scratch RAM.</p></div>'+evidenceBars([['4 KiB · calls each direction',d.smallCalls,false],['64 KiB · calls each direction',d.bulkCalls,true]])+'<div class="metrics">'+metric(fmt(d.smallPeak)+' B','small-tile peak RAM')+metric(fmt(d.bulkPeak)+' B','bulk-tile peak RAM')+'</div><p class="subtle">Matched ordinary work: '+fmt(d.credits)+' credits in both cases. Fewer calls are not a measured elapsed-time ratio.</p>';
 }else{
  title='Save an impossible-sized number';note='A compact record is reopened by a fresh native process.';
  desc='Native real-workload evidence saved a session containing an exact retained value 2^(2^1000) in 2,685 on-disk bytes. The original and reopened processes agreed on the tower residue; the original mixed-product residue also matched an independent oracle.';
  question='Reproduce the hereditary_saved_calculation case in the native real-workload suite, save, exit, then cold reopen and verify the tower residue; also independently verify the initial mixed-product residue.';
  body='<div class="result"><div class="section-label">Total saved session bytes</div><div class="big">'+fmt(d.savedBytes)+' B</div><p>Retained H = 2<sup>2<sup>'+d.exponent+'</sup></sup>. Logical width: 2<sup>'+d.exponent+'</sup> + 1 bits.</p></div><div class="metrics">'+metric(fmt(d.residue),'verified residue')+metric(fmt(d.mixedResidue),'verified mixed-product residue')+'</div><p class="subtle">A supported compact representation, not a dense file with trillions of zero blocks. Reload and complete supported observations without expanding H.</p>';
 }
 $('panel').innerHTML='<div class="eyebrow">Native file I/O</div><h2>Work beyond available RAM.</h2><p>Files become governed mathematical values. Select just what the operation needs, retain immutable snapshots, save results and reopen them later.</p>'+buttons([['huge','Petabyte virtual operand'],['tiles','Bulk I/O'],['durable','Hereditary save/reopen']],k,'fileCase')+body+placementBox();
 infraVisual('files',title,note,{case:k});receipt({title,description:desc,source:d.source,question,checkpoint:I.checkpoint,extra:'Sharing design: immutable extents, exact representation identity, scoped access and independent admission. '+esc(placementCopy[state.placement])});
}
function compress(){
 const k=state.codecCase,d=I.codec[k];let title,reason,rows,headline,label;
 if(k==='reloc'){
  title='Executable relocation records';reason='Actual ls .rela.plt section. Automatic stride-24 delta2 layout selection improves the complete frame from 281 to 111 bytes, with independent inversion and checksums.';rows=[['Original section',d.inputBytes,false],['Direct complete frame',d.direct,false],['Selected complete frame',d.winner,true]];headline=(d.direct/d.winner).toFixed(2)+'×';label='smaller than direct encoding';
 }else if(k==='tensor'){
  title='Radix and tensor cooperate';reason='Independent 32 KiB interleaved tensor fixture. The complete two-way radix/tensor NMX1 frame beats both the direct NLC1 incumbent and earlier 463-byte tree frame. Native and portable exact replay agree.';rows=[['Original bytes',d.inputBytes,false],['Direct NLC1',d.direct,false],['Prior tensor tree',d.prior,false],['Selected NMX1',d.winner,true]];headline=(d.inputBytes/d.winner).toFixed(1)+'×';label='original bytes / complete selected frame';
 }else if(k==='binary'){
  title='Real whole-file lossless comparison';reason='Actual ls executable: all three Numerion modes reconstruct every byte, but layout/segment search does not improve the selected direct frame. XZ default is smaller on this fixture.';rows=[['Original file',d.inputBytes,false],['zlib level 9',d.zlib,false],['XZ default',d.xz,true],['Numerion selected',d.winner,false]];headline=fmt(d.winner)+' B';label='complete Numerion frame';
 }else{
  title='Know when compression loses';reason='Actual already-compressed Adobe Dingbats gzip input. Raw fallback is selected rather than claiming compression. The frame adds 36 bytes of overhead.';rows=[['Original gzip file',d.inputBytes,false],['Selected raw frame',d.winner,true]];headline='Raw fallback';label='complete framing includes overhead';
 }
 $('panel').innerHTML='<div class="eyebrow">Native lossless data compression</div><h2>Discover structure. Keep every bit.</h2><p>Numerion compares admissible representations, including radix layouts, reversible predictors, tensor structure and raw fallback. Selected results must replay exactly.</p>'+buttons([['tensor','Radix × tensor'],['reloc','ELF records'],['binary','Whole executable'],['fallback','Incompressible input']],k,'codecCase')+'<div class="result"><div class="section-label">'+label+'</div><div class="big">'+headline+'</div><p>'+reason+'</p></div>'+evidenceBars(rows)+'<div class="notice"><strong>Hereditary scale:</strong> structured mathematical values can be retained without expansion. Physical byte-codec search is bounded by actual admitted data, layout grammar, work and memory. These are finite verified files/fixtures, not arbitrary hereditary-length file compression.</div>'+placementBox();
 infraVisual('compress',title,'Schematic geometry; complete recorded byte counts are in the comparison.',{case:k,ratio:d.winner/d.inputBytes});receipt({title,description:reason,source:d.source,question:'Reproduce the listed native codec fixture. Compare complete wire costs, search credits and byte-exact inverse replay; do not assume a filter helps every file.',checkpoint:I.checkpoint,extra:'Compacted immutable frames are designed to move independently of task descriptions. '+esc(placementCopy[state.placement])});
}
function share(){
 const k=state.lookupCase,d=I.lookup[k];let title,desc,body,question;
 if(k==='resident'){
  title='Turbo lookup: acquire once, reuse';desc='ARCH-COMMON-03 bound a 655,360-byte modular16 table to an ordinary immutable native Value Object. One physical import read, then 28 modular calculations with zero physical reads, including after closing the source file. The engine verifies sufficient periods before use.';
  question='Reproduce the native resident modular16 adapter test with a verified table and compare unseeded versus resident-seed work for base 2, modulus 65533, exponent 2^80.';
  body='<div class="result"><div class="section-label">Physical reads after import</div><div class="big">'+d.subsequentReads+'</div><p>28 modular calculations on an admitted resident table. One physical read to import '+fmt(d.bytes)+' bytes.</p></div>'+evidenceBars([['No seed · evaluation credits',d.unseeded,false],['Resident seed · evaluation credits',d.resident,true]])+'<p class="subtle">Import cost excluded; one fixture, not wall-clock speedup. Native row generators and optional seed admission avoid mandatory all-table allocation.</p>';
 }else if(k==='durable'){
  title='Generate, checkpoint, reopen';desc='The native opt-in durable demand adapter for finite lookup rows checks exact key/schema. Cold missing rows are generated and persisted; an independent process verifies typed evidence before reuse. RAM hits skip disk.';
  question='Reproduce the EN-PASSANT-LOOKUP-03 odd-SPF key 4091*4093 with cold generation, cold reopen, warm demand and checksum-valid corruption controls.';
  body='<div class="result"><div class="section-label">Same-process lookup work</div><div class="big">'+d.warm+' credits</div><p>Exact recorded odd-SPF lookup (4091 × 4093), through an authorized common Value Object store.</p></div>'+evidenceBars([['Generate + persist',d.generate,false],['Fresh process · demand + verify',d.cold,false],['Same-process demand',d.warm,true]])+'<p class="subtle">Cold admission can cost more than regenerating cheap rows. Credits are native work units, not timings.</p>';
 }else if(k==='hereditary'){
  title='A reusable hereditary histogram';desc='An exact clipped [6,10,15] sequence at T=2^(2^65536) yields counts T,T+1,T. A 2,698-byte record is written and independently reloaded; the loaded pair product has residue 10 mod 257.';
  question='Reproduce DESIGN-129 native durable sequence histogram producer/consumer; verify counts, valuations and product residue independently.';
  body='<div class="result"><div class="section-label">Complete portable saved record</div><div class="big">'+fmt(d.bytes)+' B</div><p>Three exact counts over a sequence at T = 2<sup>2<sup>65536</sup></sup>, retained without materializing the logical sequence.</p></div><div class="metrics">'+metric(fmt(d.load),'cold load credits')+metric(fmt(d.product),'loaded product credits')+metric(fmt(d.direct),'direct sequence product credits')+metric(d.residue,'exact residue mod 257')+'</div><p class="subtle">Cold load and product are separate work measurements. Not a claim of automatic cross-machine cache hits.</p>';
 }else{
  title='Local-first coordinator';desc='DURABLE-TASK-06 tested a native local POSIX coordinator, typed durable tasks, speculative private spools, simulated shared-backing loss/reappearance, cold processes, fenced state adoption and cumulative resource grants.';
  question='Reproduce the native DURABLE-TASK-06 durable spool and task gates. Verify loss/reappearance, cold restart, refusal, grants, and fenced reconciliation; distinguish local results from LAN deployment.';
  body='<div class="result"><div class="section-label">Recorded local native gates</div><div class="big">'+fmt(d.spoolChecks+d.taskChecks)+' checks</div><p>Durable spool and durable task checks in the local-first coordinator candidate.</p></div><div class="metrics">'+metric(fmt(d.spoolChecks),'spool checks')+metric(fmt(d.taskChecks),'task checks')+'</div><div class="notice">Local recovery and coordination tested. Actual remote mounts, multi-host authority, networking, and production distributed scheduling are not certified.</div>';
 }
 $('panel').innerHTML='<div class="eyebrow">Shared mathematical infrastructure</div><h2>Learn once. Reuse intelligently.</h2><p>Generate tables on demand, retain verified results, checkpoint expensive mathematical knowledge and reopen it under governed ownership.</p>'+buttons([['resident','Resident turbo table'],['durable','Durable lookup'],['hereditary','Hereditary record'],['spool','Local coordinator']],k,'lookupCase')+body+placementBox()+'<p class="subtle">A common dependency model connects file objects, encoded bytes, proof records, tables and task descriptors; LAN and cluster placement is an architectural direction, not a live demo.</p>';
 infraVisual('share',title,'Schematic data flow: approved recorded results, not live remote workers.',{case:k});receipt({title,description:desc,source:d.source,question,checkpoint:I.checkpoint,extra:'Network topology contract: '+esc(I.architecture)+'. '+esc(placementCopy[state.placement])});
}

const researchNotes={
 ntfactor:'Retained prime-exponent tree · no expansion',ntmod:'97 residue classes · the exact selected residue',ecpp:'Prime descent and independent verification · schematic links',ecppwide:'12-link and 18-link certificate paths · node positions schematic',ecm:'Shared baby/giant scalar schedules · curve schematic',sea:'248 affine points enumerated independently, plus the point at infinity (gold)',cmtower:'Relative extension and shared class invariant roots · dependency schematic',frontier:'Bounded candidate paths stop without a certificate',caedge:'Actual 64 bits, earliest bit first, in a wrapped 8×8 strip; moving-edge cone schematic',carings:'Actual recorded 9- and 13-cell future states (bit 0 first)',catile:'Actual motifs 7, 25, 14 shown as repeated five-bit tiles; spacing schematic',caaffine:'GF(2) shift/XOR dependencies · sixteen affine tables',caanchor:'Overlapping context graph · wildcard hereditary interior (not enumeration)',capivot:'Two triangular causal cones · independent extreme-left pivots',catransfer:'Constraint paths coalesced into a weighted transfer power',cafrontier:'Fixed-distance edge versus increasing center-column distance · schematic',proofroute:'Bounded directed implication graph · selected three-edge path',proofguard:'Untrusted record → independently checked claim → admitted owner',proofreuse:'Shared verified premise bypasses repeated derivation',proofhereditary:'Retained hereditary subject → indexed proof → exact replay',proofmarkov:'Two-state exact transition matrix and retained time',proofdag:'Selected proof owners share a diamond-shaped dependency graph',prooflogic:'Guarded implications with separate premise and conclusion',proofeconomics:'Choose the cheaper admissible route, even when an archive exists'
};
function researchComparison(d){
 if(!d)return '';
 let max=Math.max(d.before,d.after);
 return '<div class="research-compare"><div class="section-label">Matched native measurement · '+esc(d.unit)+'</div><div class="barrow"><span>'+esc(d.a)+'</span><strong>'+fmt(d.before)+'</strong><div class="bar"><i style="width:'+100*d.before/max+'%"></i></div></div><div class="barrow green"><span>'+esc(d.b)+'</span><strong>'+fmt(d.after)+'</strong><div class="bar"><i style="width:'+100*d.after/max+'%"></i></div></div></div>';
}

const frontierNotes={
 tcontract:'Retained multiplicities and weighted factor contraction · hereditary extent schematic',tcoalesce:'Ten physical coefficients reduce to four; contiguous class extent remains',tmerge:'Nonadjacent radix classes merge with retained weighted sums',torder:'Finite closed-label order search and selected Pareto path · topology schematic',tlook:'Exact slot quotes 17 → 18 → 16 · two-step structural rewrite',tspectral:'Weighted cut and shared-label incidence · hereditary slack normalized',ttree:'Nine physical leaves regrouped into a compressed tree · topology schematic',tportfolio:'Two actual nondominated byte/inverse-work choices · normalized visual axes',tlearn:'Bounded proposal tournament · winning encodings independently replayed',sbeta:'Beta(2,1) density and symbolic hereditary tail coordinate · not to scale',smle:'Equal hereditary counts, equal normalized probabilities',smoment:'Illustrative normalized fractional-shape density and hereditary moment boundary',srare:'Repeated independent binary choices and tiny exact event (not enumeration)',shyper:'Independently plotted finite hypergeometric weights · selected k=2',sbayes:'Prior and posterior beta density shapes · exact posterior in result',sconfidence:'Monotone CDF inversion and two endpoint brackets · not numerical endpoints',sconvolve:'Independent normalized finite convolution shape for matched coefficient vectors',sfisher:'Actual 2×2 contingency counts; fixed-margin probability identity',sreg:'Actual response, fit and residual points for finite weighted ridge fixture',smarkov:'Two-state transition geometry and exact stationary proportions',sproof:'Raw typed witness → deferred queue → independent verification → admitted theorem',
 oderiv:'Retained exponent and coefficient of sparse monomial derivative · scale schematic',olp:'Normalized feasible interval with certified hereditary endpoint · not to scale',ocp:'Actual normalized loss levels 4, 1, 0 and exact one-coordinate steps',osparse:'Hereditary indexed parameter space · two explicit bindings',ocomplex:'Gaussian unit cycle and exact selected −i',oradical:'Selected radical expressions and independent equality certificate',ojet:'Local implicit-root geometry · branches schematic',ononlinear:'Feasible box contraction and matching lower/upper optimum · illustrative coordinates',oproof:'Primal and dual exact objective agreement → independently admitted theorem'
};

const bibliographyNotes={
 proof:'Numerion can project a partial bibliography directly from admitted proof dependencies. A native retained-congruence observation after source retirement recorded congruence arithmetic, certified residue reuse and result-bound certificate inheritance; proof references survive supported knowledge reuse.',
 tensors:'Canonical rule references can identify the mathematical methods behind supported calculations, separate from considered or losing search routes. See the engine’s actual-path bibliography and proof-provenance examples.',
 stats:'Bibliography and proof witnesses can accompany exact inference; supported cross-domain theorems union the references of independently admitted premises without recalculating them.',
 symbolic:'A native hereditary calculus exercise preserved a Hermite witness bibliography and independently cold-replayed a derived modulus-30 theorem with its CRT reference. Provenance follows supported proof dependencies, not merely the final formula.'
};
function bibliographyNote(domain){
 const note=bibliographyNotes[domain];
 return note?'<div class="math-lemma"><div class="section-label">Mathematical bibliography &amp; provenance</div><p>'+esc(note)+' <a href="evidence.html?v=bibliography1#bibliography">Recorded examples and scope ↗</a></p></div>':'';
}
function mathDomain(domain){
 const frontier=!!X.domains[domain],research=!!R.domains[domain],d=X.domains[domain]||R.domains[domain]||M.domains[domain],field=domain+'Case',c=d.cases.find(x=>x.key===state[field])||d.cases[0];
 const mark=c.scale.startsWith('Hereditary')?'Hereditary scale':'Exact & certified';
 const answer=esc(c.result);
 $('panel').innerHTML='<div class="eyebrow">'+mark+' · mathematical domains</div><h2>'+esc(d.name)+'</h2><p>'+esc(d.intro)+'</p><div class="section-label">Explore a mathematical capability</div><div class="math-choices">'+d.cases.map(x=>'<button data-control="'+field+'" data-value="'+x.key+'" class="'+(x.key===c.key?'active':'')+'" aria-pressed="'+(x.key===c.key)+'">'+esc(x.label)+'</button>').join('')+'</div><div class="result math-result"><div class="section-label">Native recorded result</div><div class="math-formula">'+esc(c.formula)+'</div><div class="big'+(c.result.length>25?' long-answer':'')+'">'+answer+'</div><p>'+esc(c.detail)+'</p></div>'+researchComparison(c.comparison)+(c.lemma?'<div class="math-lemma"><div class="section-label">Lemma &amp; theorem machinery</div><p>'+esc(c.lemma)+'</p></div>':'')+'<div class="notice">'+esc(c.scope)+'</div>'+bibliographyNote(domain);
 const notes={cancel:'Nested retained factors · cancellation · exact equality',fraction:'Common denominator · rational sum',mod:'Residue classes · selected finite observation',prime:'Prime decision versus composite decision (schematic)',padic:'Prime-local digit tree · seven lifting stages · normalized unit',complex:'Exact unit-circle relation · angles illustrative',count:'Selection lattice · count, not enumeration',poly:'Coefficient convolution · illustrative curve',gf2:'Six nonzero coefficient locations · four-bit observation (spacing schematic)',root:'Magnified certified bracket · root-count proof, not a sampled plot',field:'Quotient field · basis and algebraic relation',matrix:'Rational coefficient matrix · exact solution',matrixcycle:'Cyclic quarter-turn powers · cancellation of full orbits',tensor:'Compressed contraction · primal and reverse gradient',deriv:'Normalized line and tangent · hereditary slope is retained, not plotted to scale',taylor:'Illustrative Taylor components · exact coefficients in answer',integral:'Illustrative x⁴ curve and integration area',transcendental:'Exact cancellation · certified exponential and real power',ode:'Equilibrium solution y(t)=1 · time axis not to scale',wave:'Illustrative polynomial wave solution · hereditary time retained',special:'Illustrative beta/gamma function families · certified width in answer',moment:'Normalized moment integrand · hereditary boundary layer schematic',stats:'Illustrative prior and posterior beta density shapes',opt:'Schematic loss surface · gradient and Hessian-vector'};
 visual(frontier?'Exact mathematical structure':research?'Research mathematics':'Mathematical structure',c.title,'WebGL illustration: '+(frontierNotes[c.scene]||researchNotes[c.scene]||notes[c.scene])+'.',{kind:frontier?'frontier':research?'research':'math',mode:c.scene});
 receipt({title:esc(c.title),description:esc(c.detail),source:c.source,expr:c.expr,actual:c.actual,question:c.question,extra:'Evidence: '+esc(c.source)+'. '+esc(c.scope)+(c.lemma?' <br><strong>Proof basis:</strong> '+esc(c.lemma):''),checkpoint:frontier?X.checkpoint:research?R.checkpoint:M.checkpoint});
}
function numbers(){mathDomain('numbers')}function algebra(){mathDomain('algebra')}function analysis(){mathDomain('analysis')}

function nt(){mathDomain('nt')}function ca(){mathDomain('ca')}function proof(){mathDomain('proof')}
function tensors(){mathDomain('tensors')}function stats(){mathDomain('stats')}function symbolic(){mathDomain('symbolic')}
function update(){document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===state.tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});({scale,ai,lab,files,compress,share,numbers,algebra,analysis,nt,ca,proof,tensors,stats,symbolic}[state.tab])();}
function hash(){let t=location.hash.slice(1);state.tab=['scale','ai','lab','files','compress','share','numbers','algebra','analysis','nt','ca','proof','tensors','stats','symbolic'].includes(t)?t:'scale';update();}
window.addEventListener('hashchange',hash);
$('panel').addEventListener('click',ev=>{let b=ev.target.closest('[data-control]');if(!b)return;let k=b.dataset.control;state[k]=['obs','scale'].includes(k)?Number(b.dataset.value):b.dataset.value;update();let next=$('panel').querySelector('[data-control="'+k+'"][data-value="'+b.dataset.value+'"]');next?.focus({preventScroll:true});});
// WebGL renders bounded schematic geometry. All math and benchmark values above
// are recorded native results, never derived from the animated geometry.
const canvas=$('universe'), gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
let points=[],lines=[],scene={kind:'scale',level:2,obs:0},angle=.24,tilt=.23,last=0,dirty=true,drag=null,anim=0,lost=false;
const cyan=[.34,.88,1],mint=[.48,1,.74],gold=[1,.62,.28],blue=[.27,.44,.76],violet=[.61,.45,1],muted=[.22,.38,.59];
const tau=2*Math.PI;
function point(p,c,s=7,a=1){points.push(...p,...c,a,s)}
function line(a,b,c,opacity=.56){lines.push(...a,...c,opacity,1,...b,...c,opacity,1)}
function mix(a,b,t){return a.map((v,i)=>v*(1-t)+b[i]*t)}
function ring(r,y,c,n=100,opacity=.3,phase=0){for(let i=0;i<n;i++){let a=tau*i/n+phase,b=tau*(i+1)/n+phase;line([r*Math.cos(a),y,r*Math.sin(a)],[r*Math.cos(b),y,r*Math.sin(b)],c,opacity)}}
function cube(x,y,z,s,c,opacity=.5){let v=[];for(let i=0;i<8;i++)v.push([x+(i&1?1:-1)*s,y+(i&2?1:-1)*s,z+(i&4?1:-1)*s]);for(let i=0;i<8;i++)for(let j=0;j<3;j++)if(!(i&(1<<j)))line(v[i],v[i|(1<<j)],c,opacity);return v;}
function netNode(p,c,s){point(p,c,s*1.4,.9);point(p,c,s*.5,1)}
function stars(){let seed=24681357;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);for(let i=0;i<460;i++)point([(rand()-.5)*10,(rand()-.5)*7,(rand()-.5)*9],i%9===0?cyan:blue,.7+rand()*1.9,.16+rand()*.35)}
function scaffold(){for(let j=-4;j<=4;j++){line([j*.42,-1.48,-1.9],[j*.42,-1.48,1.9],muted,.22);line([-1.9,-1.48,j*.42],[1.9,-1.48,j*.42],muted,.22)}ring(2,-1.48,blue,100,.4);}

function diskStack(x,y,z,c,n=4){
 for(let k=0;k<n;k++){
  const yy=y+(k-(n-1)/2)*.145;
  for(let j=0;j<48;j++){let a=tau*j/48,b=tau*(j+1)/48;const p=[x+.36*Math.cos(a),yy,z+.36*Math.sin(a)],q=[x+.36*Math.cos(b),yy,z+.36*Math.sin(b)];line(p,q,c,.65);if(j%8===0)point(p,c,3.8,.95);}
  if(k===0||k===n-1)line([x-.36,yy,z],[x+.36,yy,z],c,.45);
 }
 netNode([x,y,z],c,9);
}
function stream(a,b,c,n=7){line(a,b,c,.69);for(let i=1;i<=n;i++)point(mix(a,b,i/(n+1)),c,5.5,.9)}

function axes(){
 for(let i=-4;i<=4;i++){line([i*.48,-1.3,0],[i*.48,1.4,0],muted,.2);line([-2,i*.32,0],[2,i*.32,0],muted,.2)}
 line([-2.15,0,0],[2.15,0,0],cyan,.65);line([0,-1.4,0],[0,1.5,0],cyan,.65);
}
function curve(fn,c,n=100){let last;for(let j=0;j<=n;j++){let t=j/n,p=fn(t);if(last)line(last,p,c,.88);if(j%10===0)point(p,c,3.5,.8);last=p}}
function mathGeometry(k){
 if(k==='cancel'||k==='transcendental'){
  for(let side of [-1,1]){for(let i=0;i<6;i++)cube(side*1.26,0,0,.12+i*.105,side===-1?gold:cyan,.55);stream([side*1.26,0,0],[0,.25,0],side===-1?gold:cyan,8)}
  ring(.44,.25,mint,80,.8);netNode([0,.25,0],mint,24);
  if(k==='transcendental'){curve(t=>[t*1.75-.85,-1.12+Math.exp(t)*.22,.45],mint);stream([0,-.12,0],[.7,-.58,.45],gold,4)}
 }else if(k==='fraction'){
  for(let block=0;block<3;block++){let x=(block-1)*1.4,y=.45;for(let i=0;i<36;i++){let a=tau*i/36,b=tau*(i+1)/36;let c=i<[21,10,31][block]?mint:blue;let p=[x+.48*Math.cos(a),y+.48*Math.sin(a),0],q=[x+.48*Math.cos(b),y+.48*Math.sin(b),0];line(p,q,c,.96);line([x,y,0],p,c,.45);point(p,c,3)}netNode([x,y,0],mint,7)}
  stream([-1.4,-.5,0],[1.4,-.5,0],cyan,11);
 }else if(k==='prime'){
 for(let side of [-1,1]){let x=side*1.1,c=side===-1?mint:gold;for(let j=0;j<64;j++){let a=tau*j/64,b=tau*(j+1)/64;line([x+.64*Math.cos(a),.64*Math.sin(a),0],[x+.64*Math.cos(b),.64*Math.sin(b),0],c,.75)}netNode([x,0,0],c,19);if(side===1)for(let j=0;j<3;j++){let a=tau*j/3,p=[x+.46*Math.cos(a),.46*Math.sin(a),0];stream([x,0,0],p,gold,4);netNode(p,gold,7)}}
 }else if(k==='mod'||k==='complex'||k==='matrixcycle'){
  let n=k==='mod'?97:k==='matrixcycle'?4:72;
  for(let j=0;j<n;j++){let a=tau*j/n,b=tau*(j+1)/n,c=k==='mod'&&j===61?mint:cyan,p=[1.32*Math.cos(a),1.32*Math.sin(a),0],q=[1.32*Math.cos(b),1.32*Math.sin(b),0];line(p,q,c,.65);point(p,c,(j===61&&k==='mod')||n===4?12:3.5,.9);if(n===4||j%12===0)line([0,0,0],p,blue,.35)}
  const a=k==='mod'?61*tau/97:k==='complex'?.26:0;let p=[1.32*Math.cos(a),1.32*Math.sin(a),0];stream([0,0,0],p,mint,6);netNode(p,mint,18);
  if(k==='complex'){line([0,0,0],[p[0],-p[1],0],gold,.8);line([p[0],p[1],0],[p[0],-p[1],0],gold,.6)}
  if(k==='matrixcycle')for(let i=0;i<4;i++)line([0,0,0],[1.32*Math.cos(tau*i/4),1.32*Math.sin(tau*i/4),0],mint,.8);
 }else if(k==='padic'||k==='count'){
  let n=k==='padic'?7:6,root=[0,1.28,0],prev=[root];netNode(root,gold,14);
  for(let depth=1;depth<=n;depth++){let next=[],r=.17+depth*.22,y=1.25-depth*(2.5/n),nodes=k==='padic'?7*depth:depth+1;
   for(let j=0;j<nodes;j++){let a=tau*j/nodes+depth*.12,p=k==='padic'?[r*Math.cos(a),y,r*Math.sin(a)]:[(j-depth/2)*.45,y,0],par=prev[Math.min(prev.length-1,Math.floor(j*prev.length/nodes))],c=j===0?mint:blue;line(par,p,c,j===0?.9:.22);point(p,j===0?mint:cyan,j===0?9:4,.86);next.push(p);if(k==='count'&&j&&j-1<prev.length)line(prev[j-1],p,cyan,.32)}
   if(k==='padic')ring(r,y,cyan,80,.28);prev=next;
  }
 }else if(k==='gf2'){
  scaffold();for(let g=0;g<3;g++){let x=(g-1)*1.55;for(let b=0;b<2;b++){let p=[x+(b-.5)*.28,.78,0];cube(...p,.1,mint,.85);netNode(p,mint,11);line(p,[x,-.1,0],blue,.5)}}
  for(let i=0;i<4;i++){let p=[(i-1.5)*.32,-.55,0],c=i<3?mint:blue;cube(...p,.13,c,.85);netNode(p,c,i<3?15:5)}
  stream([0,.52,0],[0,-.34,0],gold,5);line([-1.9,.25,0],[1.9,.25,0],cyan,.5);
 }else if(k==='matrix'||k==='field'||k==='tensor'){
  scaffold();for(let i=0;i<3;i++)for(let j=0;j<3;j++){let p=[(i-1)*.65,(j-1)*.65,.05];cube(...p,.23,(i===j?mint:cyan),.52);netNode(p,i===j?mint:blue,5+((i+j)%3)*3)}
  for(let d of [-1,1]){let p=[d*1.52,.56,.45];cube(...p,.25,d===1?mint:gold,.75);netNode(p,d===1?mint:gold,15);for(let j=0;j<3;j++)stream(p,[d*.66,(j-1)*.65,.05],d===1?mint:gold,4)}
  if(k==='tensor')for(let a=0;a<3;a++)cube(0,0,-.65+a*.65,.67,cyan,.3);
 }else if(k==='opt'){
  scaffold();const f=(x,z)=>.56*x*x+.42*z*z-1.25;for(let i=-8;i<=8;i++){let x=i*.17;curve(t=>{let z=(t-.5)*2.7;return [x,f(x,z),z]},blue,50);let z=i*.17;curve(t=>{let x=(t-.5)*2.7;return[x,f(x,z),z]},cyan,50)}
  curve(t=>{let x=1.15*(1-t),z=.9*(1-t);return[x,f(x,z)+.035,z]},gold,40);netNode([0,-1.25,0],mint,19);
 }else if(k==='root'){
  axes();line([-1.52,-.55,0],[-1.52,.72,0],gold,.9);line([1.52,-.55,0],[1.52,.72,0],gold,.9);
  for(let i=0;i<14;i++){let x=-1.52+3.04*i/13;line([x,-.5,0],[x,.57,0],blue,.15)}
  line([-1.52,-.72,0],[1.52,-.72,0],mint,.95);netNode([0,0,0],mint,24);
 }else{
  axes();
  if(k==='poly'){curve(t=>{let x=t*2-1;return[x*1.8,(3+5*x+7*x*x-3*x*x*x)/8-.45,0]},mint);for(let j=0;j<4;j++){let x=-1.5+j*.96,h=[3,5,7,-3][j]/7;line([x,0,.4],[x,h,.4],gold,.7);point([x,h,.4],gold,8)}}
  else if(k==='deriv'){curve(t=>[(t-.5)*3.4,(t-.5)*2.4,0],mint);line([-.9,-.63,.18],[.9,.63,.18],gold,.95);netNode([0,0,0],mint,18)}
  else if(k==='taylor'){curve(t=>{let x=(t-.5)*2;return[x*1.7,Math.exp(Math.sin(x))*.95-1.0,0]},mint);curve(t=>{let x=(t-.5)*2;return[x*1.7,(1+x+x*x/2-x**4/8)*.95-1.0,.15]},gold)}
  else if(k==='integral'||k==='moment'){let power=k==='integral'?4:30;for(let i=0;i<=80;i++){let t=i/80,x=t*2-1,y=t**power*1.65;line([x,-.66,0],[x,y-.66,0],mint,.38);if(i%8===0)point([x,y-.66,0],mint,5)}curve(t=>[t*2-1,t**power*1.65-.66,0],mint)}
  else if(k==='wave'){for(let j=0;j<7;j++){let z=(j-3)*.29;curve(t=>[(t-.5)*3.4,(t-.5)*1.2+z*.6,z],j===6?mint:cyan); }netNode([0,0,0],gold,12)}
  else if(k==='ode'){for(let i=0;i<9;i++){let y=-.9+i*.25;line([-1.8,y,0],[1.8,y,0],blue,.15)}curve(t=>[3.6*t-1.8,.56,0],mint);netNode([-1.8,.56,0],gold,11);netNode([1.8,.56,0],mint,15)}
  else if(k==='special'){curve(t=>{let x=.05+.9*t;return[(t-.5)*3.3,.37/(Math.sqrt(x*(1-x)))-.95,0]},mint);curve(t=>{let x=.13+3*t;return[(t-.5)*3.3,.69*Math.exp(-x)/Math.sqrt(x)-.65,.15]},gold)}
  else if(k==='stats'){curve(t=>[(t-.5)*3.3,8*t*(1-t)**2-.6,0],gold);curve(t=>[(t-.5)*3.3,1000*t**9*(1-t)**4-.6,.15],mint)}
 }
}

// Visual coordinates are bounded. Exact finite bits are taken from the recorded
// fixture, and the curve plot enumerates only the stated 257-element field.
function researchGeometry(k){
 function bitCell(x,y,z,on,size=.09){let c=on?mint:blue;cube(x,y,z,size,c,on?.9:.3);if(on)netNode([x,y,z],mint,7);}
 function path(ps,c=cyan){for(let i=0;i<ps.length;i++){if(i)stream(ps[i-1],ps[i],c,3);netNode(ps[i],i===ps.length-1?mint:c,i===ps.length-1?16:9);}}
 if(k==='ntfactor'){
  scaffold();const p=[0,1.15,0];netNode(p,gold,20);for(let j of [-1,1]){let q=[j*1.05,.38,0];stream(p,q,cyan,9);netNode(q,mint,19);for(let i=0;i<5;i++)cube(q[0],-.48,0,.12+i*.11,j===-1?cyan:violet,.65);stream(q,[q[0],-.48,0],mint,6);ring(.6,-.95,j===-1?cyan:violet,100,.45);}
 }else if(k==='ntmod'){
  mathGeometry('mod');
 }else if(k==='ecpp'||k==='ecppwide'){
  scaffold();for(let lane=0;lane<(k==='ecppwide'?2:1);lane++){
   let n=k==='ecppwide'?[12,18][lane]:2,z=k==='ecppwide'?(lane-.5)*1.4:0,ps=[];
   for(let j=0;j<=n;j++){let t=j/n,a=t*tau*1.7,r=.88*(1-t)+.13;let q=[Math.cos(a)*r,-1.2+2.4*(1-t),z+Math.sin(a)*r*.65];ps.push(q);cube(...q,.06+.12*(1-t),j===n?mint:cyan,.65);point(q,j===n?mint:gold,5+j/n*3,.95)}
   path(ps,lane?mint:cyan);let end=ps[ps.length-1];ring(.28,end[1],mint,80,.7);
  }
 }else if(k==='sea'){
  // Independent direct enumeration of E over F_257; the count matches native evidence (248 affine + infinity).
  for(let i=0;i<=8;i++){let q=(i-4)*.38;line([q,-1.25,0],[q,1.25,0],muted,.23);line([-1.53,q*.81,0],[1.53,q*.81,0],muted,.23)}
  for(let x=0;x<257;x++){let rhs=(x*x*x+x+1)%257;for(let y=0;y<257;y++)if(y*y%257===rhs)point([(x-128)/85,(y-128)/105,0],mint,5.8,.9)}
  let q=[0,1.64,.15];netNode(q,gold,20);ring(.29,1.64,gold,80,.65);
 }else if(k==='ecm'||k==='cmtower'){
  scaffold();const center=[0,.2,0];netNode(center,gold,21);
  if(k==='ecm'){for(let j=0;j<4;j++){let a=tau*j/4,p=[.72*Math.cos(a),.15,.72*Math.sin(a)];netNode(p,cyan,14);stream(center,p,cyan,5);for(let i=0;i<5;i++){let b=a+(i-2)*.2,q=[1.64*Math.cos(b),-.65+.2*(i%3),1.64*Math.sin(b)];stream(p,q,mint,4);netNode(q,mint,7)}}}
  else{let roots=[];for(let j=0;j<2;j++){let p=[(j-.5)*1.3,.7,0];stream([0,1.38,0],p,gold,6);netNode(p,cyan,14);for(let i=0;i<4;i++){let q=[(j-.5)*1.65,(i-1.5)*.36-.42,(i%2-.5)*.9];stream(p,q,mint,6);netNode(q,mint,10);roots.push(q)}}netNode([0,1.38,0],gold,20);}
 }else if(k==='frontier'){
  let root=[0,1.2,0];netNode(root,gold,17);for(let i=0;i<10;i++){let a=tau*i/10,p=[.8*Math.cos(a),.1,.8*Math.sin(a)],q=[1.55*Math.cos(a),-.9,1.55*Math.sin(a)];path([root,p],blue);line(p,q,gold,.5);cube(...q,.12,gold,.7);line([q[0]-.18,q[1]-.18,q[2]],[q[0]+.18,q[1]+.18,q[2]],gold,.85);line([q[0]+.18,q[1]-.18,q[2]],[q[0]-.18,q[1]+.18,q[2]],gold,.85)}
 }else if(k==='caedge'){
  // Window is the actual recorded word in bit-index order; wrapping into 8 rows is purely for display.
  const word=BigInt('0xb3d2d2b5cb5aa946');
  for(let i=0;i<64;i++){let x=((i%8)-3.5)*.26,y=1.05-Math.floor(i/8)*.25;bitCell(x,y,.4,(word>>BigInt(i)&1n)===1n,.10)}
  for(let j=0;j<9;j++){let y=1.35-j*.3,x=-1.8+j*.19;line([x,y,-.9],[1.8-j*.19,y,-.9],muted,.55);point([1.8-j*.19,y,-.9],gold,6,.9)}
  line([1.8,1.35,-.9],[.28,-1.05,-.9],gold,.85);stream([.28,-1.05,-.9],[.91,-.7,.4],cyan,8);
 }else if(k==='carings'){
  for(let j=0;j<2;j++){let n=j?13:9,v=j?5350:385,y=j?-.63:.68,r=1.16;for(let i=0;i<n;i++){let a=tau*i/n,b=tau*(i+1)/n,p=[r*Math.cos(a),y,r*Math.sin(a)];line(p,[r*Math.cos(b),y,r*Math.sin(b)],cyan,.52);bitCell(...p,!!(v>>i&1),.12)}ring(r,y,cyan,80,.55)}
 }else if(k==='catile'){
  const values=[7,25,14];for(let row=0;row<3;row++){let y=1.08-row*.84;for(let rep=0;rep<3;rep++){for(let i=0;i<5;i++){let x=(rep-1)*1.47+(i-2)*.225;bitCell(x,y,0,!!(values[row]>>i&1),.09)}let cx=(rep-1)*1.47;line([cx-.57,y-.18,0],[cx+.57,y-.18,0],gold,.67);if(row<2)stream([cx,y-.22,0],[cx,y-.65,0],cyan,4)}}
 }else if(k==='caaffine'||k==='catransfer'){
  scaffold();for(let i=0;i<4;i++)for(let j=0;j<4;j++){let p=[(i-1.5)*.46,.82,(j-1.5)*.46];cube(...p,.16,cyan,.55);point(p,cyan,6,.9);stream(p,[0,-.18,0],blue,3)}
  cube(0,-.18,0,.25,gold,.85);netNode([0,-.18,0],gold,20);stream([0,-.45,0],[0,-1.0,0],mint,6);ring(.68,-1.0,mint,90,.65);netNode([0,-1.0,0],mint,17);
 }else if(k==='caanchor'||k==='capivot'||k==='cafrontier'){
  const n=10;for(let j=0;j<n;j++){let y=1.25-j*.275,r=.17+j*.17;line([-r,y,0],[r,y,0],blue,.5);line([-r,y,0],[-r-.17,y-.275,0],cyan,.66);line([r,y,0],[r+.17,y-.275,0],gold,.8);point([r,y,0],gold,7,.95);if(j<n-1)line([0,y,0],[0,y-.275,0],muted,.42)}
  if(k==='capivot'){line([-.55,1.25,.45],[-2,-1.23,.45],mint,.85);line([-.55,1.25,.45],[1,-1.23,.45],mint,.58);netNode([-2,-1.23,.45],mint,15);netNode([-1.7,-1.23,0],cyan,15)}
  else if(k==='cafrontier'){line([0,1.25,0],[0,-1.22,0],violet,.95);line([.16,1.25,0],[1.55,-1.22,0],mint,.95)}
  else{for(let i=0;i<16;i++){let a=tau*i/16,p=[1.23*Math.cos(a),-1.23,.75*Math.sin(a)];point(p,mint,6,.85);line([0,.4,0],p,blue,.2)}}
 }else if(k==='proofmarkov'){
  let a=[-.95,.42,0],b=[.95,.42,0];cube(...a,.23,cyan,.75);cube(...b,.23,mint,.75);netNode(a,cyan,19);netNode(b,mint,19);curve(t=>[-.95+1.9*t,.42+.55*Math.sin(Math.PI*t),0],cyan);curve(t=>[.95-1.9*t,.42-.55*Math.sin(Math.PI*t),0],mint);
  for(let i=0;i<5;i++)cube(0,-.72,0,.10+i*.11,gold,.55);stream([0,.0,0],[0,-.72,0],gold,5);
 }else{
  scaffold();
  if(k==='proofguard'){
   const a=[-1.38,.2,0],b=[0,.2,0],d=[1.38,.2,0];cube(...a,.32,gold,.76);diskStack(...a,gold,3);stream(a,b,cyan,8);for(let i=0;i<3;i++)cube(...b,.24+.1*i,cyan,.62);netNode(b,cyan,22);stream(b,d,mint,8);cube(...d,.32,mint,.88);netNode(d,mint,22);line([1.15,.2,0],[1.32,.02,0],mint,.95);line([1.32,.02,0],[1.65,.42,0],mint,.95);
  }else if(k==='proofdag'||k==='prooflogic'){
   const p=[0,1.18,0],a=[-.98,.31,0],b=[.98,.31,0],d=[0,-.75,0];for(let q of [a,b]){stream(p,q,gold,6);stream(q,d,mint,6);cube(...q,.19,cyan,.7);netNode(q,cyan,15)}cube(...p,.22,gold,.7);netNode(p,gold,16);cube(...d,.28,mint,.85);netNode(d,mint,21);if(k==='proofdag'){ring(.65,-.75,mint,80,.75);for(let i=0;i<3;i++)netNode([(i-1)*.63,-1.28,0],cyan,7)}
  }else if(k==='proofroute'){
   let ps=[[-1.62,.6,0],[-.52,.16,.16],[.52,.56,-.12],[1.62,-.28,0]];path(ps,mint);for(let i=0;i<3;i++){let q=[ps[i][0]+.5,ps[i][1]-.65,.65];line(ps[i],q,muted,.6);netNode(q,blue,9);line(q,ps[i+1],blue,.26);cube(...ps[i],.15,gold,.6)}cube(...ps[3],.18,mint,.8);
  }else if(k==='proofhereditary'){
   for(let i=0;i<6;i++)cube(-1.16,.2,0,.08+i*.108,gold,.7);netNode([-1.16,.2,0],gold,17);stream([-.48,.2,0],[.08,.2,0],cyan,7);diskStack(.08,.2,0,cyan,6);stream([.45,.2,0],[1.34,.2,0],mint,7);cube(1.34,.2,0,.26,mint,.85);netNode([1.34,.2,0],mint,19);
  }else{
   let a=[-1.5,.65,0],b=[1.5,.65,0],d=[0,-.82,0];netNode(a,gold,16);netNode(b,mint,16);diskStack(0,.72,0,cyan,3);let middle=[-.85,-.22,0];path([a,middle,d],gold);path([b,d],mint);cube(...d,.26,mint,.75);line(a,[0,.72,0],cyan,.6);line([0,.72,0],b,cyan,.6);
  }
 }
}

function frontierGeometry(k){
 function node(p,c=cyan,size=.18){cube(...p,size,c,.7);netNode(p,c,10);}
 function arrow(a,b,c=cyan,n=6){stream(a,b,c,n);}
 function bars(values,colors=[]) {let max=Math.max(...values,1);values.forEach((v,i)=>{let x=(i-(values.length-1)/2)*Math.min(.85,3.3/values.length),h=v/max*2.1,y=h/2-1.15;for(let j=0;j<4;j++)line([x-.15+j*.1,-1.15,0],[x-.15+j*.1,h-1.15,0],colors[i]||mint,.65);line([x-.15,h-1.15,0],[x+.15,h-1.15,0],colors[i]||mint,.95);point([x,h-1.15,0],colors[i]||mint,12,.9)});line([-1.95,-1.15,0],[1.95,-1.15,0],cyan,.55)}
 function graph(nodes,edges){nodes.forEach((p,i)=>node(p,i===nodes.length-1?mint:cyan,.13));edges.forEach(([a,b])=>arrow(nodes[a],nodes[b],b===nodes.length-1?mint:blue,4))}
 if(k==='tcontract'||k==='tmerge'||k==='tspectral'){
  scaffold();let ps=[[-1.25,.75,0],[0,.85,-.65],[1.25,.75,0],[-.8,-.35,.55],[.8,-.35,.55],[0,-1.0,0]];
  graph(ps,[[0,1],[1,2],[0,3],[2,4],[3,4],[3,5],[4,5],[1,5]]);
  for(let i=0;i<5;i++)cube(0,.85,-.65,.12+i*.10,gold,.5);netNode(ps[1],gold,17);ring(.54,-1,mint,90,.6);
  if(k==='tspectral'){for(let j=0;j<8;j++)line([0,-1.28,-1.25+j*.35],[0,1.28,-1.25+j*.35],gold,.28)}
 }else if(k==='tcoalesce'){
  scaffold();for(let i=0;i<10;i++){let p=[-1.2,(i%5-2)*.36,(Math.floor(i/5)-.5)*.62];node(p,i<5?gold:cyan,.105);arrow(p,[0,0,0],blue,2)}node([0,0,0],cyan,.24);
  for(let i=0;i<4;i++){let p=[1.25,(i-1.5)*.46,0];arrow([0,0,0],p,mint,6);node(p,mint,.16)}ring(.55,-1.2,mint,90,.7);
 }else if(k==='torder'||k==='tlook'||k==='ttree'||k==='tlearn'){
  scaffold();if(k==='ttree'){
   let prev=[];for(let i=0;i<9;i++){let p=[(i-4)*.4,-1.12,(i%2-.5)*.55];node(p,cyan,.09);prev.push(p)}
   for(let level=0;prev.length>1;level++){let next=[];for(let j=0;j<prev.length;j+=2){if(j+1===prev.length){next.push(prev[j]);continue}let a=prev[j],b=prev[j+1],q=[(a[0]+b[0])/2,-.52+.46*level,0];node(q,level===3?mint:gold,.14);arrow(a,q,cyan,4);arrow(b,q,cyan,4);next.push(q)}prev=next}
  }else{
   let roots=[[-1.5,.5,0],[0,.81,0],[1.5,.5,0]];
   for(let j=0;j<3;j++){let p=roots[j];node(p,j===2?mint:gold,.22);for(let i=0;i<(k==='tlook'?[17,18,16][j]:8);i++){let a=tau*i/(k==='tlook'?[17,18,16][j]:8),q=[p[0]+.48*Math.cos(a),p[1]-.65,p[2]+.48*Math.sin(a)];point(q,j===2?mint:cyan,5,.9);line(p,q,blue,.26)}if(j)arrow(roots[j-1],p,j===2?mint:gold,8)}
   if(k==='torder')for(let i=0;i<4;i++){let a=tau*i/4,p=[Math.cos(a)*.68,-1.1,Math.sin(a)*.68];node(p,cyan,.12);line([0,.65,0],p,muted,.55)}
  }
 }else if(k==='tportfolio'){
  axes();let a=[1.65,-.73,0],b=[-.72,1.18,0];line(a,b,cyan,.8);for(let i=0;i<4;i++)line([a[0],a[1]+i*.2,.12],[b[0]+i*.2,b[1],.12],blue,.22);node(a,gold,.18);node(b,mint,.18);line([a[0],0,0],a,gold,.7);line([b[0],0,0],b,mint,.7);
 }else if(k==='sbeta'||k==='smoment'||k==='srare'){
  if(k==='srare'){
   let prev=[[0,1.28,0]];netNode(prev[0],gold,16);for(let level=1;level<=6;level++){let next=[],r=.24*level,y=1.28-level*.4;prev.forEach((p,i)=>{for(let j=0;j<2;j++){let ix=2*i+j,a=tau*ix/(prev.length*2),q=[r*Math.cos(a),y,r*Math.sin(a)];line(p,q,ix===0?mint:blue,ix===0?.9:.17);point(q,ix===0?mint:cyan,ix===0?9:3,.83);next.push(q)}});prev=next}
  }else{axes();curve(t=>{let x=.02+.98*t;let y=k==='sbeta'?2*x:.5/Math.sqrt(x);return[-1.65+3.3*t,Math.min(1.55,y*.78)-.75,0]},mint);let x=k==='sbeta'?-1.53:1.53;line([x,-.75,0],[x,1.25,0],gold,.95);netNode([x,-.75,0],gold,17);for(let i=0;i<8;i++)line([x+(k==='sbeta'?.014:-.014)*i,-.75,.05],[x+(k==='sbeta'?.014:-.014)*i,.1,.05],gold,.5)}
 }else if(k==='smle'){
  bars([1,1],[gold,cyan]);for(let j=0;j<2;j++){let x=(j-.5)*1.6;for(let i=0;i<5;i++)cube(x,-.65,.55,.08+i*.085,j?cyan:gold,.47);arrow([x,-.24,.55],[x*.52,.91,0],mint,7)}
 }else if(k==='shyper'){
  function choose(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
  let vals=Array.from({length:6},(_,i)=>choose(13,i)*choose(39,5-i)/choose(52,5));bars(vals,vals.map((_,i)=>i===2?mint:blue));
 }else if(k==='sbayes'){
  axes();const prior=x=>12*x*(1-x)**2,post=x=>10010*x**9*(1-x)**4;curve(t=>[-1.75+3.5*t,prior(t)*.46-.75,0],gold);curve(t=>[-1.75+3.5*t,post(t)*.46-.75,.11],mint);
 }else if(k==='sconfidence'){
  axes();curve(t=>[-1.75+3.5*t,2.45*(t*t*(3-2*t))-.98,0],cyan);
  for(let j=0;j<2;j++){let x=j?1.08:-1.08,y=j?.9:-.52;line([x-.13,-1.26,0],[x-.13,y,0],gold,.86);line([x+.13,-1.26,0],[x+.13,y,0],gold,.86);line([x-.13,-1.2,0],[x+.13,-1.2,0],mint,.9);netNode([x,y,0],mint,11)}
 }else if(k==='sconvolve'){
  // Independent visualization of the normalized finite coefficient shape. No benchmark is computed in JS.
  let w=Array.from({length:127},(_,i)=>{let s=0;for(let j=0;j<64;j++){let q=i-j;if(q>=0&&q<64)s+=(j+1)*(q+1)}return s}),max=Math.max(...w);axes();
  curve(t=>{let i=Math.min(126,Math.round(t*126));return[-1.8+3.6*t,w[i]/max*2.05-1.0,0]},mint,126);for(let j=0;j<127;j++)line([j/126*3.6-1.8,-1,0],[j/126*3.6-1.8,w[j]/max*2.05-1,0],blue,.28)
 }else if(k==='sfisher'){
  const a=[[1,9],[11,3]];for(let i=0;i<2;i++)for(let j=0;j<2;j++){let x=(j-.5)*1.15,z=(i-.5)*1.15,h=a[i][j]*.16;cube(x,-1.0+h/2,z,.2,cyan,.32);for(let n=0;n<a[i][j];n++)node([x,-1.0+n*.16,z],i===j?gold:mint,.06)}
 }else if(k==='sreg'){
  axes();let y=[3,4,1],fit=[1,2,1];for(let i=0;i<3;i++){let x=(i-1)*1.25,p=[x,y[i]*.42-.9,0],q=[x,fit[i]*.42-.9,0];netNode(p,gold,15);netNode(q,mint,13);line(p,q,cyan,.9);if(i)line([(i-2)*1.25,fit[i-1]*.42-.9,0],q,mint,.7)}
 }else if(k==='smarkov'){
  let a=[-.96,0,0],b=[.96,0,0];node(a,cyan,.22);node(b,mint,.34);curve(t=>[-.96+1.92*t,.67*Math.sin(Math.PI*t),0],cyan);curve(t=>[.96-1.92*t,-.67*Math.sin(Math.PI*t),0],mint);for(let j=0;j<2;j++){let x=j?.96:-.96;for(let i=0;i<(j?2:1);i++)node([x,-1.0,i*.32],mint,.1)}
 }else if(k==='sproof'||k==='oproof'){
  scaffold();let ps=[[-1.5,.36,0],[-.5,.36,0],[.5,.36,0],[1.5,.36,0]];ps.forEach((p,i)=>{node(p,i===3?mint:i===0?gold:cyan,.19);if(i)arrow(ps[i-1],p,i===3?mint:cyan,8)});for(let i=0;i<3;i++)cube(.5,.36,0,.22+i*.1,cyan,.42);ring(.42,.36,mint,80,.7)
 }else if(k==='oderiv'){
  scaffold();for(let i=0;i<6;i++)cube(-1.05,.35,0,.16+i*.1,gold,.57);arrow([-.45,.35,0],[.45,.35,0],cyan,8);for(let i=0;i<5;i++)cube(1.08,.35,0,.16+i*.10,mint,.57);node([0,-.75,0],mint,.16);line([1.08,.35,0],[0,-.75,0],mint,.7)
 }else if(k==='olp'||k==='ononlinear'){
  axes();let a=[-1.55,-.62,0],b=[1.4,1.08,0];line(a,b,mint,.95);line([b[0],-1.17,0],b,gold,.95);line([a[0],-1.17,0],a,gold,.78);for(let j=0;j<16;j++){let x=a[0]+(b[0]-a[0])*j/15;line([x,-1.17,.1],[x,a[1]+(b[1]-a[1])*j/15,.1],blue,.23)}netNode(b,mint,22);if(k==='ononlinear'){line([-1.95,-1.25,.12],[1.95,-1.25,.12],blue,.55);point([a[0],-1.25,.12],gold,9)}
 }else if(k==='ocp'){
  scaffold();for(let x=-7;x<=7;x++){let y=x*.20;curve(t=>{let z=(t-.5)*2.8;return[y,.47*y*y+.47*z*z-1.18,z]},blue,35);curve(t=>{let z=(t-.5)*2.8;return[z,.47*y*y+.47*z*z-1.18,y]},cyan,35)}
  let a=[1.22,.22,1.22],b=[.61,-.83,.61],d=[0,-1.18,0];netNode(a,gold,19);netNode(b,cyan,15);netNode(d,mint,22);arrow(a,b,gold,6);arrow(b,d,mint,6)
 }else if(k==='osparse'){
  for(let i=0;i<95;i++){let x=-1.8+3.6*i/94;point([x,-.2,0],blue,3,.6)}line([-1.8,-.2,0],[1.8,-.2,0],cyan,.7);for(let j=0;j<2;j++){let x=j?1.52:-1.7,y=j?.9:.5;node([x,y,0],j?mint:gold,.18);line([x,-.2,0],[x,y,0],mint,.8)}for(let i=0;i<4;i++)cube(1.52,.9,0,.17+i*.10,mint,.47);arrow([1.52,.9,0],[1.52,.1,.55],gold,6)
 }else if(k==='ocomplex'){
  let r=1.25;for(let i=0;i<4;i++){let a=tau*i/4,p=[r*Math.cos(a),r*Math.sin(a),0];node(p,i===3?mint:cyan,.16);line([0,0,0],p,blue,.5)}curve(t=>[r*Math.cos(t*tau),r*Math.sin(t*tau),0],cyan,96);arrow([0,0,0],[0,-r,0],mint,9);netNode([0,-r,0],mint,22)
 }else if(k==='oradical'||k==='ojet'){
  axes();if(k==='oradical'){const ps=[[-1.42,.55,.2],[-.55,.98,.1],[.55,.98,-.1],[1.42,.55,-.2]];ps.forEach((p,i)=>{node(p,i%2?cyan:gold,.15);arrow(p,[0,-.35,0],mint,6)});node([0,-.35,0],mint,.32);ring(.5,-.35,mint,80,.65)}
  else{curve(t=>{let x=(t-.5)*3.2;return[x,.42*x*x-.65,0]},cyan);curve(t=>{let x=(t-.5)*3.2;return[x,-.42*x*x+.65,.12]},blue);let p=[.86,.42*.86*.86-.65,0];line([.18,.42*.86*.86-.65-.68*.72,0],[1.54,.42*.86*.86-.65+.68*.72,0],gold,.9);netNode(p,mint,19)}
 }
}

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
 }else if(scene.kind==='files'){
  // Each illuminated tile stands for a schematic extent, not one byte or one call.
  scaffold();const k=scene.case;
  if(k==='huge'){
    diskStack(-1.5,.2,0,gold,5);diskStack(-1.5,-.75,0,gold,3);
    stream([-1.05,.3,0],[-.15,.2,0],gold,8);stream([-1.05,-.55,0],[-.15,.2,0],gold,6);
    for(let j=0;j<5;j++){let r=.28+j*.24,y=-.75+j*.36;ring(r,y,cyan,72,.65);let a=.5*j;netNode([r*Math.cos(a),y,r*Math.sin(a)],cyan,5);if(j>0)line([0,y-.36,0],[0,y,0],cyan,.75)}
    stream([.4,.2,0],[1.55,.3,0],mint,9);cube(1.55,.3,0,.23,mint,.8);netNode([1.55,.3,0],mint,20);
  }else if(k==='tiles'){
    diskStack(-1.5,.2,0,gold,5);diskStack(1.5,.2,0,mint,5);
    for(let i=0;i<16;i++){const x=-.95+i*1.9/15;cube(x,.55,0,.055,gold,.85)}
    for(let i=0;i<3;i++){const x=-.64+i*.64;cube(x,-.45,0,.22,cyan,.85);for(let j=0;j<4;j++)line([x-.22,-.66+j*.12,-.22],[x+.22,-.66+j*.12,-.22],cyan,.33)}
    line([-1.14,.55,0],[1.14,.55,0],gold,.45);line([-1.14,-.45,0],[1.14,-.45,0],mint,.65);
  }else{
    diskStack(-1.45,0,0,gold,3);stream([-1,0,0],[-.2,0,0],cyan,6);
    for(let i=0;i<4;i++){cube(.23,0,0,.21+i*.18,cyan,.7);ring(.26+i*.19,-.5+i*.31,cyan,48,.4)}
    stream([.7,0,0],[1.55,0,0],mint,7);netNode([1.55,0,0],mint,20);
  }
 }else if(scene.kind==='compress'){
  scaffold();
  const fallback=scene.case==='fallback',whole=scene.case==='binary';
  for(let y=0;y<8;y++)for(let x=0;x<7;x++)for(let z=0;z<3;z++){
    const p=[-1.55+x*.12, -.7+y*.2,-.3+z*.3];
    const selected=fallback?((x*17+y*23+z*53)%13<7):((x+y+z)%4!==0);
    if(selected)point(p,gold,3.9,.9);if(x<6&&((y+z)%3===0))line(p,[p[0]+.12,p[1],p[2]],gold,.25);
  }
  cube(-1.16,0,0,.76,gold,.58);
  stream([-.4,0,0],[.05,0,0],cyan,5);
  for(let k=0;k<3;k++){ring(.29+k*.17,-.47+k*.47,cyan,60,.8);cube(.09,-.47+k*.47,0,.16,cyan,.63);netNode([.09,-.47+k*.47,0],cyan,10);}
  stream([.6,0,0],[1.28,0,0],mint,7);
  const size=fallback?.67:whole?.48:.26;
  cube(1.34,0,0,size,mint,.96);cube(1.34,0,0,size*.75,mint,.42);
  for(let j=0;j<5;j++)for(let i=0;i<5;i++)point([1.34-size+2*size*i/4,-size+2*size*j/4,size],mint,4.6,.8);
 }else if(scene.kind==='share'){
  scaffold();const k=scene.case;
  if(k==='spool'){
    diskStack(0,-.75,0,mint,3);cube(0,.7,0,.32,cyan,.8);netNode([0,.7,0],cyan,15);
    for(let i=0;i<3;i++){let x=(i-1)*1.25;cube(x,.04,-.3,.24,gold,.76);stream([0,.68,0],[x,.04,-.3],cyan,5);line([x,.04,-.3],[0,-.62,0],mint,.7)}
  }else{
    diskStack(-1.5,0,0,gold,4);stream([-1.04,0,0],[-.4,0,0],gold,5);
    if(k==='hereditary'){for(let i=0;i<3;i++){cube(-.05,.55-i*.54,0,.23,cyan,.85);ring(.33,.55-i*.54,cyan,48,.6)}}
    else{for(let i=0;i<7;i++)for(let j=0;j<7;j++){let p=[-.45+i*.15,-.65+j*.215,0];point(p,(j===2||i===4)?mint:cyan,5.5,.8);if(j<6)line(p,[p[0],p[1]+.215,0],cyan,.35);if(i<6)line(p,[p[0]+.15,p[1],0],cyan,.35)}cube(0,0,0,.74,cyan,.5)}
    for(let i=0;i<4;i++){let p=[1.25,.78-i*.5,.12*(i%2)];stream([.48,0,0],p,mint,6);cube(...p,.14,mint,.82);netNode(p,mint,10)}
  }
 }else if(scene.kind==='frontier'){
  frontierGeometry(scene.mode);
 }else if(scene.kind==='research'){
  researchGeometry(scene.mode);
 }else if(scene.kind==='math'){
  mathGeometry(scene.mode);
 }else if(scene.kind==='topology'){
  // Illustration of candidate placement roles, never live machine counts.
  scaffold();const mode=scene.placement;
  const origin=mode==='hub'?[0,.86,0]:[-1.45,.62,0];
  cube(...origin,.26,gold,.87);netNode(origin,gold,18);
  const storage=mode==='hub'?[0,-.8,0]:mode==='lan'?[0,-.87,0]:[1.42,-.73,0];
  diskStack(...storage,mint,4);
  const workers=mode==='cluster'?[[.15,.72,-.74],[1.35,.67,-.45],[.05,-.04,.77],[1.24,.05,.8]]:mode==='hub'?[[-1.42,0,0],[1.42,0,0],[0,.04,-1.2]]:[[-.32,.28,-.8],[1.22,.44,0],[.15,.25,.9]];
  for(const p of workers){cube(...p,.22,cyan,.87);netNode(p,cyan,15);stream(origin,p,gold,6);stream(p,storage,mint,6);}
  ring(1.8,-1.27,cyan,90,.43);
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
const fs='precision mediump float;varying mediump vec4 vColor;uniform float uPoints;void main(){float a=vColor.a;if(uPoints>0.5){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;a*=exp(-d*d*6.0)*(1.0-smoothstep(.35,.5,d));}gl_FragColor=vec4(vColor.rgb,a);}';
function shader(type,src){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
function init(){program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);bufP=gl.createBuffer();bufL=gl.createBuffer();for(let k of ['aPos','aColor','aSize'])loc[k]=gl.getAttribLocation(program,k);for(let k of ['uAngle','uTilt','uAspect','uDpr','uPoints'])loc[k]=gl.getUniformLocation(program,k);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);gl.disable(gl.DEPTH_TEST);}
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
