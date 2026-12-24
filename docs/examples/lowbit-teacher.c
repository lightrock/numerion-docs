/* Native, reproducible bounded low-bit experiment. C11 + libm only.
 * A 64-coordinate fixed-point teacher and packed student share the exact
 * integer Gram objective. Independent full residual replay verifies it.
 * No pretrained model, GPU kernel, or proprietary training data required.
 */
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <limits.h>
enum { D=64, O=96, NC=128, QN=128, FS=5, HDR=12 };
typedef struct { int16_t v[D]; } Vec;
typedef struct { int64_t v[D][D]; } Gram;
typedef struct { unsigned mode; int scale,offset; int q[D]; } Row;
typedef struct { uint8_t *p; size_t n; unsigned rows,mode; } Frame;
typedef struct { unsigned n; unsigned f[FS]; unsigned y; } Sample;
static uint32_t rng;
static unsigned long long proposals;
static void die(const char *s){fprintf(stderr,"%s\n",s);exit(1);}
#define CHECK(x) do {if(!(x))die("check failed: " #x);}while(0)
static void *alloc(size_t n){void *p=calloc(1,n);CHECK(p);return p;}
static uint32_t next(void){rng^=rng<<13;rng^=rng>>17;rng^=rng<<5;return rng;}
static int rnd(int n){return (int)(next()%(unsigned)n);}
static int abs_i(int x){return x<0?-x:x;}
static int paired_mode(unsigned m){return m==0||m==4;}
static int affine_mode(unsigned m){return m==3||m==4;}
static int scale_step(unsigned m){return m==3?4:1;}
static int scale_cap(unsigned m){return affine_mode(m)?255*scale_step(m):10922;}
static unsigned groups(unsigned mode){return paired_mode(mode)?D/2:D;}
static unsigned levels(unsigned mode){return (mode==2||mode==3)?4:2;}
static int level(unsigned mode,unsigned code){return (mode==2||mode==3)?(int)(2*code)-3:(int)(2*code)-1;}
static unsigned code(unsigned mode,int q){return (unsigned)(q+((mode==2||mode==3)?3:1))/2;}
static unsigned pos(unsigned mode,unsigned i){return paired_mode(mode)?2*i:i;}
static unsigned width(unsigned mode){return (mode==2||mode==3)?2:1;}
static size_t payload(unsigned mode){return (groups(mode)*width(mode)+7)/8;}
static size_t stride(unsigned mode){return 2+payload(mode);}
static int dot(const Vec *a,const Vec *b){int z=0;for(int i=0;i<D;i++)z+=(int)a->v[i]*b->v[i];return z;}
static void gram_add(Gram *g,const Vec *x){for(int i=0;i<D;i++)if(x->v[i])for(int j=0;j<D;j++)g->v[i][j]+=(int64_t)x->v[i]*x->v[j];}
static int64_t gram_loss(const Gram *g,const Vec *t,const Row *r){
    int64_t s=0;int e[D];for(int i=0;i<D;i++)e[i]=r->offset+r->scale*r->q[i]-t->v[i];
    for(int i=0;i<D;i++)for(int j=0;j<D;j++)s+=(int64_t)e[i]*g->v[i][j]*e[j];
    CHECK(s>=0);return s;
}
static int64_t plain_loss(const Vec *t,const Row *r){
    int64_t s=0;for(int i=0;i<D;i++){int64_t e=r->offset+r->scale*r->q[i]-t->v[i];s+=e*e;}return s;
}
/* Pack the actual candidate, rather than estimating its compressed size.
 * NQ01: magic, dimension, row count LE16, mode, reserved bytes.
 * Rows: LE16 positive scale, or in affine modes two bytes for scale
 * and signed offset, followed by packed two-bit/one-bit code indices.
 * Modes 0 and 4 tie adjacent coordinates. Modes 3 and 4 are affine.
 */
static Frame frame_new(unsigned mode,unsigned rows){
    CHECK(mode<=4&&rows&&rows<=65535);Frame f={0};f.mode=mode;f.rows=rows;
    f.n=HDR+(size_t)rows*stride(mode);f.p=alloc(f.n);
    memcpy(f.p,"NQ01",4);f.p[4]=D;f.p[5]=(uint8_t)rows;f.p[6]=(uint8_t)(rows>>8);f.p[7]=(uint8_t)mode;return f;
}
static void pack(Frame *f,unsigned row,const Row *r){
    CHECK(row<f->rows&&f->mode==r->mode&&r->scale>0&&r->scale<=10922);
    uint8_t *p=f->p+HDR+row*stride(r->mode);
    if(affine_mode(r->mode)){int step=scale_step(r->mode);CHECK(r->scale%step==0&&r->scale<=scale_cap(r->mode)&&r->offset%step==0&&r->offset>=-128*step&&r->offset<=127*step);p[0]=(uint8_t)(r->scale/step);p[1]=(uint8_t)(r->offset/step);}
    else{CHECK(!r->offset);p[0]=(uint8_t)r->scale;p[1]=(uint8_t)(r->scale>>8);}memset(p+2,0,payload(r->mode));
    for(unsigned i=0;i<groups(r->mode);i++){
        unsigned k=pos(r->mode,i),b=i*width(r->mode),c=code(r->mode,r->q[k]);
        CHECK(c<levels(r->mode));if(paired_mode(r->mode))CHECK(r->q[k]==r->q[k+1]);p[2+b/8]|=(uint8_t)(c<<(b%8));
    }
}
static int unpack(const uint8_t *p,size_t n,unsigned row,Vec *out){
    if(n<HDR||memcmp(p,"NQ01",4)||p[4]!=D||p[7]>4||p[8]||p[9]||p[10]||p[11])return 0;
    unsigned rows=p[5]+256u*p[6],m=p[7];if(row>=rows||n!=HDR+(size_t)rows*stride(m))return 0;
    p+=HDR+(size_t)row*stride(m);unsigned s=affine_mode(m)?(unsigned)scale_step(m)*p[0]:p[0]+256u*p[1];int offset=affine_mode(m)?scale_step(m)*((int)p[1]-(p[1]>=128?256:0)):0;if(!s||s>10922)return 0;
    for(unsigned i=0;i<groups(m);i++){
        unsigned b=i*width(m),k=pos(m,i),c=(p[2+b/8]>>(b%8))&(levels(m)-1);
        int v=offset+(int)s*level(m,c);out->v[k]=(int16_t)v;if(paired_mode(m))out->v[k+1]=(int16_t)v;
    }return 1;
}
/* Sparse packed inference: s * sum(code * activation) + o * sum(activation).
 * No decoded matrix and no teacher are needed by this calculation. The
 * frame must have passed the independent shape/byte decoder on admission.
 */
