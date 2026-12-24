/* Native reference experiment: lossless mathematical snapshot frames.
 * C11 only. No model or inference-engine dependencies. Bounded physical
 * 128x64 matrices; every selected frame round-trips through a separate parser.
 * CLI: kv-recipe-scoreboard OUTPUT_DIRECTORY (must already exist)
 */
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <limits.h>
#include <math.h>
enum { T=128, D=64, N=T*D, CAP=N*12+4096 };
typedef struct { uint8_t p[CAP]; size_t n; unsigned bit; } Buf;
typedef struct { const uint8_t *p;size_t n,at;unsigned bit; } Read;
static void fail(const char *s){fprintf(stderr,"%s\n",s);exit(1);}
#define CK(x) do{if(!(x))fail("check failed: " #x);}while(0)
static uint32_t rng;
static uint32_t next(void){rng^=rng<<13;rng^=rng>>17;rng^=rng<<5;return rng;}
static int rnd(int n){return (int)(next()%(unsigned)n);}
static void put(Buf*b,unsigned v){CK(!b->bit&&b->n<CAP&&v<=255);b->p[b->n++]=(uint8_t)v;}
static void putu(Buf*b,uint64_t x){do{unsigned p=x&127;x>>=7;put(b,p|(x?128:0));}while(x);}
static void putsigned(Buf*b,int32_t x){putu(b,x<0?(uint64_t)(-(int64_t)x)*2-1:(uint64_t)x*2);}
static unsigned get(Read*r){CK(!r->bit&&r->at<r->n);return r->p[r->at++];}
static uint64_t getu(Read*r){uint64_t v=0;unsigned shift=0;for(;;){unsigned c=get(r);CK(shift<=63&&(uint64_t)(c&127)<=(UINT64_MAX>>shift));v|=(uint64_t)(c&127)<<shift;if(!(c&128)){CK(!shift||(c&127));return v;}shift+=7;}}
static int32_t getsigned(Read*r){uint64_t v=getu(r);CK(v<=UINT32_MAX);return (int32_t)((v&1)?-(int64_t)(v/2+1):(int64_t)(v/2));}
static void putbits(Buf*b,uint64_t v,unsigned bits){
 for(unsigned k=0;k<bits;k++){
  if(!b->bit){CK(b->n<CAP);b->p[b->n++]=0;}
  b->p[b->n-1]|=(uint8_t)(((v>>k)&1u)<<b->bit);b->bit=(b->bit+1)%8;
 }
}
static uint64_t getbits(Read*r,unsigned bits){
 uint64_t x=0;for(unsigned i=0;i<bits;i++){CK(r->at<r->n);x|=(uint64_t)((r->p[r->at]>>r->bit)&1u)<<i;if(++r->bit==8){r->at++;r->bit=0;}}return x;
}
static unsigned bits(uint64_t prod){CK(prod);unsigned k=0;for(prod--;prod;prod>>=1)k++;return k;}
static void finish(Read*r){if(r->bit){CK(r->at<r->n&&!(r->p[r->at]>>r->bit));r->at++;r->bit=0;}CK(r->at==r->n);}
static void header(Buf*b,unsigned mode,unsigned pair,unsigned period,unsigned residual){
 b->n=0;b->bit=0;put(b,'K');put(b,'M');put(b,'0');put(b,'1');put(b,T&255);put(b,T>>8);put(b,D);put(b,mode);put(b,pair);put(b,period);put(b,residual);
}
static void transform(const int16_t*x,int32_t*y,unsigned pair){
 for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){unsigned i=t*D+c;y[i]=(int32_t)x[i]-(pair&&(c&1)?(int32_t)x[i-1]:0);}
}
static void model_encode(Buf*b,const int32_t*x,int32_t*m,unsigned mode,unsigned p){
 if(mode==1){memset(m,0,N*sizeof(*m));return;} /* direct mixed radix */
 if(mode==2||mode==3){ /* periodic seed, optionally affine cycle evolution */
  for(unsigned i=0;i<p*D;i++)putsigned(b,x[i]);
  if(mode==3)for(unsigned i=0;i<p*D;i++)putsigned(b,x[p*D+i]-x[i]);
  for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){
   unsigned i=(t%p)*D+c;m[t*D+c]=x[i]+(mode==3?(int32_t)(t/p)*(x[p*D+i]-x[i]):0);
  }
 }else if(mode==4){ /* shared scalar temporal trajectory + channel offsets */
  for(unsigned t=0;t<T;t++)putsigned(b,x[t*D]);
  for(unsigned c=1;c<D;c++)putsigned(b,x[c]-x[0]);
  for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++)m[t*D+c]=x[t*D]+x[c]-x[0];
 }else fail("unknown model");
}
static void model_decode(Read*r,int32_t*m,unsigned mode,unsigned p){
 if(mode==1){memset(m,0,N*sizeof(*m));return;}
 if(mode==2||mode==3){int32_t seed[N/2],step[N/2];CK(p&&p<=T/2);
  for(unsigned i=0;i<p*D;i++)seed[i]=getsigned(r);
  for(unsigned i=0;i<p*D;i++)step[i]=mode==3?getsigned(r):0;
  for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){unsigned i=t%p*D+c;int64_t a=(int64_t)seed[i]+(int64_t)(t/p)*step[i];CK(a>=INT32_MIN&&a<=INT32_MAX);m[t*D+c]=(int32_t)a;}
 }else if(mode==4){int32_t row[T],col[D];col[0]=0;
  for(unsigned i=0;i<T;i++)row[i]=getsigned(r);
  for(unsigned c=1;c<D;c++)col[c]=getsigned(r);
  for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){int64_t z=(int64_t)row[t]+col[c];CK(z>=INT32_MIN&&z<=INT32_MAX);m[t*D+c]=(int32_t)z;}
 }else fail("unknown model decode");
}
/* The residual alphabets are per-column (minimum, span). Exact mixed
 * radix rank packs as many successive digits into a uint64_t as possible.
 * Radix 1 contributes no payload bits; partial last byte is counted. */
