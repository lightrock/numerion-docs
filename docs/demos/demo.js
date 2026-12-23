'use strict';
const E=window.NUMERION_EVIDENCE, I=window.NUMERION_INFRA_EVIDENCE, M=window.NUMERION_MATH_EVIDENCE, R=window.NUMERION_RESEARCH_EVIDENCE, X=window.NUMERION_FRONTIER_EVIDENCE, F=E.cases, W=E.work, $=id=>document.getElementById(id);
const fmt=n=>n.toLocaleString('en-US'), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tower=e=>'2<sup>2<sup>'+e+'</sup></sup>', metric=(v,l)=>'<div class="metric"><strong>'+v+'</strong><small>'+l+'</small></div>', buttons=(items,active,key)=>'<div class="control-grid">'+items.map(([v,t])=>'<button data-control="'+key+'" data-value="'+v+'" class="'+(v===active?'active':'')+'" aria-pressed="'+(v===active)+'">'+t+'</button>').join('')+'</div>';
const state={tab:'scale',scale:1000,obs:0,bench:'fold',challenge:'sparse',fileCase:'tower',codecCase:'tensor',lookupCase:'parallel',placement:'local',numbersCase:'digitS',algebraCase:'gf2',analysisCase:'precisionS',ntCase:'towerHeights',caCase:'carotation',proofCase:'proofTowerReuse',tensorsCase:'tensorS',statsCase:'rareS',symbolicCase:'ocp',paused:matchMedia('(prefers-reduced-motion: reduce)').matches};
const scales=[80,512,1000,4096], obs=['Remainder mod 97','Bit length','Population (H−1)','Cancel H'];
const challenges={
 sparse:{name:'Sparse parameter space',title:'Inspect a parameter at a hereditary index',question:'Can I inspect parameters at an index of 2^(2^1000) without creating the entire vector?',id:'Q967',headline:'[7, 2, 3]',description:'The exact projection reads two exceptions and a default value from a vector of extent H + 5, where H = 2^(2^1000).',detail:'Selects the far exception, its following default, then index zero. Native sparse projection, not a dense vector.',stat:['2','explicit exception positions'],scene:'sparse'},
 tensor:{name:'Tensor × radix',title:'Reduce rank and coalesce equivalent classes',question:'Can I merge redundant low-rank components and radix classes while preserving a hereditary-sized tensor?',id:'Q959',headline:'2 → 1',description:'Exact CP rank reduction and joint class coalescence; 10 → 4 physical coefficients. A class extent is H = 2^(2^1000).',detail:'Q958 independently confirms the hereditary extent survives coalescence; [2,1,1,1,5,4,10,4] is the complete recorded statistics vector.',stat:['10 → 4','physical coefficients'],scene:'tensor'},
 probability:{name:'Extreme probability',title:'Preserve an exact probability below floating-point range',question:'What are the exact odds of 1,001 consecutive fair coin flips all being heads?',id:'Q105',headline:'1 / 2<sup>1001</sup>',description:'A probability far below 10⁻³⁰⁰, returned as a complete exact rational rather than rounding to zero.',detail:'This finite probability illustrates structured powers; the same engine also verified hereditary powers and population observations in demo 01. The probability figure represents the retained power, not enumeration of individual histories.',stat:['302','denominator decimal digits'],scene:'probability'},
 ca:{name:'Cellular automata',title:'Count constrained histories without enumeration',question:'How many valid Rule 30 ancestors fit a hereditary-width, wildcard interior with fixed boundary contexts after two generations?',headline:'2<sup>L−4</sup>',description:'Native exact retained predecessor count with width L = 2^(2^65536), two generations and fixed four-bit contexts.',detail:'This is a constrained finite-cone counting result, not arbitrary Rule 30 forecasting, nor a solution of a conjecture.',stat:['988','governed credits'],scene:'ca',source:E.sources.ca},
 algebra:{name:'Hereditary cancellation',title:'Cancel common hereditary terms',question:'What is (2H + 3) − (2H − 5) for H = 2^(2^4096)?',id:'Q243',headline:'8',description:'Both enormous shared terms cancel exactly. The engine returns 8 without displaying the integers.',detail:'The native and portable fixture agree on the exact result and status. No expanded timing baseline is possible.',stat:['13,741','evaluation credits'],scene:'algebra'}
};
function receipt({title,description,source,expr,actual,question,extra,checkpoint=E.commit}){
 $('receipt').innerHTML='<div><div class="eyebrow">Recorded native evidence</div><h2>'+title+'</h2><p>'+description+'</p><p style="margin-top:8px">Engine checkpoint <code>'+checkpoint.slice(0,12)+'</code> · <a href="evidence.html?v=frontier1">Methods and source paths ↗</a> · <a href="evidence.html?v=frontier1#bibliography">Mathematical bibliography ↗</a></p></div><div>'+(expr?'<div class="section-label">Reproducible qualified request</div><pre class="code">'+esc(expr)+'</pre>':'<div class="section-label">Reproduction source</div><pre class="code">'+esc(source)+'</pre>')+(actual?'<details><summary>Full recorded answer</summary><pre class="code">'+esc(actual)+'</pre></details>':'')+(extra?'<p style="margin-top:8px">'+extra+'</p>':'')+'<div class="row" style="margin-top:10px"><button class="primary" id="copy">Copy request for your AI</button><span id="copied" class="subtle" role="status"></span></div></div>';
 const req='Using the native Numerion engine at https://github.com/lightrock/numerion, read AGENTS.md and use the appropriate governed math operations. '+question+(expr?' Execute this exact calculator expression: '+expr+'.':' Reproduce the evidence fixture '+source+'.')+' Return a compact exact answer or certified enclosure where supported, with assumptions, verification and resource details. Report scoped refusals honestly. Do not expand hereditary-scale intermediates.';
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(req);$('copied').textContent='Copied.'}catch{const t=document.createElement('textarea');t.value=req;t.setAttribute('readonly','');$('receipt').appendChild(t);t.select();$('copied').textContent='Select and copy the request below.'}};
}
function visual(label,title,note,scene,mathCase){$('viz-label').textContent=label;$('viz-title').textContent=title;const q=window.NumerionPlates.build(scene,state,mathCase);$('viz-note').textContent=q.description;window.NumerionPlates.paint(q);}
function scale(){
 const i=scales.indexOf(state.scale), e=state.scale,c=F['Q'+(228+4*i+state.obs)], H=tower(e);
 const values=['61','2<sup>'+e+'</sup> + 1','2<sup>'+e+'</sup>','8'];
 const explanation=['Exact modular observation of H without writing out H.','Exact bit count of H. The decimal count itself is available below.','H−1 is a run of ones. Numerion returns its exact population count.','The shared hereditary term cancels, so the exact result is small.'];
 $('panel').innerHTML='<div class="eyebrow">The hereditary scale</div><h2>Answer exact questions without expanding the number.</h2><p>A hereditary exponent is itself a retained value. These four recorded powers have a single set bit at an index too large for physical storage; a relevant observation can still be exact.</p><div class="section-label">Choose the inner exponent e in H = 2^(2^e)</div>'+buttons(scales.map(n=>[n,String(n)]),e,'scale')+'<div class="section-label">Ask the engine</div>'+buttons(obs.map((v,i)=>[i,v]),state.obs,'obs')+'<div class="result"><div class="section-label">Native exact answer</div><div class="big">'+values[state.obs]+'</div><p>'+explanation[state.obs]+'</p></div><div class="metrics">'+metric(fmt(c.eval_credits),'evaluation work credits')+metric('2<sup>'+e+'</sup> + 1','logical bits in H')+'</div><div class="notice"><strong>Retained orbit example:</strong> Numerion evaluated a product of 2<sup>2<sup>65536</sup></sup> + 2 alternating signed units as −1, visiting just two orbit positions (16,789 work credits). The alternating cycle is essential; this is not a general cost bound.</div>';
 visual('Hierarchical number structure','H = 2^(2^'+e+')','Schematic nested address; not a materialized number.',{kind:'scale',level:i,obs:state.obs});
 receipt({title:c.id+' · '+obs[state.obs],description:'Recorded exact answer, matched native and portable backends. The full numerical representation is not needed for the selected observation. Work credits are internal governed units, not seconds or AI tokens.',source:c.evidence,expr:c.expression,actual:c.actual,question:c.question});
}
function bars(a,b,al,bl){let max=Math.max(a,b);return '<div class="barrow"><span>'+al+'</span><strong>'+fmt(a)+'</strong><div class="bar"><i style="width:'+(100*a/max)+'%"></i></div></div><div class="barrow green"><span>'+bl+'</span><strong>'+fmt(b)+'</strong><div class="bar"><i style="width:'+(100*b/max)+'%"></i></div></div>'}
function ai(){
 if(state.bench==='timing'){
   const a=25652.331,b=651.087, description='Native multiplication of 1,048,588-byte and 524,292-byte integers, earlier eligible route versus the adaptive planner and shared-transform route. The full product was independently checked.';
   $('panel').innerHTML='<div class="eyebrow">AI collaboration</div><h2>Delegate exact computation instead of repeating it.</h2><p>Compare a matched native workload. A model can delegate this arithmetic instead of attempting it in its context window.</p>'+buttons([['fold','Repeated factors'],['extract','Compact answer'],['timing','Measured CPU time']],state.bench,'bench')+'<div class="result"><div class="section-label">Measured CPU time reduction</div><div class="big">'+(a/b).toFixed(1)+'×</div><p>'+description+'</p></div>'+bars(a,b,'Earlier route · milliseconds','New route · milliseconds')+'<div class="metrics">'+metric('25.652 s','earlier CPU time')+metric('0.651 s','new CPU time')+'</div><div class="notice">One matched dense workload, not an AI latency benchmark. The hereditary counterpart goes beyond a physical baseline: 2<sup>2<sup>65536</sup></sup> + 2 alternating factors reduce to −1 in two visits.</div><p class="subtle">Compact hereditary expressions and structured results can avoid unnecessary token-heavy expansions. See the compact-answer comparison for actual text-byte measurements.</p>';
   visual('Measured native CPU time','Adaptive multiplication and transform reuse','Schematic of routed computation; bars show measured CPU milliseconds.',{kind:'ai',fold:true});
   receipt({title:'DESIGN-97 · Matched native multiplication',description:description+' A single matched benchmark on the recorded hardware and build. No universal speedup or model-token claim.',source:'evidence/arch-design-97-shared-spectrum/README.md',question:'Reproduce the matched dense multiplication benchmark and compare routes.',extra:'Earlier/new work credits: 34,369,831,094 / 390,070,547. Additional peak memory was used.'});return;
 }
 const fold=state.bench==='fold', [a,b]=fold?W.fold:W.extract;
 const description=fold?'The same 8,001-factor exact product: group equal factors instead of repeatedly multiplying each one.':'The same already-retained 3×3 rational inverse: return the complete structured result instead of querying nine individual entries.';
 const labels=fold?['Ordinary forced fold','Automatic frequency discovery']:['Entry-by-entry extraction','Whole-matrix renderer'];
 $('panel').innerHTML='<div class="eyebrow">AI collaboration</div><h2>Delegate exact computation instead of repeating it.</h2><p>Automatic mathematical route selection and compact result extraction can reduce repeated exact work and the text an AI must exchange. These controls compare measured engine work, not model latency.</p>'+buttons([['fold','Repeated factors'],['extract','Compact answer'],['timing','Measured CPU time']],state.bench,'bench')+'<div class="result"><div class="section-label">Measured engine-work reduction</div><div class="big">'+(a/b).toFixed(1)+'×</div><p>'+description+'</p></div>'+bars(a,b,...labels)+'<div class="metrics">'+metric(fold?'8,001 → 7':'18 → 1',fold?'factors → distinct keys':'extraction calls')+metric(fold?'2<sup>96</sup>':'9',''+(fold?'factors in separate orbit test':'individual entry retirements avoided'))+'</div><div class="notice"><strong>Compact answer, fewer text bytes:</strong> The exact recorded bit-length answer for H = 2<sup>2<sup>4096</sup></sup> is 1234 ASCII bytes. Its mathematically equivalent display formula <code>2^4096+1</code> is 8 bytes (154.25× smaller text). This is a display comparison, not a measured token or latency benchmark.</div><p class="subtle">At the recorded checkpoint: <strong>1,118 exact</strong> and <strong>81 checked enclosures</strong> out of 1,264 native test questions, plus 60 expected refusals and 5 unmapped scopes.</p>';
 visual('Measured computation paths',fold?'8,001 factors → retained frequencies':'Nine entry projections → one structured answer','Node count is schematic; bars show measured governed work.',{kind:'ai',fold});
 receipt({title:fold?'Automatic repeated-factor product':'Structured result extraction',description:description+' The baseline and optimized route return the same mathematical result. '+(fold?'Independent ordinary-fold and modular checks.':'The baseline includes nine retirement calls; initial matrix inversion is excluded in both paths.'),source:fold?E.sources.fold:E.sources.extract,expr:fold?'prod(i,0,8001,mod(mod(i,257),7)+4294967311)':null,question:description+' Compare the full workflow and separately measure any model tokens on your own AI.',extra:'Hereditary counterpart: the verified 2^(2^65536)+2 signed-unit product returns −1 with two orbit visits; no dense comparator is feasible.'});
}
function lab(){
 const c=challenges[state.challenge],r=c.id?F[c.id]:null;
 $('panel').innerHTML='<div class="eyebrow">Research with exact structured values</div><h2>Explore questions that do not fit a dense representation.</h2><div class="challenge-grid">'+Object.entries(challenges).map(([k,v])=>'<button class="challenge '+(k===state.challenge?'active':'')+'" aria-pressed="'+(k===state.challenge)+'" data-control="challenge" data-value="'+k+'">'+v.name+'</button>').join('')+'</div><p><strong>'+esc(c.question)+'</strong></p><div class="result"><div class="section-label">Native recorded result</div><div class="big">'+c.headline+'</div><p>'+c.description+'</p></div><div class="metrics">'+metric(c.stat[0],c.stat[1])+metric(r?fmt(r.eval_credits):'2',''+(r?'evaluation credits':'generations in fixture'))+'</div><div class="notice">'+c.detail+'</div><p class="subtle">Copy the exact request below to try the native engine with your own AI environment.</p>';
 visual('Research challenge',c.title,'Geometric schematic of the selected recorded result.',{kind:'lab',challenge:c.scene});
 receipt({title:(r?r.id+' · ':'')+c.name,description:c.detail,source:r?r.evidence:c.source,expr:r?.expression,actual:r?.actual,question:c.question});
}
const placementOptions=[['local','Local / SSD'],['lan','LAN / NAS'],['cluster','Cluster'],['hub','Central hub']];
const placementCopy={
 local:'Verified native local storage, cold process reload, local spool protocols and separate-process loopback TCP worker experiments. Records can be copied and independently admitted.',
 lan:'Proposed placement: authorized peers read immutable file extents from shared NAS, rather than relaying entire operands through the AI.',
 cluster:'Deployment illustration: independently governed workers receive approved typed tasks and immutable records near the data. Native bounded parallel TCP dispatch and recovery have been exercised on loopback; multi-host placement is not benchmarked.',
 hub:'Deployment illustration: a coordinator distributes scoped grants; workers return authenticated completion and records for independent mathematical verification. Native separate-process recovery is tested, not a deployed hub.'
};
function placementBox(){
 return '<div class="section-label">Explore deployment placement</div>'+buttons(placementOptions,state.placement,'placement')+'<div class="notice"><strong>'+(state.placement==='local'?'Native local evidence':'Architecture illustration — not a deployed network')+'</strong><br>'+placementCopy[state.placement]+'</div>';
}
function infraVisual(kind,title,note,details){
 if(state.placement==='local')visual('Native recorded result',title,note,{kind,...details});
 else visual('Proposed deployment · '+placementOptions.find(x=>x[0]===state.placement)[1],title,'Topology schematic only. Figures describe the selected recorded native fixture.',{kind:'topology',placement:state.placement,resource:kind});

}
function evidenceBars(rows){
 const max=Math.max(...rows.map(x=>x[1]));
 return rows.map(([name,n,isWinner])=>'<div class="barrow '+(isWinner?'green':'')+'"><span>'+esc(name)+'</span><strong>'+fmt(n)+'</strong><div class="bar"><i style="width:'+100*n/max+'%"></i></div></div>').join('');
}
function files(){
 const k=state.fileCase,d=I.file[k];let body,title,note,desc,question;
 if(k==='tower'){
  title='Actual gigabyte files and hereditary-height power towers';note='Three real physical inputs and a retained expression; exact independently verified residue.';
  desc='Actual ls (158632 B), bash (1298416 B) and a generated 1 GiB noisy binary file become unsigned integers X,Y,Z. With H=tetration(2,T), T=2^(2^65536), R=2^T and S=2^R, Numerion evaluates ((X+H)^(Y^R)+Z*S) mod 1009 = 659. An independent byte-based orbit oracle verifies the answer.';
  question='Reproduce the native HEREDITARY-FRONTIER-01 file test using the documented source and independent byte/orbit oracle. Local executable residues may differ; report actual snapshot, query and oracle time, disk, accounted RAM, RSS and exact verification.';
  body='<div class="result"><div class="section-label">Exact final remainder</div><div class="big">659</div><p>((X+H)^(Y^R)+Z·S) mod 1009; H is a tower of height T.</p></div><div class="metrics">'+metric(fmt(d.inputBytes)+' B','actual file and snapshot bytes')+metric(fmt(d.peakAccountedBytes)+' B','peak governor-accounted RAM')+metric(d.seconds.toFixed(3)+' s','snapshot, query and oracle')+metric(d.fullSeconds.toFixed(3)+' s','full run incl. noise generation')+'</div><p class="subtle">Process maximum RSS 8,704 KiB; snapshot read/write traffic 1,075,198,872 B each. Synthetic noise, word modulus, no huge expanded result or general compression claim. Measured single workload and build.</p>';
 }else if(k==='huge'){
  title='Physical files and a retained petabyte-scale operand';note='Two physical inputs, bounded native workspace, a virtual radicand and a small exact answer.';
  desc='Two real input files (898 MB and 240 MB) were imported as exact integers through governed file snapshots. The root/mixed arithmetic/modular-power chain used a structured 52.576 PB virtual radicand; the final exact remainder is 21.';
  question='Run the native astronomical_values example on its original reproducible inputs and verify the exact remainder. Report actual snapshot I/O, governed RAM and host timing separately.';
  body='<div class="result"><div class="section-label">Exact final remainder</div><div class="big">'+d.result+'</div><p>1.138 GB of actual input files + 52.576 PB virtual radicand, never expanded as a dense operand.</p></div><div class="metrics">'+metric(fmt(d.peakAccountedBytes)+' B','peak engine-accounted RAM')+metric(d.seconds.toFixed(3)+' s','historical median elapsed time')+metric('1.138 GB','immutable disk snapshots')+metric('52.576 PB','virtual radicand extent')+'</div><p class="subtle">Actual input still occupies disk; accounted RAM excludes OS cache and is not process RSS. The fixture is a supported structured mathematical reduction, not arbitrary petabyte I/O.</p>';
 }else if(k==='tiles'){
  title='Governed bulk I/O';note='Illustrative physical tiles. Counts show real native calls per direction.';
  desc='The same 134,217,731-byte immutable snapshot was imported using 4 KiB or 64 KiB scratch tiles. Each route copied every byte, including the odd final tile. Native tests include source mutation, injected failure, cancellation and rollback.';
  question='Reproduce the native ARCH-CLOSURE-37 snapshot fixture at the small and bulk RAM grants. Compare physical calls, credits and peak accounted RAM.';
  body='<div class="result"><div class="section-label">Physical transfer-call reduction</div><div class="big">'+(d.smallCalls/d.bulkCalls).toFixed(2)+'×</div><p>Same 128 MiB + 3 byte input, ordinary snapshot; less transfer-call overhead at higher scratch RAM.</p></div>'+evidenceBars([['4 KiB · calls each direction',d.smallCalls,false],['64 KiB · calls each direction',d.bulkCalls,true]])+'<div class="metrics">'+metric(fmt(d.smallPeak)+' B','small-tile peak RAM')+metric(fmt(d.bulkPeak)+' B','bulk-tile peak RAM')+'</div><p class="subtle">Matched ordinary work: '+fmt(d.credits)+' credits in both cases. Fewer calls are not a measured elapsed-time ratio.</p>';
 }else{
  title='Save and reopen a hereditary value';note='A compact record is reopened by a fresh native process.';
  desc='Native real-workload evidence saved a session containing an exact retained value 2^(2^1000) in 2,685 on-disk bytes. The original and reopened processes agreed on the tower residue; the original mixed-product residue also matched an independent oracle.';
  question='Reproduce the hereditary_saved_calculation case in the native real-workload suite, save, exit, then cold reopen and verify the tower residue; also independently verify the initial mixed-product residue.';
  body='<div class="result"><div class="section-label">Total saved session bytes</div><div class="big">'+fmt(d.savedBytes)+' B</div><p>Retained H = 2<sup>2<sup>'+d.exponent+'</sup></sup>. Logical width: 2<sup>'+d.exponent+'</sup> + 1 bits.</p></div><div class="metrics">'+metric(fmt(d.residue),'verified residue')+metric(fmt(d.mixedResidue),'verified mixed-product residue')+'</div><p class="subtle">A supported compact representation, not a dense file with trillions of zero blocks. Reload and complete supported observations without expanding H.</p>';
 }
 $('panel').innerHTML='<div class="eyebrow">Native file I/O</div><h2>Compute on files and retained values beyond RAM.</h2><p>Use governed native file snapshots, bounded scratch memory and retained mathematical representations. Distinguish actual disk traffic from the logical size of a mathematical operand; supported saved values can be verified after reopening.</p>'+buttons([['tower','Gigabyte files + hereditary towers'],['huge','Petabyte virtual operand'],['tiles','Bulk I/O'],['durable','Hereditary save/reopen']],k,'fileCase')+body+placementBox();
 infraVisual('files',title,note,{case:k});receipt({title,description:desc,source:d.source,question,checkpoint:d.checkpoint||I.checkpoint,extra:'Sharing design: immutable extents, exact representation identity, scoped access and independent admission. '+esc(placementCopy[state.placement])});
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
  title='Use raw fallback when compression loses';reason='Actual already-compressed Adobe Dingbats gzip input. Raw fallback is selected rather than claiming compression. The frame adds 36 bytes of overhead.';rows=[['Original gzip file',d.inputBytes,false],['Selected raw frame',d.winner,true]];headline='Raw fallback';label='complete framing includes overhead';
 }
 $('panel').innerHTML='<div class="eyebrow">Native lossless data compression</div><h2>Choose reversible encodings by measured cost.</h2><p>Discover radix layouts, reversible predictors and tensor factorizations; compare complete frame sizes and inverse work, then replay every accepted encoding exactly. This can reduce storage and transfer for suitable structured data, including compatible tensor data. It is not a neural-network compression benchmark.</p>'+buttons([['tensor','Radix × tensor'],['reloc','ELF records'],['binary','Whole executable'],['fallback','Incompressible input']],k,'codecCase')+'<div class="result"><div class="section-label">'+label+'</div><div class="big">'+headline+'</div><p>'+reason+'</p></div>'+evidenceBars(rows)+'<div class="notice"><strong>Hereditary scale:</strong> structured mathematical values can be retained without expansion. Physical byte-codec search is bounded by actual admitted data, layout grammar, work and memory. These are finite verified files/fixtures, not arbitrary hereditary-length file compression.</div>'+placementBox();
 infraVisual('compress',title,'Schematic geometry; complete recorded byte counts are in the comparison.',{case:k,ratio:d.winner/d.inputBytes});receipt({title,description:reason,source:d.source,question:'Reproduce the listed native codec fixture. Compare complete wire costs, search credits and byte-exact inverse replay; do not assume a filter helps every file.',checkpoint:I.checkpoint,extra:'Compacted immutable frames are designed to move independently of task descriptions. '+esc(placementCopy[state.placement])});
}
function share(){
 const k=state.lookupCase,d=I.lookup[k];let title,desc,body,question;
 if(k==='parallel'){
  title='A hereditary work graph survives a refused peer';
  desc='Native PQAC-09 automatically staged a 2×2 retained hereditary product grid in a seven-node binary recipe. Four concurrent authorized TCP lanes were dispatched, one endpoint refused, three successful siblings were committed, and the missing peer recovered. Two cold local dependency waves then completed the exact root, independently checked against the parent product.';
  question='In an authorized native environment, reproduce the PQAC-09 mixed automatic-grid/graph fixture. Verify operand conservation, three committed siblings after a refused endpoint, archive recovery of accepted outputs, missing-peer retry, two cold local waves and exact root equality. Distinguish authentication from independent mathematical verification; report actual resource and timing observations if measured.';
  body='<div class="result"><div class="section-label">Recorded recovery outcome</div><div class="big">'+d.accepted+' retained + '+d.retried+' retry</div><p>Seven-node retained hereditary product recipe; the root equals the independently settled parent product exactly.</p></div><div class="metrics">'+metric(d.lanes,'concurrent TCP dispatch lanes')+metric(d.graphNodes,'typed recipe nodes')+metric(d.localWaves,'cold local dependency waves')+metric(fmt(d.mixedChecks),'automatic grid/mixed graph checks')+'</div><div class="notice"><strong>Authenticated dispatch is not proof.</strong> Validate operands and returned arithmetic before authoritative settlement; archived evidence does not renew permission. Real loopback TCP, separate processes and stores, shared fixture key. No multi-host speedup or production security claim.</div><p><a href="../native-work.html#parallel-recovery">Native scheduling, recovery and scalability boundaries</a> · <a href="../native-work.html#post-quantum">Post-quantum research</a></p>';
 }else if(k==='resident'){
  title='Resident lookup: import once, reuse';desc='ARCH-COMMON-03 bound a 655,360-byte modular16 table to an ordinary immutable native Value Object. One physical import read, then 28 modular calculations with zero physical reads, including after closing the source file. The engine verifies sufficient periods before use.';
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
 $('panel').innerHTML='<div class="eyebrow">Reusable mathematical infrastructure</div><h2>Reuse data, dispatch work and recover exact results.</h2><p>Retain verified data when reuse benefits justify its cost; dispatch supported typed mathematical tasks under conserved grants. Independent verification and scoped ownership remain necessary.</p>'+buttons([['parallel','Parallel recovery'],['resident','Resident lookup table'],['durable','Durable lookup'],['hereditary','Hereditary record'],['spool','Local coordinator']],k,'lookupCase')+body+placementBox()+'<p class="subtle">A common dependency model connects file objects, encoded bytes, proof records, tables and task descriptors. Peer-wave dispatch and recovery have native loopback evidence; deployed LAN, NAS, hub and cluster performance remain unmeasured. This browser makes no worker connections.</p>';
 infraVisual('share',title,'Schematic data flow: approved recorded results, not live remote workers.',{case:k});receipt({title,description:desc,source:d.source,question,checkpoint:d.checkpoint||I.checkpoint,extra:(k==='parallel'?'<a href="../native-work.html#parallel-recovery">Public native evidence and scope ↗</a> · ':('Network topology contract: '+esc(I.architecture)+'. '))+esc(placementCopy[state.placement])});
}

function researchComparison(d){
 if(!d)return '';
 let max=Math.max(d.before,d.after);
 return '<div class="research-compare"><div class="section-label">Matched native measurement · '+esc(d.unit)+'</div><div class="barrow"><span>'+esc(d.a)+'</span><strong>'+fmt(d.before)+'</strong><div class="bar"><i style="width:'+100*d.before/max+'%"></i></div></div><div class="barrow green"><span>'+esc(d.b)+'</span><strong>'+fmt(d.after)+'</strong><div class="bar"><i style="width:'+100*d.after/max+'%"></i></div></div></div>';
}

const bibliographyNotes={
 proof:'Numerion can project a partial bibliography directly from admitted proof dependencies. A native retained-congruence observation after source retirement recorded congruence arithmetic, certified residue reuse and result-bound certificate inheritance; proof references survive supported knowledge reuse.',
 tensors:'Canonical rule references can identify the mathematical methods behind supported calculations, separate from considered or losing search routes. See the engine’s actual-path bibliography and proof-provenance examples.',
 stats:'Bibliography and proof witnesses can accompany exact inference; supported cross-domain theorems union the references of independently admitted premises without recalculating them.',
 symbolic:'A native hereditary calculus exercise preserved a Hermite witness bibliography and independently cold-replayed a derived modulus-30 theorem with its CRT reference. Provenance follows supported proof dependencies, not merely the final formula.'
};
function bibliographyNote(domain){
 const note=bibliographyNotes[domain];
 return note?'<div class="math-lemma"><div class="section-label">Mathematical bibliography &amp; provenance</div><p>'+esc(note)+' <a href="evidence.html?v=frontier1#bibliography">Recorded examples and scope ↗</a></p></div>':'';
}
const domainPresentation={
  "numbers": {
    "heading": "Exact number systems at hereditary scale",
    "intro": "A single engine can combine integer, rational, modular, p-adic, complex and selected algebraic operations. Exact decimal windows at hereditary positions and retained terminating coefficients use the same mathematical structure as ordinary fractions; finite observations need not expand huge intermediates."
  },
  "algebra": {
    "heading": "Algebra, polynomials and structured linear mathematics",
    "intro": "Work with exact polynomial coefficients, quotient fields, matrices and tensors as reusable values. Exploit finite order, sparse exponents or repeated factors when admissible; verify polynomial or matrix identities without allocating every logical coefficient."
  },
  "analysis": {
    "heading": "Exact and certified calculus",
    "intro": "Differentiate, integrate, bound and solve within explicit mathematical domains. Numerion now verifies nonzero transcendental enclosures at hereditary requested precision, retains exact powers at that scale, and separately certifies a nontrivial real power to 10,000 decimal places."
  },
  "nt": {
    "heading": "Number theory and independently verified prime certificates",
    "intro": "Work with hereditary valuations, residues, exact finite-field structure and algebraic invariants. ECPP combines bounded curve and order discovery with independently checked certificate chains; shared computations and admitted prime proofs can reduce repeated work."
  },
  "ca": {
    "heading": "Cellular automata: prove structure before jumping",
    "intro": "Rule 30 and related automata offer exact opportunities for finite quotients, constrained history counts and fixed moving-edge observations. A new native route discovers rotational-equivalence cycles and their exact shifts, reducing the full-state period from 40 to a quotient period of 5 in the recorded nonlinear fixture. No general nonlinear shortcut is assumed."
  },
  "proof": {
    "heading": "Executable mathematical knowledge and independent verification",
    "intro": "Colossus searches admissible mathematical routes; Guardian checks exact subjects, hypotheses and witnesses; En Passant retains useful admitted results under resource constraints. A later problem can reuse scoped lemmas and theorem dependencies instead of repeating proof search, where acquisition and verification justify it."
  },
  "tensors": {
    "heading": "Joint tensor and radix representation discovery",
    "intro": "Discover exact factors, mixed-radix classes, contraction orders and reversible encodings together. Retained multiplicities support hereditary-scale observations and structure-preserving reductions. These capabilities are relevant to efficient model representation and neural-network research; the fixtures test exact mathematics, not end-to-end model compression or transformer throughput."
  },
  "stats": {
    "heading": "Exact statistical inference and extreme-scale probability",
    "intro": "Use exact rational probabilities, verified statistical conditions and certified intervals to avoid underflow and unnecessary sampling for supported distributions. Hereditary counts, moments and structured transition horizons can remain exact without requiring an equally large dataset or exponent expansion."
  },
  "symbolic": {
    "heading": "Exact symbolic differentiation and certified optimization",
    "intro": "Retain exact expressions and hereditary parameters, differentiate sparse structures and verify feasible points and scoped global bounds. Exact gradients, Hessian-vector products and structured loss are ingredients for research into neural and transformer optimization; these fixtures do not measure training speed or model quality."
  }
};
const casePresentationTitles={
  "cancel": "Verify a hereditary product and quotient",
  "mod": "Observe a finite remainder of a hereditary power",
  "padic": "Combine prime-local valuations and a certified lift",
  "complex": "Verify a complex norm without expanding the components",
  "radicals": "Cancel a proved nonzero algebraic factor",
  "count": "Count selections without enumerating them",
  "gf2": "Observe a binary polynomial at hereditary degree",
  "dynamics": "Sum matrix powers using verified finite order",
  "tensor": "Differentiate a weighted hereditary tensor",
  "deriv": "Differentiate with a retained hereditary coefficient",
  "real": "Correctly round a real power to 10,000 decimal places",
  "ode": "Verify an exact equilibrium over hereditary time",
  "moments": "Evaluate a moment at hereditary order",
  "opt": "Compute loss, gradient and curvature without dense expansion",
  "ntfactor": "Recover hereditary prime multiplicities from structured factors",
  "ntwide": "Discover and independently verify 256- and 521-bit prime certificates",
  "ntboundary": "Report a bounded ECPP miss without a false conclusion",
  "caedge": "Observe a fixed moving-edge window at hereditary time",
  "caanchor": "Count constrained histories by exact transfer",
  "capivot": "Count initial words satisfying hereditary-time observations",
  "catransfer": "Replace repeated constraint segments with an exact transfer power",
  "cacenter": "The boundary of the fixed-distance theorem",
  "proofroute": "Find a scoped implication without expanding the operand",
  "proofguard": "Independently validate a stored claim before admission",
  "proofreuse": "Reuse an admitted recurrence at measured lower work",
  "proofhereditary": "Independently replay a hereditary theorem",
  "proofeconomics": "Compare the cost of fresh derivation and cold reuse",
  "torder": "Certify a finite contraction-order cost frontier",
  "tlook": "Use bounded lookahead to improve a representation",
  "tlearn": "Prioritize encodings using measured full-frame savings",
  "sbeta": "Retain an exact CDF with a hereditary denominator",
  "srare": "Represent a tail below binary64 subnormal range",
  "sconvolve": "Compare exact distribution convolution routes",
  "sconfidence": "Certify both confidence-limit brackets",
  "sproof": "Admit an exact statistical moment as reusable knowledge",
  "olp": "Certify an optimum at a hereditary bound",
  "ocp": "Verify a zero-loss hereditary tensor patch",
  "osparse": "Optimize sparse exception coordinates exactly",
  "oproof": "Admit a verified optimization theorem"
};
function mathDomain(domain){
 const frontier=!!X.domains[domain],research=!!R.domains[domain],d=X.domains[domain]||R.domains[domain]||M.domains[domain],field=domain+'Case',c=d.cases.find(x=>x.key===state[field])||d.cases[0];
 const mark=c.scale.startsWith('Hereditary')?'Hereditary scale':'Supported exact or certified mathematics';
 const copy=domainPresentation[domain], caseTitle=casePresentationTitles[c.key]||c.title;
 const answer=esc(c.result);
 $('panel').innerHTML='<div class="eyebrow">'+mark+' · mathematical domains</div><h2>'+esc(copy.heading)+'</h2><p>'+esc(copy.intro)+'</p><div class="section-label">Explore a mathematical capability</div><div class="math-choices">'+d.cases.map(x=>'<button data-control="'+field+'" data-value="'+x.key+'" class="'+(x.key===c.key?'active':'')+'" aria-pressed="'+(x.key===c.key)+'">'+esc(x.label)+'</button>').join('')+'</div><div class="result math-result"><div class="section-label">Native recorded result</div><div class="math-formula">'+esc(c.formula)+'</div><div class="big'+(c.result.length>20?' long-answer':'')+'">'+answer+'</div><p>'+esc(c.detail)+'</p></div>'+researchComparison(c.comparison)+(c.lemma?'<div class="math-lemma"><div class="section-label">Applicable mathematical identity or proof condition</div><p>'+esc(c.lemma)+'</p></div>':'')+'<div class="notice">'+esc(c.scope)+'</div>'+bibliographyNote(domain);
 visual(frontier?'Exact mathematical structure':research?'Research mathematics':'Mathematical structure',caseTitle,'',{kind:frontier?'frontier':research?'research':'math',mode:c.scene},c);
 receipt({title:esc(caseTitle),description:esc(c.detail),source:c.source,expr:c.expr,actual:c.actual,question:c.question,extra:'Evidence: '+esc(c.source)+'. '+(c.sourceURL?'<a href="'+esc(c.sourceURL)+'">Pinned native verification record ↗</a> · ':'')+esc(c.scope)+(c.lemma?' <br><strong>Proof basis:</strong> '+esc(c.lemma):''),checkpoint:c.checkpoint||(frontier?X.checkpoint:research?R.checkpoint:M.checkpoint)});
}
function numbers(){mathDomain('numbers')}function algebra(){mathDomain('algebra')}function analysis(){mathDomain('analysis')}

function nt(){mathDomain('nt')}function ca(){mathDomain('ca')}function proof(){mathDomain('proof')}
function tensors(){mathDomain('tensors')}function stats(){mathDomain('stats')}function symbolic(){mathDomain('symbolic')}
function update(){document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===state.tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});({scale,ai,lab,files,compress,share,numbers,algebra,analysis,nt,ca,proof,tensors,stats,symbolic}[state.tab])();}
function hash(){let t=location.hash.slice(1);state.tab=['scale','ai','lab','files','compress','share','numbers','algebra','analysis','nt','ca','proof','tensors','stats','symbolic'].includes(t)?t:'scale';update();}
window.addEventListener('hashchange',hash);
$('panel').addEventListener('click',ev=>{let b=ev.target.closest('[data-control]');if(!b)return;let k=b.dataset.control;state[k]=['obs','scale'].includes(k)?Number(b.dataset.value):b.dataset.value;update();let next=$('panel').querySelector('[data-control="'+k+'"][data-value="'+b.dataset.value+'"]');next?.focus({preventScroll:true});});
// The WebGL plates renderer is shared by every demonstration.
hash();
