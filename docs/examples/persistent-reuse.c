/* Learn a verified parameterized sum, persist its proof and locator,
 * then reuse it in a completely new process with the terms permuted. */
#define _POSIX_C_SOURCE 200809L
#include "spatial_calculator.h"
#include "spatial_core.h"
#include "spatial_integer.h"
#include <fcntl.h>
#include <inttypes.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#define CAP UINT64_C(180000000)
#define LIMIT (32u<<20)
#define P "matrix.from_vector(1,4,vector.of_four(0,1,0,0))"
#define Q7 "matrix.from_vector(3,4,vector.concat(vector.concat(vector.of_four(0,1,1,0),vector.of_four(0,1,0,1)),vector.of_four(0,7,0,0)))"
#define Q8 "matrix.from_vector(3,4,vector.concat(vector.concat(vector.of_four(0,1,1,0),vector.of_four(0,1,0,1)),vector.of_four(0,8,0,0)))"
static const char *name="analysis.rational.family_telescoper";
static int eval(g_spatial*s,const char*e,const g_holo_handle*in,size_t n,g_holo_handle*out) {
    g_calc_result r;g_status st=g_begin(s->gov);
    if(!st)st=g_expression_parse_typed(s,e,strlen(e),in,n,&r,NULL);
    if(st){fprintf(stderr,"Expression status %u: %s\n",(unsigned)st,e);return 0;}
    *out=r.value;return 1;
}
static int drop(g_spatial*s,g_holo_handle h) {
    return !h.id||(!g_begin(s->gov)&&!g_spatial_drop(s,h));
}
static int scalar(g_spatial*s,const char*e,const g_holo_handle*in,size_t n,const char*want) {
    g_holo_handle h={0};char buf[64];size_t len=0;
    int ok=eval(s,e,in,n,&h)&&!g_begin(s->gov)&&
           !g_calculator_render(s,h,buf,sizeof buf,&len)&&len==strlen(want)&&
           !memcmp(buf,want,len);
    return drop(s,h)&&ok;
}
static int operands(g_spatial*s,g_holo_handle h[4],int reversed) {
    return eval(s,reversed?"record.pair(record.triple(" P "," Q8 ",-1),record.triple(" P "," Q7 ",1))":
              "record.pair(record.triple(" P "," Q7 ",1),record.triple(" P "," Q8 ",-1))",NULL,0,h)&&
           eval(s,"vector.of_one(0)",NULL,0,h+1)&&
           eval(s,"vector.of_five(0,0,1,1,0)",NULL,0,h+2);
}
static int image_file(int dir,const char*name,unsigned char*p,size_t cap,size_t*n,int save) {
    int fd=openat(dir,name,save?O_WRONLY|O_CREAT|O_EXCL:O_RDONLY,0600);
    if(fd<0){perror(name);return 0;}
    size_t at=0,limit=save?*n:cap;
    while(at<limit){
        ssize_t got=save?write(fd,p+at,limit-at):read(fd,p+at,limit-at);
        if(got<0){close(fd);return 0;}
        if(!got)break;
        at+=(size_t)got;
    }
    unsigned char extra;int ok=save?at==limit:at>0&&read(fd,&extra,1)==0;
    if(save&&fsync(fd))ok=0;
    if(close(fd))ok=0;
    if(!save)*n=at;
    return ok;
}
int main(int argc,char**argv) {
    if(argc!=3||(strcmp(argv[1],"learn")&&strcmp(argv[1],"reuse"))){
        fprintf(stderr,"Usage: %s learn|reuse DIRECTORY\n",argv[0]);return 2;
    }
    int learn=!strcmp(argv[1],"learn"),fd=open(argv[2],O_RDONLY|O_DIRECTORY);
    if(fd<0){perror(argv[2]);return 2;}
    g_ctx*g=calloc(1,sizeof *g);if(!g)return 2;
    g_spatial s;g_init(g,UINT64_MAX,256u<<20);g_spatial_init(&s,g);
    if(g_arena(g,512,128,1)||g_spatial_logical_config(&s,UINT64_MAX)||
       g_spatial_disk_config(&s,fd,LIMIT))return 2;
    g_holo_handle h[4]={0};
    g_knowledge_recipe_profile profiles[8]={0};
    g_knowledge_recipe_bank bank={profiles,0,8};
    g_knowledge_recipe_archive archive={.dir=fd,.record_limit=LIMIT,
        .write_id=learn?761408:0,.save_work=CAP,.future_sessions=8,
        .flags=learn?G_RECIPE_ARCHIVE_EXPLORE:0};
    unsigned char economics[8192],locators[256];size_t en=0,ln=0;
    g_knowledge_proof_index index={0};
    int ok=operands(&s,h,!learn);
    if(!learn&&ok)ok=image_file(fd,"economics.nre",economics,sizeof economics,&en,0)&&
        image_file(fd,"proof.npk",locators,sizeof locators,&ln,0)&&
        !g_begin(g)&&!g_knowledge_recipe_bank_import(&s,economics,en,&bank)&&
        !g_begin(g)&&!g_knowledge_proof_index_open(&s,locators,ln,&index);
    g_knowledge_interchange_result result={0};
    g_knowledge_recipe_receipt receipt={0};g_knowledge_proof_hits hits={0};
    const char*request=learn?"discover(v0,v1,v2)":name;
    g->remaining=CAP;g_status st=ok?g_begin(g):G_INVALID;
    if(!st)st=g_knowledge_recipe_resolve_budgeted(&s,request,strlen(request),h,3,
        NULL,0,&archive,learn?NULL:&index,CAP,CAP,
        learn?G_RECIPE_ALLOW_NATIVE:G_RECIPE_ALLOW_COLD,&bank,&result,&receipt,&hits);
    printf("%s: status=%u route=%u verified=%u reused=%u saved=%u work=%" PRIu64 "\n",
           argv[1],(unsigned)st,receipt.selected,result.verified,result.reused,
           receipt.saved,CAP-g->remaining);
    ok=ok&&!st&&result.verified&&(learn?receipt.saved:receipt.selected==G_RECIPE_COLD);
    g->remaining=UINT64_MAX;
    h[3]=result.candidate;
    if(ok)ok=scalar(&s,"analysis.rational.verify_family_telescoper(v0,v1,v2,v3)",h,4,"1")&&
        scalar(&s,"number.rational_compare(analysis.rational.family_evaluate(record.field(v3,2),2^(2^(2^(2^65536)))),1/(2^(2^(2^(2^65536)))+7))",h,4,"0");
    if(ok&&learn){
        uint64_t key=0;
        ok=!g_begin(g)&&!g_knowledge_proof_key(&s,name,strlen(name),h,3,&key);
        g_knowledge_proof_locator row={key,archive.write_id};
        ok=ok&&!g_begin(g)&&!g_knowledge_proof_index_build(&s,&row,1,locators,sizeof locators,&ln)&&
            !g_begin(g)&&!g_knowledge_recipe_bank_export(&s,&bank,economics,sizeof economics,&en)&&
            image_file(fd,"economics.nre",economics,sizeof economics,&en,1)&&
            image_file(fd,"proof.npk",locators,sizeof locators,&ln,1);
    }
    if(ok)printf("Independent verification: exact result 1/(S+7); index=%zu bytes; economics=%zu bytes\n",ln,en);
    g->remaining=UINT64_MAX;
    ok=drop(&s,result.demand.subject)&&ok;
    for(unsigned j=0;j<4;j++)ok=drop(&s,h[j])&&ok;
    if(g_spatial_clear(&s)||g_arena_clear(g)||g->live)ok=0;
    free(g);close(fd);return ok?0:1;
}