static void mixed_encode(Buf*b,const int32_t*r){
 int32_t lo[D],hi[D];uint64_t rad[D];
 for(unsigned c=0;c<D;c++){lo[c]=hi[c]=r[c];for(unsigned t=1;t<T;t++){int32_t v=r[t*D+c];if(v<lo[c])lo[c]=v;if(v>hi[c])hi[c]=v;}rad[c]=(uint64_t)((int64_t)hi[c]-lo[c])+1;putsigned(b,lo[c]);putu(b,rad[c]-1);}
 for(unsigned i=0;i<N;){uint64_t prod=1,rank=0;unsigned j=i;
  for(;j<N&&prod<=UINT64_MAX/rad[j%D];j++){uint64_t a=(uint64_t)((int64_t)r[j]-lo[j%D]);CK(a<rad[j%D]);rank+=prod*a;prod*=rad[j%D];}
  CK(j>i&&rank<prod);putbits(b,rank,bits(prod));i=j;
 }b->bit=0;
}
static void mixed_decode(Read*r,int32_t*out){
 int32_t lo[D];uint64_t rad[D];
 for(unsigned c=0;c<D;c++){lo[c]=getsigned(r);uint64_t s=getu(r);CK(s<=UINT32_MAX);rad[c]=s+1;}
 for(unsigned i=0;i<N;){uint64_t prod=1;unsigned j=i;for(;j<N&&prod<=UINT64_MAX/rad[j%D];j++)prod*=rad[j%D];
  CK(j>i);uint64_t rank=getbits(r,bits(prod));CK(rank<prod);
  for(unsigned h=i;h<j;h++){uint64_t v=rank%rad[h%D];int64_t w=(int64_t)lo[h%D]+(int64_t)v;CK(w>=INT32_MIN&&w<=INT32_MAX);out[h]=(int32_t)w;rank/=rad[h%D];}
  CK(!rank);i=j;
 }
}
static void sparse_encode(Buf*b,const int32_t*r){
 unsigned n=0;for(unsigned i=0;i<N;i++)n+=(r[i]!=0);putu(b,n);
 unsigned prev=0;for(unsigned i=0;i<N;i++)if(r[i]){putu(b,i-prev);putsigned(b,r[i]);prev=i+1;}
}
static void sparse_decode(Read*r,int32_t*out){
 memset(out,0,N*sizeof(*out));uint64_t n=getu(r);CK(n<=N);unsigned prev=0;
 for(unsigned j=0;j<n;j++){uint64_t gap=getu(r);CK(gap<N-prev);unsigned i=prev+(unsigned)gap;out[i]=getsigned(r);CK(out[i]);prev=i+1;}
}
static void decode(const Buf*b,int16_t*out){
 Read r={b->p,b->n,0,0};CK(get(&r)=='K'&&get(&r)=='M'&&get(&r)=='0'&&get(&r)=='1');
 unsigned rows=get(&r);rows+=256*get(&r);CK(rows==T&&get(&r)==D);unsigned mode=get(&r),pair=get(&r),period=get(&r),res=get(&r);CK(pair<=1&&res<=1);
 if(!mode){CK(!pair&&!period&&!res);for(unsigned i=0;i<N;i++){unsigned v=get(&r);v+=256*get(&r);out[i]=(int16_t)(v<=32767?(int32_t)v:(int32_t)v-65536);}finish(&r);return;}
 CK((mode==2||mode==3)?(period&&period<=T/2):!period);
 int32_t m[N],e[N];model_decode(&r,m,mode,period);if(res)sparse_decode(&r,e);else mixed_decode(&r,e);finish(&r);
 for(unsigned i=0;i<N;i++){int64_t z=(int64_t)m[i]+e[i];if(pair&&(i%D&1))z+=out[i-1];CK(z>=INT16_MIN&&z<=INT16_MAX);out[i]=(int16_t)z;}
}
static unsigned long long candidates;
static void candidate(const int16_t*x,const int32_t*y,unsigned pair,unsigned mode,unsigned period,Buf*best){
 int32_t m[N],e[N];Buf b;header(&b,mode,pair,period,0);model_encode(&b,y,m,mode,period);
 for(unsigned i=0;i<N;i++){int64_t z=(int64_t)y[i]-m[i];CK(z>=INT32_MIN&&z<=INT32_MAX);e[i]=(int32_t)z;}
 size_t prefix=b.n;
 for(unsigned residual=0;residual<=1;residual++){b.n=prefix;b.bit=0;b.p[10]=(uint8_t)residual;
  if(residual)sparse_encode(&b,e);else mixed_encode(&b,e);
  int16_t back[N];decode(&b,back);CK(!memcmp(back,x,sizeof back));candidates++;
  if(b.n<best->n){best->n=b.n;best->bit=0;memcpy(best->p,b.p,b.n);}
 }
}
static void optimize(const int16_t*x,Buf*best){
 header(best,0,0,0,0);for(unsigned i=0;i<N;i++){unsigned v=(uint16_t)x[i];put(best,v&255);put(best,v>>8);}
 int32_t y[N];static const unsigned periods[]={1,2,4,8,16,32};
 for(unsigned pa=0;pa<=1;pa++){transform(x,y,pa);candidate(x,y,pa,1,0,best);candidate(x,y,pa,4,0,best);
  for(unsigned j=0;j<sizeof periods/sizeof *periods;j++){candidate(x,y,pa,2,periods[j],best);candidate(x,y,pa,3,periods[j],best);}
 }
 int16_t back[N];decode(best,back);CK(!memcmp(back,x,sizeof back));
}
/* Same RNG, seed, order and value construction as lowbit-teacher.c.
 * The other two fixtures isolate deliberate operator structure and
 * full-range random incompressible controls. */