static int packed_sparse(const Frame *f,unsigned row,const Sample *x){
    unsigned m=f->mode;const uint8_t *p=f->p+HDR+row*stride(m);
    int scale=affine_mode(m)?scale_step(m)*p[0]:p[0]+256*p[1];
    int offset=affine_mode(m)?scale_step(m)*((int)p[1]-(p[1]>=128?256:0)):0;
    int sum=0;for(unsigned i=0;i<x->n;i++){
        unsigned k=paired_mode(m)?x->f[i]/2:x->f[i],b=k*width(m);
        sum+=level(m,(p[2+b/8]>>(b%8))&(levels(m)-1));
    }return scale*sum+offset*(int)x->n;
}
static Row nearest_affine(const Vec *t,unsigned m){
    Row best={0};best.mode=m;int step=scale_step(m);int64_t bestloss=INT64_MAX;int sum=0,lo=32767,hi=-32767;
    for(unsigned i=0;i<D;i++){int x=t->v[i];sum+=x;if(x<lo)lo=x;if(x>hi)hi=x;}
    int centers[]={0,sum/(step*D),(hi+lo)/(2*step),lo/step,hi/step};
    for(unsigned z=0;z<sizeof(centers)/sizeof(*centers);z++)for(int adjust=-8;adjust<=8;adjust+=4){
        int o=centers[z]+adjust;if(o< -128)o=-128;if(o>127)o=127;
        for(int sc=step;sc<=scale_cap(m);sc+=step){Row r={0};r.mode=m;r.offset=step*o;r.scale=sc;
            for(unsigned u=0;u<groups(m);u++){unsigned i=pos(m,u);int64_t bc=INT64_MAX;for(unsigned c=0;c<levels(m);c++){int q=level(m,c),e=r.offset+sc*q-t->v[i];int64_t loss=(int64_t)e*e;if(paired_mode(m)){e=r.offset+sc*q-t->v[i+1];loss+=(int64_t)e*e;}if(loss<bc){bc=loss;r.q[i]=q;if(paired_mode(m))r.q[i+1]=q;}}}
            int64_t loss=plain_loss(t,&r);if(loss<bestloss){bestloss=loss;best=r;}
        }
    }return best;
}
static Row nearest(const Vec *t,unsigned m){
    if(affine_mode(m))return nearest_affine(t,m);
    Row best={0};best.mode=m;int bound=1;
    for(int i=0;i<D;i++)if(abs_i(t->v[i])>bound)bound=abs_i(t->v[i]);
    if(bound>10922)bound=10922;
    int64_t loss=INT64_MAX;
    for(int s=1;s<=bound;s++){
        Row r={0};r.mode=m;r.scale=s;
        for(unsigned u=0;u<groups(m);u++){
            unsigned i=pos(m,u);int64_t bestc=INT64_MAX;int b=0;
            for(unsigned c=0;c<levels(m);c++){
                int q=level(m,c),e=s*q-t->v[i];int64_t cost=(int64_t)e*e;
                if(paired_mode(m)){e=s*q-t->v[i+1];cost+=(int64_t)e*e;}
                if(cost<bestc){bestc=cost;b=q;}
            }r.q[i]=b;if(paired_mode(m))r.q[i+1]=b;
        }
        int64_t c=plain_loss(t,&r);if(c<loss){loss=c;best=r;}
    }return best;
}
/* Collapse tied coordinates into the Gram system without changing its
 * objective. Search every code assignment in each group of four reduced
 * coordinates, with all external choices held fixed. No exponential scan
 * of an entire 64-coordinate codebook. Each block is exactly optimal
 * conditional on its surroundings; global optimality is NOT claimed.
 */
