/* Native mathematical acquisition example: no foreign evaluator or network.
 * Optional argument: one supported caller-owned corpus JSONL file. */
#include "spatial_calculator.h"
#include "spatial_core.h"
#include "knowledge_corpus_index.h"
#include "crypto_native.h"
#include <inttypes.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WORK UINT64_C(180000000)
static int query(g_spatial *s,const char *expr,const g_knowledge_semantic_index *index,
                 unsigned allowed,unsigned expected_method) {
    g_knowledge_corpus_candidate candidates[16];
    g_knowledge_math_result r={0};
    g_knowledge_semantic_receipt receipt={0};
    s->gov->remaining=WORK;
    g_status st=g_begin(s->gov);
    if(!st) st=g_knowledge_math_resolve_expression(s,index,
        index?candidates:NULL,index?16:0,8,expr,strlen(expr),
        200000,WORK,allowed,NULL,&r,&receipt);
    printf("%s: status=%u found=%u verified=%u reused=%u method=%u "
           "work=%" PRIu64 " index=%" PRIu64 " source_replay=%" PRIu64 "\n",
           expr,(unsigned)st,r.result.found,r.result.proof.verified,
           r.result.proof.reused,r.method,WORK-s->gov->remaining,
           receipt.search_credits,receipt.verification_credits);
    int ok=!st&&r.result.found&&r.result.proof.verified&&
           (!expected_method||r.method==expected_method);
    s->gov->remaining=UINT64_MAX;
    if(r.result.proof.demand.subject.id) {
        if(g_begin(s->gov)||g_spatial_drop(s,r.result.proof.demand.subject)) ok=0;
    }
    return ok;
}
/* Prepare a bounded, local index once. The image and corpus bytes must
 * outlive the index view. The example reopens the same immutable image. */