static void fixture(int16_t*k,int16_t*v,unsigned kind){
 rng=0xa73b6538u;
 if(kind<2){for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c+=2){unsigned i=t*D+c;int a=rnd(81)-40,b=rnd(81)-40;
  k[i]=(int16_t)a;k[i+1]=(int16_t)(kind==0?a+rnd(9)-4:rnd(81)-40);
  v[i]=(int16_t)b;v[i+1]=(int16_t)(kind==0?b+rnd(9)-4:rnd(81)-40);}return;}
 if(kind==2){for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){
  unsigned i=t*D+c;k[i]=(int16_t)((int)(3*(t%8))+(int)(c%17)-11);
  v[i]=(int16_t)((int)(c%19)-9+(int)t*((int)(c%5)-2));
 }/* Sparse exact exceptions in both otherwise structured matrices. */
  k[17*D+3]+=7;k[91*D+33]-=5;v[35*D+9]+=11;v[119*D+14]-=13;return;}
 for(unsigned i=0;i<N;i++){uint32_t a=next()&65535u,b=next()&65535u;k[i]=(int16_t)(a<32768?(int32_t)a:(int32_t)a-65536);v[i]=(int16_t)(b<32768?(int32_t)b:(int32_t)b-65536);}
}
static void file_write(const char*dir,const char*name,const char*suffix,const uint8_t*p,size_t n){char path[1024];int z=snprintf(path,sizeof path,"%s/%s-%s.bin",dir,name,suffix);CK(z>0&&(size_t)z<sizeof path);FILE*f=fopen(path,"wb");CK(f&&fwrite(p,1,n,f)==n&&!fclose(f));}
static void raw_write(const char*dir,const char*name,const int16_t*k,const int16_t*v){
 uint8_t data[4*N];for(unsigned j=0;j<2;j++)for(unsigned i=0;i<N;i++){unsigned u=(uint16_t)(j?v[i]:k[i]);data[2*(j*N+i)]=(uint8_t)u;data[2*(j*N+i)+1]=(uint8_t)(u>>8);}file_write(dir,name,"raw",data,sizeof data);
}
/* Direct query execution for the *selected* operator fixture frames:
 * additive row/channel key factor and period-one affine values, with exact
 * sparse residuals. No dense reconstruction in this evaluator. The dense
 * oracle is separate and is used only for the research comparison.
 */