static int64_t reduced_entry(const Gram *g,unsigned m,unsigned a,unsigned b){
    unsigned i=pos(m,a),j=pos(m,b);int64_t z=g->v[i][j];
    if(paired_mode(m))z+=g->v[i+1][j]+g->v[i][j+1]+g->v[i+1][j+1];
    return z;
}
static void group_order(const Gram *g,unsigned m,unsigned *order){
    unsigned n=groups(m);unsigned used[D]={0};
    for(unsigned p=0;p<n;p++){
        unsigned best=0;int64_t sc=-1;
        for(unsigned a=0;a<n;a++)if(!used[a]){
            int64_t z=0;
            if(p%4){for(unsigned u=p-p%4;u<p;u++){int64_t v=reduced_entry(g,m,a,order[u]);z+=v<0?-v:v;}}
            else z=reduced_entry(g,m,a,a);
            if(z>sc){sc=z;best=a;}
        }order[p]=best;used[best]=1;
    }
}
static void optimize_block(const Gram *g,const Vec *t,Row *r,const unsigned *a){
    unsigned m=r->mode,L=levels(m);int64_t h[4][4],grad[4]={0};int e[D];
    for(int i=0;i<D;i++)e[i]=r->offset+r->scale*r->q[i]-t->v[i];
    for(unsigned u=0;u<4;u++){
        unsigned i=pos(m,a[u]);
        for(int j=0;j<D;j++)grad[u]+=(g->v[i][j]+(paired_mode(m)?g->v[i+1][j]:0))*e[j];
        for(unsigned v=0;v<4;v++)h[u][v]=reduced_entry(g,m,a[u],a[v]);
    }
    int64_t best=0;unsigned bestidx=0;int changed=0;
    unsigned count=L*L*L*L;
    for(unsigned k=0;k<count;k++){
        unsigned x=k;int d[4];
        for(unsigned u=0;u<4;u++){d[u]=r->scale*(level(m,x%L)-r->q[pos(m,a[u])]);x/=L;}
        int64_t delta=0;
        for(unsigned u=0;u<4;u++){
            delta+=2*grad[u]*d[u]+h[u][u]*d[u]*d[u];
            for(unsigned v=0;v<u;v++)delta+=2*h[u][v]*d[u]*d[v];
        }
        proposals++;
        if(delta<best){best=delta;bestidx=k;changed=1;}
    }
    if(changed){
        int64_t before=gram_loss(g,t,r);
        for(unsigned u=0;u<4;u++){unsigned i=pos(m,a[u]);r->q[i]=level(m,bestidx%L);bestidx/=L;if(paired_mode(m))r->q[i+1]=r->q[i];}
        CHECK(gram_loss(g,t,r)==before+best);
    }
}
/* Exact minimizer of the integer scale quadratic for fixed code indices:
 * compare the two integers adjacent to (q^T G t)/(q^T G q).
 */
static void optimize_scale(const Gram *g,const Vec *t,Row *r){
    int64_t a=0,b=0;for(int i=0;i<D;i++)for(int j=0;j<D;j++){
        a+=(int64_t)r->q[i]*g->v[i][j]*r->q[j];b+=(int64_t)r->q[i]*g->v[i][j]*(t->v[j]-r->offset);
    }
    if(a<=0)return;
    int step=scale_step(r->mode),cap=scale_cap(r->mode);
    int64_t z=b/a/step*step;if(z<step)z=step;if(z>cap)z=cap;
    int s=r->scale;int64_t prev=gram_loss(g,t,r);
    for(int64_t v=z;v<=z+step&&v<=cap;v+=step){r->scale=(int)v;int64_t c=gram_loss(g,t,r);if(c<prev){prev=c;s=(int)v;}}
    r->scale=s;
}
static void optimize_offset(const Gram *g,const Vec *t,Row *r){
    if(!affine_mode(r->mode))return;
    int64_t a=0,b=0;for(unsigned i=0;i<D;i++)for(unsigned j=0;j<D;j++){a+=g->v[i][j];b+=g->v[i][j]*(t->v[j]-r->scale*r->q[j]);}
    if(a<=0)return;
    int step=scale_step(r->mode);int64_t o=b/a/step*step;if(o< -128*step)o=-128*step;if(o>127*step)o=127*step;int best=r->offset;int64_t cost=gram_loss(g,t,r);
    for(int64_t v=o-step;v<=o+step;v+=step)if(v>=-128*step&&v<=127*step){r->offset=(int)v;int64_t c=gram_loss(g,t,r);if(c<cost){cost=c;best=(int)v;}}
    r->offset=best;
}
static Row correct(const Gram *g,const Vec *t,Row r){
    unsigned a[D];group_order(g,r.mode,a);unsigned n=groups(r.mode);
    for(unsigned pass=0;pass<3;pass++){
        int64_t before=gram_loss(g,t,&r);
        for(unsigned p=0;p<n;p+=4)optimize_block(g,t,&r,a+p);
        optimize_scale(g,t,&r);optimize_offset(g,t,&r);
        int64_t after=gram_loss(g,t,&r);CHECK(after<=before);
        if(after==before)break;
        /* Reopen boundaries, thus permitting changes across prior blocks. */
        unsigned first=a[0];memmove(a,a+1,(n-1)*sizeof(*a));a[n-1]=first;
    }return r;
}
static int64_t replay(const Vec *teacher,const Vec *student,const Vec *x,unsigned n){
    int64_t z=0;for(unsigned i=0;i<n;i++){int64_t d=(int64_t)dot(teacher,x+i)-dot(student,x+i);z+=d*d;}return z;
}
static Frame quantize(const Vec *t,unsigned n,const Vec *xs,unsigned nx,unsigned m,unsigned correction,Vec *decoded){
    Gram g={0};for(unsigned i=0;i<nx;i++)gram_add(&g,xs+i);
    Frame f=frame_new(m,n);
    for(unsigned i=0;i<n;i++){
        Row baseline=nearest(t+i,m),r=correction?correct(&g,t+i,baseline):baseline;
        CHECK(gram_loss(&g,t+i,&r)<=gram_loss(&g,t+i,&baseline));
        pack(&f,i,&r);CHECK(unpack(f.p,f.n,i,decoded+i));
        for(int j=0;j<D;j++)CHECK(decoded[i].v[j]==r.offset+r.scale*r.q[j]);
        CHECK(replay(t+i,decoded+i,xs,nx)==gram_loss(&g,t+i,&r));
    }
    CHECK(!unpack(f.p,f.n-1,0,decoded));return f;
}
static unsigned symbol(unsigned char c){return c=='\n'?95:c>=32&&c<=126?c-32:0;}
static uint32_t hash(uint32_t x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;return x^(x>>16);}
static void features(const char *s,size_t i,Sample *x){
    unsigned a=i?(unsigned char)s[i-1]:0,b=i>1?(unsigned char)s[i-2]:0,c=i>2?(unsigned char)s[i-3]:0,d=i>3?(unsigned char)s[i-4]:0;
    x->n=FS;x->f[0]=0;x->f[1]=1+hash(a)%15;
    x->f[2]=16+hash(a+256*b)%16;x->f[3]=32+hash(a+256*b+65536*c)%16;
    x->f[4]=48+hash(a+256*b+65536*c+16777216*d)%16;x->y=symbol((unsigned char)s[i]);
}
static Sample *samples(const char *s,size_t *n){*n=strlen(s);Sample *p=alloc(*n*sizeof(*p));for(size_t i=0;i<*n;i++)features(s,i,p+i);return p;}
/* Generated original C-like source text, split by disjoint function IDs
 * and RNG seeds. Optional real source arguments replace these corpora.
 */