static int local_corpus(g_spatial *s,const char *path) {
    FILE *f=fopen(path,"rb");
    if(!f) return 0;
    char *doc=malloc(1024*1024);
    if(!doc) { fclose(f);return 0; }
    size_t n=fread(doc,1,1024*1024,f);
    int ok=n>0&&n<1024*1024&&!ferror(f)&&feof(f);
    fclose(f);
    if(!ok) { free(doc);return 0; }
    g_knowledge_corpus_locator rows[512];
    g_knowledge_corpus_source src={.bytes=doc,.length=n,.rows=rows};
    unsigned char image[32768];size_t bytes=0;
    g_knowledge_semantic_index index={0};
    s->gov->remaining=WORK;
    g_status st=g_knowledge_corpus_index_build(s->gov,doc,n,rows,512,
        &src.count,src.document);
    if(!st)st=g_begin(s->gov);
    if(!st)st=g_knowledge_semantic_build(s,&src,1,image,sizeof image,&bytes);
    if(!st)st=g_begin(s->gov);
    if(!st)st=g_knowledge_semantic_open(s,&src,1,image,bytes,&index);
    printf("Local source: status=%u rows=%zu index_bytes=%zu\n",
           (unsigned)st,src.count,bytes);
    /* For the bundled elementary Fungrim adapter, this needs a novel
     * chain-rule specialization rather than exact compiled reuse. */
    ok=!st&&query(s,"integral(3*x**2*cos(x**3),x)",&index,G_MATH_ALLOW_LOOKUP,0);
    free(doc);return ok;
}
/* NMI1 transports typed operand slots and attribution, not proof authority. */
static int interchange(g_spatial*s) {
    const char *csv="1,1,2,5,14,42,132,429,1430,4862,16796,58786,208012,742900,2674440,9694845";
    const char *locator="sample sequence, origin zero";
    unsigned char digest[32];char doc[65],stmt[65],request[256],exported[512];
    g_holo_handle in[2]={0},slots[6]={0};
    g_knowledge_interchange_result r={0};g_calc_result limits;
    size_t written=0,nslots=0;
    s->gov->remaining=WORK;
    g_status st=nc_hash(s->gov,NC_SHA256,csv,strlen(csv),digest,32);
    if(!st)for(unsigned j=0;j<32;j++)snprintf(doc+2*j,3,"%02x",digest[j]);
    if(!st)st=nc_hash(s->gov,NC_SHA256,locator,strlen(locator),digest,32);
    if(!st)for(unsigned j=0;j<32;j++)snprintf(stmt+2*j,3,"%02x",digest[j]);
    if(!st)st=g_begin(s->gov);
    if(!st)st=g_knowledge_import_samples(s,G_KNOWLEDGE_SAMPLES_CSV,csv,strlen(csv),in);
    const char *caps="vector.of_four(0,0,2,2)";
    if(!st)st=g_begin(s->gov);
    if(!st)st=g_expression_parse_typed(s,caps,strlen(caps),NULL,0,&limits,NULL);
    if(!st)in[1]=limits.value;
    if(!st)snprintf(request,sizeof request,"NMI1 D %s %s discovery.math_recipe_discover 0 1",doc,stmt);
    if(!st)st=g_begin(s->gov);
    if(!st)st=g_knowledge_interchange_import(s,request,strlen(request),in,2,
        G_KNOWLEDGE_INTERCHANGE_VERIFY,WORK,&r);
    if(!st&&r.verified)st=g_begin(s->gov);
    if(!st&&r.verified)st=g_knowledge_interchange_export(s,r.demand.subject,exported,
        sizeof exported,&written,slots,6,&nslots);
    printf("NMI1 typed discovery: status=%u verified=%u exported_slots=%zu\n",
           (unsigned)st,r.verified,nslots);
    int ok=!st&&r.verified&&nslots==3;
    s->gov->remaining=UINT64_MAX;
    g_holo_handle owned[]={r.demand.subject,r.candidate,in[0],in[1]};
    for(size_t j=0;j<sizeof owned/sizeof owned[0];j++)
        if(owned[j].id&&(g_begin(s->gov)||g_spatial_drop(s,owned[j])))ok=0;
    for(size_t j=0;j<nslots;j++)if(g_begin(s->gov)||g_spatial_drop(s,slots[j]))ok=0;
    return ok;
}
int main(int argc,char **argv) {
    if(argc>2) return 2;
    g_ctx *g=calloc(1,sizeof *g);
    if(!g)return 2;
    g_spatial s;g_init(g,UINT64_MAX,256u<<20);g_spatial_init(&s,g);
    if(g_arena(g,512,128,1)||g_spatial_logical_config(&s,UINT64_MAX))return 2;
    printf("Built-in verified recipes: %zu\n",g_knowledge_builtin_count());
    int ok=query(&s,"integral(cos(x),x)",NULL,G_MATH_ALLOW_NATIVE,5);
    ok=query(&s,"integral(cos(z),z)",NULL,G_MATH_ALLOW_NATIVE,5)&&ok;
    ok=query(&s,"integral(1/(1+x**4),x)",NULL,G_MATH_ALLOW_NATIVE,5)&&ok;
    ok=query(&s,"integral(exp(2*x)*cos(3*x),x)",NULL,G_MATH_ALLOW_NATIVE,6)&&ok;
    ok=query(&s,"integral(exp(3*x)*sin(7*x),x)",NULL,G_MATH_ALLOW_NATIVE,6)&&ok;
    const char *integrand="exp(2*x)*cos(3*x)";
    g_knowledge_math_result plan={0};
    g->remaining=WORK;
    g_status st=g_begin(g);
    if(!st)st=g_knowledge_math_plan(&s,NULL,0,0,integrand,strlen(integrand),
        'x',200000,WORK,G_MATH_ALLOW_NATIVE,NULL,&plan);
    printf("Inspect-only plan: status=%u first=%u preprocess=%" PRIu64
           " native_quote=%" PRIu64 "\n",(unsigned)st,plan.first,
           plan.preprocessing,plan.estimate[G_MATH_NATIVE]);
    ok=ok&&!st&&plan.first==G_MATH_NATIVE;
    if(argc==2)ok=local_corpus(&s,argv[1])&&ok;
    ok=interchange(&s)&&ok;
    g->remaining=UINT64_MAX;
    if(g_spatial_clear(&s)||g_arena_clear(g)||g->live)ok=0;
    free(g);return ok?0:1;
}