typedef struct {unsigned n,at[32];int32_t v[32];} Exceptions;
static void read_exceptions(Read*r,Exceptions*e){
 uint64_t n=getu(r);CK(n<=32);e->n=(unsigned)n;unsigned prev=0;
 for(unsigned i=0;i<e->n;i++){uint64_t gap=getu(r);CK(gap<N-prev);e->at[i]=prev+(unsigned)gap;e->v[i]=getsigned(r);CK(e->v[i]);prev=e->at[i]+1;}finish(r);
}
static Read operator_reader(const Buf*b,unsigned mode,unsigned period){
 Read r={b->p,b->n,0,0};CK(get(&r)=='K'&&get(&r)=='M'&&get(&r)=='0'&&get(&r)=='1');unsigned rows=get(&r);rows+=256*get(&r);
 CK(rows==T&&get(&r)==D&&get(&r)==mode&&!get(&r)&&get(&r)==period&&get(&r)==1);return r;
}
static void attention_recipe_test(const Buf*kf,const Buf*vf,const int16_t*rawk,const int16_t*rawv){
 Read kr=operator_reader(kf,4,0),vr=operator_reader(vf,3,1);
 int32_t row[T],col[D],seed[D],step[D];Exceptions ke,ve;
 for(unsigned t=0;t<T;t++)row[t]=getsigned(&kr);
 col[0]=0;for(unsigned c=1;c<D;c++)col[c]=getsigned(&kr);read_exceptions(&kr,&ke);
 for(unsigned c=0;c<D;c++)seed[c]=getsigned(&vr);
 for(unsigned c=0;c<D;c++)step[c]=getsigned(&vr);
 read_exceptions(&vr,&ve);
 unsigned long long dense_evals=0,group_evals=0;double max_error=0;unsigned max_groups=0; rng=0x71a2943u;
 for(unsigned trial=0;trial<128;trial++){
  int q[D],qsum=0;int64_t common=0,scores[T],group_score[T],dense_score[T];unsigned idx[T],groups=0,count[T]={0},moment[T]={0};
  for(unsigned c=0;c<D;c++){q[c]=rnd(11)-5;qsum+=q[c];common+=(int64_t)q[c]*col[c];}
  for(unsigned t=0;t<T;t++)scores[t]=common+(int64_t)qsum*row[t];
  for(unsigned i=0;i<ke.n;i++)scores[ke.at[i]/D]+=(int64_t)q[ke.at[i]%D]*ke.v[i];
  int64_t mx=INT64_MIN;
  for(unsigned t=0;t<T;t++){int64_t dense=0;for(unsigned c=0;c<D;c++)dense+=(int64_t)q[c]*rawk[t*D+c];dense_score[t]=dense;CK(scores[t]==dense);
   if(scores[t]>mx)mx=scores[t];
   unsigned g=0;while(g<groups&&group_score[g]!=scores[t])g++;if(g==groups){group_score[groups++]=scores[t];}
   idx[t]=g;count[g]++;moment[g]+=t;
  }
  double weight[T],den=0,firstmoment=0,dd=0,out[D],oracle[D]={0};
  for(unsigned g=0;g<groups;g++){weight[g]=exp((group_score[g]-mx)/64.0);den+=count[g]*weight[g];firstmoment+=moment[g]*weight[g];}
  for(unsigned c=0;c<D;c++)out[c]=den*seed[c]+firstmoment*step[c];
  for(unsigned i=0;i<ve.n;i++)out[ve.at[i]%D]+=weight[idx[ve.at[i]/D]]*ve.v[i];
  for(unsigned t=0;t<T;t++){double w=exp((dense_score[t]-mx)/64.0);dd+=w;for(unsigned c=0;c<D;c++)oracle[c]+=w*rawv[t*D+c];}
  for(unsigned c=0;c<D;c++){double e=fabs(out[c]/den-oracle[c]/dd);if(e>max_error)max_error=e;CK(e<1e-9);}
  dense_evals+=T;group_evals+=groups;if(groups>max_groups)max_groups=groups;
 }
 printf("operator_direct_attention,queries,128,dense_exp_evals,%llu,group_exp_evals,%llu,max_groups,%u,max_abs_output_difference,%.12g\n",dense_evals,group_evals,max_groups,max_error);
}
int main(int argc,char**argv){
 if(argc!=2)fail("usage: kv-recipe-scoreboard output-directory");
 static const char*names[]={"paired","unstructured","operator","fullrange"};
 puts("fixture,raw_bytes,k_frame,v_frame,combined_frame,effective_bits_per_element,savings_percent,k_mode,k_pair,k_period,k_residual,v_mode,v_pair,v_period,v_residual");
 for(unsigned j=0;j<4;j++){int16_t k[N],v[N];Buf a,b;fixture(k,v,j);optimize(k,&a);optimize(v,&b);
  CK(a.n+b.n<=2*CAP);uint8_t *both=malloc(a.n+b.n);CK(both);memcpy(both,a.p,a.n);memcpy(both+a.n,b.p,b.n);
  /* Frame boundaries must be recoverable. Each complete matrix is stored
   * independently, with a 4-byte length for the first in the pair carrier.
   * That length is included in the total and all native compression inputs. */
  uint8_t *framed=malloc(a.n+b.n+4);CK(framed);for(unsigned i=0;i<4;i++)framed[i]=(uint8_t)(a.n>>(8*i));memcpy(framed+4,both,a.n+b.n);free(both);
  size_t nn=a.n+b.n+4;size_t al=0;for(unsigned i=0;i<4;i++)al|=(size_t)framed[i]<<(8*i);CK(al==a.n&&al<nn-4);
  Buf verify;int16_t back[N];verify.n=al;memcpy(verify.p,framed+4,al);decode(&verify,back);CK(!memcmp(back,k,sizeof back));
  verify.n=nn-4-al;memcpy(verify.p,framed+4+al,verify.n);decode(&verify,back);CK(!memcmp(back,v,sizeof back));
  raw_write(argv[1],names[j],k,v);
  if(j<2){uint8_t narrow[2*N];for(unsigned mat=0;mat<2;mat++)for(unsigned i=0;i<N;i++){int z=mat?v[i]:k[i];CK(z>=-128&&z<=127);narrow[mat*N+i]=(uint8_t)z;}
   for(unsigned mat=0;mat<2;mat++)for(unsigned i=0;i<N;i++){unsigned u=narrow[mat*N+i];int z=u<128?(int)u:(int)u-256;CK(z==(mat?v[i]:k[i]));}
   file_write(argv[1],names[j],"narrow8",narrow,sizeof narrow);
  }
  file_write(argv[1],names[j],"recipe",framed,nn);free(framed);
  printf("%s,%u,%zu,%zu,%zu,%.6f,%.6f,%u,%u,%u,%u,%u,%u,%u,%u\n",names[j],4*N,a.n,b.n,nn,8.0*nn/(2*N),100.0*(1-nn/(4.0*N)),a.p[7],a.p[8],a.p[9],a.p[10],b.p[7],b.p[8],b.p[9],b.p[10]);if(j==2)attention_recipe_test(&a,&b,k,v);
 }
 printf("independently_decoded_candidates,%llu\n",candidates);return 0;
}