static char *corpus(unsigned start,unsigned n,uint32_t seed){
    char *p=alloc((size_t)n*512+1);size_t len=0;rng=seed;
    for(unsigned k=0;k<n;k++){
        unsigned id=start+k,a=1+rnd(20),b=1+rnd(30),c=1+rnd(10);
        const char *op[]={"+","-","^","|","&"};const char *variant=op[rnd(5)];int z=0;
        if(id%3==0)z=snprintf(p+len,(size_t)n*512+1-len,"int calc_%u(int x, int y) {\n    int value = x %s y;\n    if (value > %u) value = value - %u;\n    return value + %u;\n}\n",id,variant,a,b,c);
        else if(id%3==1)z=snprintf(p+len,(size_t)n*512+1-len,"unsigned step_%u(unsigned x) {\n    unsigned total = %u;\n    for (unsigned i = 0; i < %u; ++i) {\n        total = (total %s x) + i;\n    }\n    return total;\n}\n",id,a,b,variant);
        else z=snprintf(p+len,(size_t)n*512+1-len,"int bound_%u(int n) {\n    if (n < %u) return %u;\n    if (n > %u) return n - %u;\n    return n %s %u;\n}\n",id,a,b,b+a,c,variant,a);
        CHECK(z>0&&z<512);len+=(size_t)z;
    }return p;
}
static char *read_file(const char *name){
    FILE *f=fopen(name,"rb");CHECK(f);CHECK(!fseek(f,0,SEEK_END));long n=ftell(f);CHECK(n>0&&n<=2000000);rewind(f);
    char *s=alloc((size_t)n+1);CHECK(fread(s,1,(size_t)n,f)==(size_t)n);CHECK(!fclose(f));CHECK(strlen(s)==(size_t)n);return s;
}
static void train(const Sample *x,size_t n,Vec *out){
    double w[O][D]={{0}},logit[O];for(int epoch=0;epoch<4;epoch++)for(size_t j=0;j<n;j++){
        const Sample *s=x+j;double max=-1e100,sum=0;
        for(int k=0;k<O;k++){double z=0;for(unsigned i=0;i<s->n;i++)z+=w[k][s->f[i]];logit[k]=z;if(z>max)max=z;}
        for(int k=0;k<O;k++){logit[k]=exp(logit[k]-max);sum+=logit[k];}
        for(int k=0;k<O;k++){double d=(0.055/(1+0.35*epoch))*((k==(int)s->y)-logit[k]/sum);
            for(unsigned i=0;i<s->n;i++)w[k][s->f[i]]+=d;}
    }
    for(int k=0;k<O;k++)for(int j=0;j<D;j++){long z=lround(w[k][j]*256);CHECK(z>=-32767&&z<=32767);out[k].v[j]=(int16_t)z;}
}
static Vec *sample_vectors(const Sample *x,size_t n){
    CHECK(n<=200000);Vec *p=alloc(n*sizeof(*p));for(size_t i=0;i<n;i++)for(unsigned j=0;j<x[i].n;j++)p[i].v[x[i].f[j]]++;return p;
}
static void eval_model(const char *name,const Vec *t,const Vec *s,const Sample *test,size_t n,size_t bytes,int64_t cal,const Frame *frame){
    double ce=0,mse=0;size_t acc=0,agree=0;
    for(size_t i=0;i<n;i++){
        const Sample *x=test+i;double logits[O];int tb=INT_MIN,sb=INT_MIN;unsigned ti=0,si=0;
        for(unsigned k=0;k<O;k++){
            int a=0,b=0;for(unsigned j=0;j<x->n;j++){a+=t[k].v[x->f[j]];b+=s[k].v[x->f[j]];}
            if(frame){int direct=packed_sparse(frame,k,x);CHECK(direct==b);b=direct;}
            if(a>tb){tb=a;ti=k;}if(b>sb){sb=b;si=k;}double d=(a-b)/256.0;mse+=d*d;
            logits[k]=b/256.0;
        }double sum=0;for(unsigned k=0;k<O;k++)sum+=exp(logits[k]-sb/256.0);
        ce+=log(sum)+sb/256.0-logits[x->y];acc+=(si==x->y);agree+=(si==ti);
    }
    printf("model,%s,%zu,%.6f,%.9f,%.9f,%.9f,%.9f,%lld\n",name,bytes,8.0*bytes/(O*D),ce/n,(double)acc/n,(double)agree/n,mse/(n*O),(long long)cal);
}
static void byte_model(int argc,char **argv){
    char *a=argc==4?read_file(argv[1]):corpus(0,360,0x12345678),*b=argc==4?read_file(argv[2]):corpus(10000,90,0x98765432),*c=argc==4?read_file(argv[3]):corpus(20000,90,0xaadf1122);
    size_t nt,nc,ne;Sample *trainset=samples(a,&nt),*cal=samples(b,&nc),*test=samples(c,&ne);
    CHECK(nc<=200000&&ne>0);printf("corpus,%s,%zu,%zu,%zu\n",argc==4?"files":"generated-C",nt,nc,ne);
    Vec teacher[O],student[O];train(trainset,nt,teacher);Vec *xs=sample_vectors(cal,nc);
    eval_model("teacher16",teacher,teacher,test,ne,sizeof(teacher),0,NULL);
    for(unsigned m=1;m<=3;m++)for(unsigned fix=0;fix<2;fix++){
        Frame f=quantize(teacher,O,xs,(unsigned)nc,m,fix,student);int64_t loss=0;
        for(int i=0;i<O;i++)loss+=replay(teacher+i,student+i,xs,(unsigned)nc);
        char name[30];snprintf(name,sizeof name,"%s_%s",m==3?"2bit_affine":m==2?"2bit":"1bit",fix?"teacher":"scalar");
        eval_model(name,teacher,student,test,ne,f.n,loss,&f);free(f.p);
    }free(xs);free(trainset);free(cal);free(test);free(a);free(b);free(c);
}
/* Independent attention workload. Both a paired-coherent latent generator
 * and its unstructured control use identical dimensions and query counts.
 * Query calibration targets different key IDs from held-out queries.
 * All query and readout parameters are uncompressed; cache-only accounting.
 */
