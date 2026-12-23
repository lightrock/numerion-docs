/* Selected published native evidence. See evidence.html for source paths and scope. */
window.NUMERION_INFRA_EVIDENCE = {
 checkpoint:"5e73afaa22b0e60ca5543b7c608e3146a4d9524e",
 file:{
  tower:{inputBytes:1075198872,snapshotBytes:1075198872,peakAccountedBytes:185833,seconds:2.962,fullSeconds:8.117,maxRssKiB:8704,result:659,checkpoint:"c910776dfd13292102c8e46df680bd276084beb2",source:"evidence/hereditary-frontier-01/file-backed.txt; evidence/hereditary-frontier-01/file-runtime.txt; evidence/hereditary-frontier-01/README.md"},
  huge:{inputBytes:1138000000,virtualRadicandBytes:52576000000000000,peakAccountedBytes:138044,seconds:3.091,result:21,snapshotBytes:1138000000,source:"evidence/ARCH-CLOSURE-37.md"},
  tiles:{inputBytes:134217731,bulkTileBytes:65536,smallTileBytes:4096,bulkCalls:2049,smallCalls:32769,bulkPeak:69860,smallPeak:8420,credits:268505314,source:"evidence/ARCH-CLOSURE-37.md"},
  durable:{exponent:1000,savedBytes:2685,residue:269165086,mixedResidue:281185612,source:"evidence/real-workload-01/workloads.jsonl"}
 },
 codec:{
  reloc:{inputBytes:2640,direct:281,winner:111,source:"evidence/compression-bit-features-02/README.md",codec:"delta2/24"},
  tensor:{inputBytes:32768,direct:3421,winner:375,prior:463,source:"evidence/gpt-math-tensor-cyclic-radix-01/README.md",codec:"NMX1"},
  binary:{inputBytes:158632,direct:63131,winner:63131,xz:60484,zlib:70187,source:"evidence/real-workload-01/workloads.jsonl",codec:"NLC1"},
  fallback:{inputBytes:3253,direct:3289,winner:3289,source:"evidence/compression-bit-features-02/README.md",codec:"raw frame"}
 },
 lookup:{
  resident:{bytes:655360,importReads:1,queries:28,subsequentReads:0,unseeded:359299,resident:1690,source:"evidence/ARCH-COMMON-03.md"},
  durable:{generate:41433,cold:6630,warm:6,source:"evidence/EN-PASSANT-LOOKUP-03.md"},
  hereditary:{bytes:2698,load:10582,product:10154,direct:21965,residue:10,source:"evidence/arch-design-129-durable-sequence-histograms/README.md"},
  spool:{spoolChecks:1466,taskChecks:454,source:"evidence/DURABLE-TASK-06.md"},
  parallel:{graphNodes:7,lanes:4,accepted:3,retried:1,localWaves:2,checks:1029,mixedChecks:306,checkpoint:"PQAC-09",source:"PQAC-09 recorded native fixture · public summary: ../native-work.html#parallel-recovery"}
 },
 architecture:"docs/HIERARCHICAL_EXECUTION.md"
};