static void make_cache(Vec *k,Vec *v,int paired){
    for(unsigned j=0;j<NC;j++)for(unsigned i=0;i<D;i+=2){
        int a=rnd(81)-40,b=rnd(81)-40;
        k[j].v[i]=(int16_t)a;k[j].v[i+1]=(int16_t)(paired?a+rnd(9)-4:rnd(81)-40);
        v[j].v[i]=(int16_t)b;v[j].v[i+1]=(int16_t)(paired?b+rnd(9)-4:rnd(81)-40);
    }
}
static void make_queries(const Vec *k,Vec *q,unsigned half,int paired){
    for(unsigned j=0;j<QN;j++){
        unsigned target=half==2?j%NC:(j%(NC/2))+half*(NC/2);
        for(unsigned i=0;i<D;i+=2){
            int n=rnd(81)-40,m=paired?n+rnd(9)-4:rnd(81)-40;
            q[j].v[i]=(int16_t)(k[target].v[i]+n);q[j].v[i+1]=(int16_t)(k[target].v[i+1]+m);
        }
    }
}
static void make_probes(Vec *p,int paired){
    for(unsigned j=0;j<QN;j++)for(unsigned i=0;i<D;i+=2){
        int a=rnd(9)-4;p[j].v[i]=(int16_t)a;p[j].v[i+1]=(int16_t)(paired?a+rnd(3)-1:rnd(9)-4);
    }
}
static void attend(const Vec *k,const Vec *v,const Vec *q,double *out,unsigned *arg,double *logits){
    double best=-1e100,total=0;*arg=0;
    /* Constant scaling defines the controlled softmax temperature. */
    for(unsigned i=0;i<NC;i++){logits[i]=dot(k+i,q)/2000.0;if(logits[i]>best){best=logits[i];*arg=i;}}
    double a[NC];for(unsigned i=0;i<NC;i++){a[i]=exp(logits[i]-best);total+=a[i];}
    for(unsigned j=0;j<D;j++){double z=0;for(unsigned i=0;i<NC;i++)z+=a[i]*v[i].v[j];out[j]=z/total;}
}
static void eval_cache(const char *fixture,const char *name,const Vec *k,const Vec *v,const Vec *sk,const Vec *sv,const Vec *q,size_t bytes,int all_targets){
    double logm=0,outm=0;unsigned agree=0,top=0,topt=0;
    for(unsigned i=0;i<QN;i++){
        double a[D],b[D],l[NC],r[NC];unsigned x,y;
        attend(k,v,q+i,a,&x,l);attend(sk,sv,q+i,b,&y,r);
        agree+=(x==y);unsigned target=all_targets?i%NC:i%(NC/2)+NC/2;topt+=(x==target);top+=(y==target);
        for(unsigned j=0;j<NC;j++){double d=l[j]-r[j];logm+=d*d;}
        for(unsigned j=0;j<D;j++){double d=a[j]-b[j];outm+=d*d;}
    }
    printf("cache,%s,%s,%zu,%.6f,%.9f,%.9f,%.9f,%.9f,%.9f\n",fixture,name,bytes,8.0*bytes/(2*NC*D),(double)top/QN,(double)topt/QN,(double)agree/QN,logm/(QN*NC),outm/(QN*D));
}
static void cache_test(int paired){
    Vec k[NC],v[NC],sk[NC],sv[NC],cal[QN],test[QN],probes[QN];rng=0xa73b6538u;make_cache(k,v,paired);make_queries(k,cal,0,paired);make_queries(k,test,1,paired);make_probes(probes,paired);
    const char *fixture=paired?"paired":"unstructured";
    eval_cache(fixture,"teacher16",k,v,k,v,test,2*sizeof(k),0);
    for(unsigned m=0;m<=4;m++){if(m==3)continue;for(unsigned fix=0;fix<2;fix++){
        Frame a=quantize(k,NC,cal,QN,m,fix,sk),b=quantize(v,NC,probes,QN,m,fix,sv);
        char name[30];snprintf(name,sizeof name,"%s_%s",m==4?"paired_affine":m==0?"pairedsign":m==1?"1bit":"2bit",fix?"teacher":"scalar");
        eval_cache(fixture,name,k,v,sk,sv,test,a.n+b.n,0);free(a.p);free(b.p);
    }}
}
/* Joint value correction: use actual teacher attention outputs, not just
 * isolated value-vector reconstruction. Softmax probabilities are rounded
 * to fixed-point integers summing to 1024, so the fitting objective can
 * be checked exactly. No teacher data is added to the deployed frame.
 */
enum { AS=1024 };
typedef struct { int a[QN][NC]; int64_t residual[QN][D],ridge[NC]; } Joint;
static void attention_codes(const Vec *k,const Vec *q,int *a){
    double l[NC],mx=-1e100,z=0;for(unsigned i=0;i<NC;i++){l[i]=dot(k+i,q)/2000.0;if(l[i]>mx)mx=l[i];}
    for(unsigned i=0;i<NC;i++){l[i]=exp(l[i]-mx);z+=l[i];}
    int total=0;double rem[NC];for(unsigned i=0;i<NC;i++){double x=AS*l[i]/z;a[i]=(int)x;rem[i]=x-a[i];total+=a[i];}
    while(total<AS){unsigned b=0;for(unsigned i=1;i<NC;i++)if(rem[i]>rem[b])b=i;a[b]++;rem[b]=-1;total++;}
    CHECK(total==AS);
}
static int64_t joint_loss(const Joint *j,const Vec *v,const Row *rows){
    int64_t z=0;for(unsigned q=0;q<QN;q++)for(unsigned d=0;d<D;d++)z+=j->residual[q][d]*j->residual[q][d];
    for(unsigned i=0;i<NC;i++)z+=j->ridge[i]*plain_loss(v+i,rows+i);
    return z;
}
static void joint_grad(const Joint *j,const Vec *target,const Row *r,unsigned idx,int64_t *grad,int64_t *h){
    *h=j->ridge[idx];for(unsigned d=0;d<D;d++)grad[d]=j->ridge[idx]*(r->offset+r->scale*r->q[d]-target->v[d]);
    for(unsigned q=0;q<QN;q++){int a=j->a[q][idx];*h+=(int64_t)a*a;
        for(unsigned d=0;d<D;d++)grad[d]+=(int64_t)a*j->residual[q][d];}
}
static void apply_joint(Joint *j,unsigned idx,Row *r,const Row *nextrow){
    for(unsigned q=0;q<QN;q++){int a=j->a[q][idx];for(unsigned d=0;d<D;d++)j->residual[q][d]+=(int64_t)a*(nextrow->offset+nextrow->scale*nextrow->q[d]-r->offset-r->scale*r->q[d]);}
    *r=*nextrow;
}
static void joint_row(Joint *j,const Vec *v,Row *r,unsigned idx){
    int64_t grad[D],h;joint_grad(j,v+idx,r,idx,grad,&h);if(!h)return;
    Row nr=*r;unsigned m=r->mode;
    for(unsigned u=0;u<groups(m);u++){
        unsigned i=pos(m,u);int64_t best=0;int b=r->q[i];
        for(unsigned k=0;k<levels(m);k++){
            int q=level(m,k),d=r->scale*(q-r->q[i]);int64_t delta=2*grad[i]*d+h*d*d;
            if(paired_mode(m)){d=r->scale*(q-r->q[i+1]);delta+=2*grad[i+1]*d+h*d*d;}
            if(delta<best){best=delta;b=q;}
        }nr.q[i]=b;if(paired_mode(m))nr.q[i+1]=b;
    }apply_joint(j,idx,r,&nr);
    joint_grad(j,v+idx,r,idx,grad,&h);int64_t a=0,b=0;
    for(unsigned i=0;i<D;i++){a+=h*r->q[i]*r->q[i];b+=grad[i]*r->q[i];}
    if(!a)return;
    int step=scale_step(m);int64_t s=(r->scale-b/a)/step*step;int bs=r->scale;int64_t best=0;
    for(int64_t x=s-step;x<=s+step;x+=step)if(x>=step&&x<=scale_cap(m)){int64_t d=x-r->scale,delta=2*b*d+a*d*d;if(delta<best){best=delta;bs=(int)x;}}
    nr=*r;nr.scale=bs;apply_joint(j,idx,r,&nr);
    if(affine_mode(m)){joint_grad(j,v+idx,r,idx,grad,&h);a=h*D;b=0;for(unsigned d=0;d<D;d++)b+=grad[d];
        if(a){int64_t o=(r->offset-b/a)/step*step;int bo=r->offset;best=0;for(int64_t x=o-step;x<=o+step;x+=step)if(x>=-128*step&&x<=127*step){int64_t d=x-r->offset,delta=2*b*d+a*d*d;if(delta<best){best=delta;bo=(int)x;}}nr=*r;nr.offset=bo;apply_joint(j,idx,r,&nr);}}
}
static Frame joint_values(const Vec *k,const Vec *v,const Vec *sk,const Vec *cal,unsigned m,Vec *sv){
    Row rows[NC];Joint *j=alloc(sizeof(*j));
    int64_t truth[QN][D]={{0}};
    for(unsigned i=0;i<NC;i++)rows[i]=nearest(v+i,m);
    for(unsigned q=0;q<QN;q++){
        int t[NC];attention_codes(k,cal+q,t);attention_codes(sk,cal+q,j->a[q]);
        for(unsigned i=0;i<NC;i++)for(unsigned d=0;d<D;d++){
            truth[q][d]+=(int64_t)t[i]*v[i].v[d];
            j->residual[q][d]+=(int64_t)j->a[q][i]*(rows[i].offset+rows[i].scale*rows[i].q[d]);
        }
        for(unsigned d=0;d<D;d++)j->residual[q][d]-=truth[q][d];
    }
    for(unsigned i=0;i<NC;i++){for(unsigned q=0;q<QN;q++)j->ridge[i]+=(int64_t)j->a[q][i]*j->a[q][i];j->ridge[i]/=4;}
    int64_t start=joint_loss(j,v,rows);
    for(unsigned pass=0;pass<4;pass++){int64_t before=joint_loss(j,v,rows);
        for(unsigned i=0;i<NC;i++){int64_t old=joint_loss(j,v,rows);joint_row(j,v,rows+i,i);int64_t newer=joint_loss(j,v,rows);if(newer>old){fprintf(stderr,"increase row %u old %lld new %lld\n",i,(long long)old,(long long)newer);die("joint monotonic");}}
        int64_t after=joint_loss(j,v,rows);CHECK(after<=before);if(after==before)break;}
    Frame f=frame_new(m,NC);for(unsigned i=0;i<NC;i++){pack(&f,i,rows+i);CHECK(unpack(f.p,f.n,i,sv+i));}
    /* Replay entire residual from separately decoded bytes, not optimizer state. */
    for(unsigned q=0;q<QN;q++)for(unsigned d=0;d<D;d++){
        int64_t s=-truth[q][d];for(unsigned i=0;i<NC;i++)s+=(int64_t)j->a[q][i]*sv[i].v[d];CHECK(s==j->residual[q][d]);}
    printf("joint_objective,%u,%lld,%lld\n",m,(long long)start,(long long)joint_loss(j,v,rows));
    free(j);return f;
}
static double output_loss(const Vec *k,const Vec *v,const Vec *sk,const Vec *sv,const Vec *q){
    double mse=0;for(unsigned i=0;i<QN;i++){double a[D],b[D],l[NC],r[NC];unsigned x,y;
        attend(k,v,q+i,a,&x,l);attend(sk,sv,q+i,b,&y,r);
        for(unsigned d=0;d<D;d++){double e=a[d]-b[d];mse+=e*e;}
    }return mse/(QN*D);
}
static unsigned key_agreement(const Vec *k,const Vec *sk,const Vec *q,double *mse){
    unsigned n=0;*mse=0;
    for(unsigned i=0;i<QN;i++){int best=INT_MIN,bs=INT_MIN;unsigned a=0,b=0;
        for(unsigned j=0;j<NC;j++){int t=dot(k+j,q+i),s=dot(sk+j,q+i);
            if(t>best){best=t;a=j;}if(s>bs){bs=s;b=j;}double e=(t-s)/2000.0;*mse+=e*e;}
        n+=a==b;
    }return n;
}
static void cache_joint(int paired){
    Vec k[NC],v[NC],sk[2][NC],sv[3][NC],cal[QN],valid[QN],test[QN],probes[QN];
    rng=0xa73b6538u;make_cache(k,v,paired);
    rng=0x11405897u;make_queries(k,cal,2,paired);
    rng=0x721bb42fu;make_queries(k,valid,2,paired);
    rng=0x93fb887du;make_queries(k,test,2,paired);make_probes(probes,paired);
    const char *fixture=paired?"paired_new_queries":"unstructured_new_queries";
    eval_cache(fixture,"teacher16",k,v,k,v,test,2*sizeof(k),1);
    for(unsigned m=0;m<=4;m++){if(m==3)continue;
        Frame a[2],b[3];for(unsigned fix=0;fix<2;fix++)a[fix]=quantize(k,NC,cal,QN,m,fix,sk[fix]);
        double mse[2];unsigned n[2];for(unsigned i=0;i<2;i++)n[i]=key_agreement(k,sk[i],valid,&mse[i]);
        unsigned win=n[1]>n[0]||(n[1]==n[0]&&mse[1]<mse[0]);
        for(unsigned i=0;i<2;i++)b[i]=quantize(v,NC,probes,QN,m,i,sv[i]);
        b[2]=joint_values(k,v,sk[win],cal,m,sv[2]);
        unsigned vw=0;double best=output_loss(k,v,sk[win],sv[0],valid);
        for(unsigned i=1;i<3;i++){double loss=output_loss(k,v,sk[win],sv[i],valid);if(loss<best){best=loss;vw=i;}}
        printf("joint_choice,%s,%u,key_%u,value_%u,validation_key_agreement_%u,validation_output_MSE_%.9f\n",fixture,m,win,vw,n[win],best);
        char name[40];snprintf(name,sizeof name,"%s_scalar",m==4?"paired_affine":m==0?"pairedsign":m==1?"1bit":"2bit");
        eval_cache(fixture,name,k,v,sk[0],sv[0],test,a[0].n+b[0].n,1);
        snprintf(name,sizeof name,"%s_selected",m==4?"paired_affine":m==0?"pairedsign":m==1?"1bit":"2bit");
        eval_cache(fixture,name,k,v,sk[win],sv[vw],test,a[win].n+b[vw].n,1);
        for(unsigned i=0;i<2;i++)free(a[i].p);
        for(unsigned i=0;i<3;i++)free(b[i].p);
    }
}
/* Shared 16-entry scale/offset bank: 32 bytes of metadata per entire
 * matrix, four sign bytes per row and one four-bit palette index per row.
 * Every choice is made by exact coordinate SSE on the cache vectors; no
 * validation/test queries are used. Greedy finite bank, not global k-medoids.
 */
enum { PAL=16 };
static Row palette_row(const Vec *x,int scale,int offset){
    Row r={0};r.mode=4;r.scale=scale;r.offset=offset;
    for(unsigned i=0;i<D;i+=2){int a=x->v[i]-offset,b=x->v[i+1]-offset;
        r.q[i]=r.q[i+1]=a+b>=0?1:-1;}
    return r;
}
static int palette_decode(const uint8_t *p,size_t len,unsigned row,Vec *out){
    if(len<HDR+2*PAL||memcmp(p,"NP01",4)||p[4]!=D||p[7]!=PAL||p[8]||p[9]||p[10]||p[11])return 0;
    unsigned n=p[5]+256u*p[6];if(row>=n||len!=HDR+2*PAL+4u*n+(n+1)/2)return 0;
    const uint8_t *ix=p+HDR+2*PAL+4u*n;unsigned c=(ix[row/2]>>(4*(row%2)))&15;
    int s=p[HDR+2*c],o=(int)p[HDR+2*c+1];if(o>=128)o-=256;if(!s)return 0;
    const uint8_t *sign=p+HDR+2*PAL+4u*row;
    for(unsigned i=0;i<D/2;i++){int z=o+(((sign[i/8]>>(i%8))&1)?s:-s);out->v[2*i]=out->v[2*i+1]=(int16_t)z;}return 1;
}
static Frame palette(const Vec *x,unsigned n,Vec *decoded){
    CHECK(n>=PAL&&n<=NC);Row opt[NC];int64_t cost[NC][NC],best[NC];unsigned bank[PAL],used[NC]={0};
    for(unsigned i=0;i<n;i++){opt[i]=nearest(x+i,4);best[i]=INT64_MAX;}
    for(unsigned j=0;j<n;j++)for(unsigned i=0;i<n;i++){Row r=palette_row(x+i,opt[j].scale,opt[j].offset);cost[j][i]=plain_loss(x+i,&r);}
    for(unsigned b=0;b<PAL;b++){
        int64_t bc=INT64_MAX;unsigned winner=0;
        for(unsigned j=0;j<n;j++)if(!used[j]){int64_t z=0;for(unsigned i=0;i<n;i++)z+=cost[j][i]<best[i]?cost[j][i]:best[i];if(z<bc){bc=z;winner=j;}}
        bank[b]=winner;used[winner]=1;for(unsigned i=0;i<n;i++)if(cost[winner][i]<best[i])best[i]=cost[winner][i];
    }
    Frame f={0};f.rows=n;f.n=HDR+2*PAL+4u*n+(n+1)/2;f.p=alloc(f.n);
    memcpy(f.p,"NP01",4);f.p[4]=D;f.p[5]=(uint8_t)n;f.p[6]=(uint8_t)(n>>8);f.p[7]=PAL;
    for(unsigned b=0;b<PAL;b++){f.p[HDR+2*b]=(uint8_t)opt[bank[b]].scale;f.p[HDR+2*b+1]=(uint8_t)opt[bank[b]].offset;}
    for(unsigned i=0;i<n;i++){
        unsigned b=0;for(unsigned j=1;j<PAL;j++)if(cost[bank[j]][i]<cost[bank[b]][i])b=j;
        Row r=palette_row(x+i,opt[bank[b]].scale,opt[bank[b]].offset);
        uint8_t *sign=f.p+HDR+2*PAL+i*4;
        for(unsigned j=0;j<D/2;j++)if(r.q[2*j]>0)sign[j/8]|=(uint8_t)(1u<<(j%8));
        f.p[HDR+2*PAL+4u*n+i/2]|=(uint8_t)(b<<(4*(i%2)));
        CHECK(palette_decode(f.p,f.n,i,decoded+i));int64_t replay_loss=0;
        for(unsigned j=0;j<D;j++){int64_t e=decoded[i].v[j]-x[i].v[j];replay_loss+=e*e;CHECK(decoded[i].v[j]==r.offset+r.scale*r.q[j]);}
        CHECK(replay_loss==best[i]);
    }CHECK(!palette_decode(f.p,f.n-1,0,decoded));return f;
}
static void cache_palette(int paired){
    Vec k[NC],v[NC],sk[NC],sv[NC],test[QN];rng=0xa73b6538u;make_cache(k,v,paired);
    Frame a=palette(k,NC,sk),b=palette(v,NC,sv);
    rng=0x93fb887du;make_queries(k,test,2,paired);
    eval_cache(paired?"paired_new_queries":"unstructured_new_queries","paired_affine_palette16",k,v,sk,sv,test,a.n+b.n,1);
    free(a.p);free(b.p);
}
int main(int argc,char **argv){
    if(argc!=1&&argc!=4)die("usage: lowbit-teacher [train.c calibration.c test.c]");
    puts("model columns: method,frame_bytes,effective_bits_per_weight,heldout_cross_entropy,heldout_top1,teacher_agreement,heldout_logit_MSE,calibration_exact_SSE");
    byte_model(argc,argv);
    puts("cache columns: fixture,method,frame_bytes,effective_bits_per_element,target_recall,teacher_target_recall,teacher_top1_agreement,attention_logit_MSE,attention_output_MSE");
    cache_test(1);cache_test(0);cache_joint(1);cache_joint(0);cache_palette(1);cache_palette(0);printf("verified_block_proposals,%llu\n",proposals);
    return 0;
}
