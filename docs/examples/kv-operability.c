#define _POSIX_C_SOURCE 200809L
/* Bounded native research client: live packed attention, position-aware masks,
 * incremental append, an explicit operator recipe and compressed-state VJP.
 * C11 + libm, single CPU thread; not a transformer/GPU implementation.
 */
#include <stdint.h>
#include <stdlib.h>
#include <stdio.h>
#include <string.h>
#include <math.h>
#include <limits.h>
#include <time.h>
enum { T=4096, D=64, B=32, NB=T/B, QN=64, H=16, KB=8, KPAR=4*D, VPAR=4*B,
       CODES=B*D/4, BO=KB+KPAR+VPAR, BS=BO+2*CODES, BYTES=H+NB*BS,
       ST=64, SB=ST/B, NP=D+2*SB };
#define CK(x) do{if(!(x)){fprintf(stderr,"failed: %s at %d\n",#x,__LINE__);exit(1);}}while(0)
typedef struct {int16_t *k,*v;} Raw;
typedef struct {int q[D];unsigned lo,pos;double beta;} Query;
typedef struct {double m,z,u[D],offset;} State;
typedef struct {uint8_t *p;} Cache;
static uint32_t rng;
static volatile double sink;
static uint32_t next(void){rng^=rng<<13;rng^=rng>>17;rng^=rng<<5;return rng;}
static int rnd(int n){return (int)(next()%(unsigned)n);}
static void *mem(size_t n){void*p=calloc(1,n);CK(p);return p;}
static double now(void){struct timespec t;CK(!clock_gettime(CLOCK_MONOTONIC,&t));return t.tv_sec+t.tv_nsec*1e-9;}
static void u16(uint8_t*p,unsigned n){CK(n<=65535);p[0]=(uint8_t)n;p[1]=(uint8_t)(n>>8);}
static unsigned g16(const uint8_t*p){return p[0]+256u*p[1];}
static int s16(const uint8_t*p){unsigned u=g16(p);return u<32768?(int)u:(int)u-65536;}
static void u32(uint8_t*p,uint32_t n){for(unsigned i=0;i<4;i++)p[i]=(uint8_t)(n>>(8*i));}
static uint32_t g32(const uint8_t*p){return p[0]+((uint32_t)p[1]<<8)+((uint32_t)p[2]<<16)+((uint32_t)p[3]<<24);}
static Raw raw_new(unsigned n){return (Raw){mem((size_t)n*D*sizeof(int16_t)),mem((size_t)n*D*sizeof(int16_t))};}
static void raw_free(Raw*r){free(r->k);free(r->v);r->k=r->v=NULL;}
static Cache cache_new(void){Cache c={mem(BYTES)};memcpy(c.p,"KP01",4);u32(c.p+4,T);u16(c.p+8,D);u16(c.p+10,B);u32(c.p+12,NB);return c;}
static uint8_t*block(Cache*c,unsigned b){CK(b<NB);return c->p+H+(size_t)b*BS;}
static const uint8_t*cblock(const Cache*c,unsigned b){CK(b<NB);return c->p+H+(size_t)b*BS;}
static unsigned code(const uint8_t*p,unsigned t,unsigned d,int value){unsigned i=t*D+d;return (p[BO+(value?CODES:0)+i/4]>>(2*(i%4)))&3;}
static void setcode(uint8_t*p,unsigned t,unsigned d,int value,unsigned k){unsigned i=t*D+d;CK(k<=3);p[BO+(value?CODES:0)+i/4]|=(uint8_t)(k<<(2*(i%4)));}
static int kval(const uint8_t*p,unsigned t,unsigned d){return s16(p+KB+4*d)+(int)g16(p+KB+4*d+2)*(int)code(p,t,d,0);}
static int vval(const uint8_t*p,unsigned t,unsigned d){return s16(p+KB+KPAR+4*t)+(int)g16(p+KB+KPAR+4*t+2)*(int)code(p,t,d,1);}
static unsigned qcode(int val,int lo,unsigned s){int a=val-lo;CK(a>=0&&s);unsigned k=((unsigned)a+s/2)/s;return k>3?3:k;}
static void pack(uint8_t*p,unsigned base,const int16_t*k,const int16_t*v){
 memset(p,0,BS);u32(p,base);u32(p+4,B);
 for(unsigned d=0;d<D;d++){int lo=k[d],hi=lo;for(unsigned t=1;t<B;t++){int x=k[t*D+d];if(x<lo)lo=x;if(x>hi)hi=x;}
  unsigned s=(unsigned)(hi-lo+2)/3;if(!s)s=1;CK(lo+3*(int)s<=32767);
  u16(p+KB+4*d,(uint16_t)lo);u16(p+KB+4*d+2,s);for(unsigned t=0;t<B;t++)setcode(p,t,d,0,qcode(k[t*D+d],lo,s));}
 for(unsigned t=0;t<B;t++){int lo=v[t*D],hi=lo;for(unsigned d=1;d<D;d++){int x=v[t*D+d];if(x<lo)lo=x;if(x>hi)hi=x;}
  unsigned s=(unsigned)(hi-lo+2)/3;if(!s)s=1;CK(lo+3*(int)s<=32767);
  u16(p+KB+KPAR+4*t,(uint16_t)lo);u16(p+KB+KPAR+4*t+2,s);for(unsigned d=0;d<D;d++)setcode(p,t,d,1,qcode(v[t*D+d],lo,s));}
}
static void validate(const Cache*c){CK(!memcmp(c->p,"KP01",4)&&g32(c->p+4)==T&&g16(c->p+8)==D&&g16(c->p+10)==B&&g32(c->p+12)==NB);unsigned seen[NB]={0};
 for(unsigned i=0;i<NB;i++){const uint8_t*p=cblock(c,i);unsigned pos=g32(p);CK(pos<T&&pos%B==0&&g32(p+4)==B&&!seen[pos/B]++);
  for(unsigned d=0;d<D;d++)CK(g16(p+KB+4*d+2)&&s16(p+KB+4*d)+3*(int)g16(p+KB+4*d+2)<=32767);
  for(unsigned t=0;t<B;t++)CK(g16(p+KB+KPAR+4*t+2)&&s16(p+KB+KPAR+4*t)+3*(int)g16(p+KB+KPAR+4*t+2)<=32767);}
}
static void pack_all(Cache*c,const Raw*r,unsigned count){CK(count<=NB);for(unsigned b=0;b<count;b++)pack(block(c,b),b*B,r->k+b*B*D,r->v+b*B*D);}
static void decode_block(const uint8_t*p,int16_t*k,int16_t*v){for(unsigned t=0;t<B;t++)for(unsigned d=0;d<D;d++){k[t*D+d]=(int16_t)kval(p,t,d);v[t*D+d]=(int16_t)vval(p,t,d);}}
static void decode_all(const Cache*c,Raw*r){for(unsigned b=0;b<NB;b++){const uint8_t*p=cblock(c,b);unsigned t=g32(p);decode_block(p,r->k+t*D,r->v+t*D);}}
static void fixture(Raw*r,int paired,unsigned n){
 rng=0xa73b6538u;for(unsigned t=0;t<n;t++)for(unsigned c=0;c<D;c+=2){unsigned i=t*D+c;int a=rnd(81)-40,b=rnd(81)-40;
 r->k[i]=(int16_t)a;r->k[i+1]=(int16_t)(paired?a+rnd(9)-4:rnd(81)-40);
 r->v[i]=(int16_t)b;r->v[i+1]=(int16_t)(paired?b+rnd(9)-4:rnd(81)-40);}
}
static Query query(unsigned limit,unsigned idx){Query q;
 for(unsigned d=0;d<D;d++)q.q[d]=rnd(11)-5;
 q.pos=idx%4==0?limit-1:limit/2+(unsigned)rnd((int)(limit-limit/2));
 unsigned window=idx%3==0?limit:1+(unsigned)rnd((int)(limit/2));q.lo=q.pos+1>window?q.pos+1-window:0;
 q.beta=idx%2?1.0/512:0;return q;}
static int eligible(const Query*q,unsigned t){return t>=q->lo&&t<=q->pos;}
static double score(const Query*q,unsigned t,int64_t dot){return dot/256.0+q->beta*((double)t-q->pos);}
static void init(State*s){memset(s,0,sizeof(*s));s->m=-INFINITY;}
static void start_block(State*s,double m){if(m>s->m){double a=isfinite(s->m)?exp(s->m-m):0;s->z*=a;s->offset*=a;for(unsigned d=0;d<D;d++)s->u[d]*=a;s->m=m;}}
static void finish(const State*s,double*y){CK(s->z>0);for(unsigned c=0;c<D;c++)y[c]=(s->u[c]+s->offset)/s->z;}
static void dense_block(State*s,const int16_t*k,const int16_t*v,unsigned base,const Query*q){double l[B],mx=-INFINITY;
 for(unsigned t=0;t<B;t++){l[t]=-INFINITY;if(eligible(q,base+t)){int64_t z=0;for(unsigned d=0;d<D;d++)z+=(int64_t)q->q[d]*k[t*D+d];l[t]=score(q,base+t,z);if(l[t]>mx)mx=l[t];}}
 if(!isfinite(mx))return;
 start_block(s,mx);for(unsigned t=0;t<B;t++)if(isfinite(l[t])){double a=exp(l[t]-s->m);s->z+=a;for(unsigned d=0;d<D;d++)s->u[d]+=a*v[t*D+d];}
}
static void dense(const Raw*r,const Query*q,double*y){State s;init(&s);for(unsigned b=0;b<NB;b++){unsigned t=b*B;dense_block(&s,r->k+t*D,r->v+t*D,t,q);}finish(&s,y);}
static void tiles(const Cache*c,const Query*q,double*y){State s;init(&s);int16_t k[B*D],v[B*D];
 for(unsigned b=0;b<NB;b++){const uint8_t*p=cblock(c,b);unsigned t=g32(p);if(t>q->pos||t+B<=q->lo)continue;decode_block(p,k,v);dense_block(&s,k,v,t,q);}finish(&s,y);}
static void packed_block(State*s,const uint8_t*p,const Query*q){
 unsigned base=g32(p);if(base>q->pos||base+B<=q->lo)return;
 int64_t a[D],offset=0;for(unsigned d=0;d<D;d++){a[d]=(int64_t)q->q[d]*g16(p+KB+4*d+2);offset+=(int64_t)q->q[d]*s16(p+KB+4*d);}
 double l[B],mx=-INFINITY;for(unsigned t=0;t<B;t++){l[t]=-INFINITY;if(eligible(q,base+t)){int64_t z=offset;for(unsigned d=0;d<D;d++)z+=a[d]*code(p,t,d,0);l[t]=score(q,base+t,z);if(l[t]>mx)mx=l[t];}}
 if(!isfinite(mx))return;
 start_block(s,mx);
 for(unsigned t=0;t<B;t++)if(isfinite(l[t])){double w=exp(l[t]-s->m);s->z+=w;double scale=w*g16(p+KB+KPAR+4*t+2);s->offset+=w*s16(p+KB+KPAR+4*t);for(unsigned d=0;d<D;d++)s->u[d]+=scale*code(p,t,d,1);}
}
static void direct(const Cache*c,const Query*q,double*y){State s;init(&s);for(unsigned b=0;b<NB;b++)packed_block(&s,cblock(c,b),q);finish(&s,y);}
static double error(const double*a,const double*b){double m=0;for(unsigned i=0;i<D;i++){double e=fabs(a[i]-b[i]);if(e>m)m=e;}return m;}
static double mse(const double*a,const double*b){double m=0;for(unsigned i=0;i<D;i++){double e=a[i]-b[i];m+=e*e;}return m/D;}
static void reverse(Cache*dst,const Cache*src,int wrong){memcpy(dst->p,src->p,H);for(unsigned b=0;b<NB;b++){memcpy(block(dst,b),cblock(src,NB-1-b),BS);if(wrong)u32(block(dst,b),b*B);}}
static double bench(unsigned mode,const Cache*c,const Raw*original,Raw*down,const Query*q){double times[3];
 for(unsigned rep=0;rep<3;rep++){double start=now(),check=0;for(unsigned i=0;i<QN;i++){double y[D];switch(mode){
  case 0:dense(original,q+i,y);break;case 1:decode_all(c,down);dense(down,q+i,y);break;case 2:tiles(c,q+i,y);break;default:direct(c,q+i,y);break;}check+=y[rep];}
  times[rep]=(now()-start)*1e6/QN;sink+=check;}
 if(times[0]>times[1]){double a=times[0];times[0]=times[1];times[1]=a;}if(times[1]>times[2]){double a=times[1];times[1]=times[2];times[2]=a;}if(times[0]>times[1]){double a=times[0];times[0]=times[1];times[1]=a;}return times[1];
}
static void append_test(const Raw*r,const Cache*reference){Cache a=cache_new(),b=cache_new();int16_t k[B*D],v[B*D];double t0=now();
 for(unsigned t=0;t<T;t++){unsigned j=t%B;memcpy(k+j*D,r->k+t*D,D*sizeof(*k));memcpy(v+j*D,r->v+t*D,D*sizeof(*v));if(j==B-1)pack(block(&a,t/B),t+1-B,k,v);}
 double append=now()-t0;t0=now();for(unsigned n=1;n<=NB;n++)pack_all(&b,r,n);double rebuild=now()-t0;
 CK(!memcmp(a.p,reference->p,BYTES)&&!memcmp(a.p,b.p,BYTES));
 printf("append,blocks_incremental,%u,blocks_repack_on_each_seal,%u,packed_block_bytes_written_incremental,%u,packed_block_bytes_written_repack,%u,raw_tail_max_bytes,%u\n",NB,NB*(NB+1)/2,NB*BS,NB*(NB+1)/2*BS,(B-1)*D*4);
 printf("append_time_ms,incremental,%.6f,repack,%.6f\n",append*1e3,rebuild*1e3);free(a.p);free(b.p);
}
static void packed_test(int paired){Raw r=raw_new(T),decoded=raw_new(T),scratch=raw_new(T);fixture(&r,paired,T);Cache c=cache_new(),rev=cache_new(),wrong=cache_new();pack_all(&c,&r,NB);validate(&c);decode_all(&c,&decoded);reverse(&rev,&c,0);reverse(&wrong,&c,1);validate(&rev);validate(&wrong);
 Query q[QN];rng=0x77184501;for(unsigned i=0;i<QN;i++)q[i]=query(T,i);
 double max_tile=0,max_direct=0,max_rev=0,max_wrong=0,loss=0;
 for(unsigned i=0;i<QN;i++){double ref[D],x[D],y[D];dense(&decoded,q+i,ref);dense(&r,q+i,x);loss+=mse(x,ref);
  decode_all(&c,&scratch);dense(&scratch,q+i,y);CK(error(ref,y)==0);
  tiles(&c,q+i,y);double e=error(ref,y);CK(e<1e-9);if(e>max_tile)max_tile=e;
  direct(&c,q+i,y);e=error(ref,y);CK(e<1e-9);if(e>max_direct)max_direct=e;
  direct(&rev,q+i,y);e=error(ref,y);CK(e<1e-9);if(e>max_rev)max_rev=e;
  direct(&wrong,q+i,y);e=error(ref,y);if(e>max_wrong)max_wrong=e;
 }CK(max_wrong>1e-4);
 const char*name=paired?"paired":"unstructured";
 printf("packed,%s,raw_bytes,%u,frame_bytes,%u,bits_per_element,%.9f,teacher_attention_MSE,%.9f,tile_delta,%.12g,direct_delta,%.12g,reorder_delta,%.12g,wrong_positions_delta,%.9f\n",name,T*D*4,BYTES,8.0*BYTES/(2*T*D),loss/QN,max_tile,max_direct,max_rev,max_wrong);
 double timings[5];for(unsigned mode=0;mode<4;mode++)timings[mode]=bench(mode,&c,&r,&scratch,q);timings[4]=bench(0,&c,&decoded,&scratch,q);
 printf("time_us_per_query,%s,dense_raw,%.6f,full_decode,%.6f,tile,%.6f,direct,%.6f,resident_decoded,%.6f\n",name,timings[0],timings[1],timings[2],timings[3],timings[4]);
 if(paired)append_test(&r,&c);
 free(c.p);free(rev.p);free(wrong.p);raw_free(&r);raw_free(&decoded);raw_free(&scratch);
}

/* Supplied operator recipe on a separate deliberately structured fixture.
 * The serialized frame contains all seed/phase/slope parameters and sparse
 * corrections. Discovery of this operator on a smaller synthetic fixture
 * was previously measured; here the task is *execution* at larger extent.
 */
enum { P=8, EX=2, OPBYTES=16+2*(3*D+P)+7*2*EX };
typedef struct {unsigned t,c;int delta;} Exception;
typedef struct {int kb[D],phase[P],v0[D],step[D];Exception ke[EX],ve[EX];} Operator;
static void exwrite(uint8_t*p,Exception e){u32(p,e.t);p[4]=(uint8_t)e.c;u16(p+5,(uint16_t)e.delta);}
static Exception exread(const uint8_t*p){Exception e={g32(p),p[4],s16(p+5)};CK(e.t<T&&e.c<D);return e;}
static void operator_frame(uint8_t*p){memcpy(p,"OR01",4);u32(p+4,T);u16(p+8,D);u16(p+10,P);u16(p+12,EX);u16(p+14,EX);
 unsigned a=16;for(unsigned c=0;c<D;c++,a+=2)u16(p+a,(uint16_t)((int)(c%17)-11));for(unsigned g=0;g<P;g++,a+=2)u16(p+a,3*g);
 for(unsigned c=0;c<D;c++,a+=2)u16(p+a,(uint16_t)((int)(c%19)-9));
 for(unsigned c=0;c<D;c++,a+=2)u16(p+a,(uint16_t)((int)(c%5)-2));
 exwrite(p+a,(Exception){17,3,7});a+=7;exwrite(p+a,(Exception){3911,33,-5});a+=7;exwrite(p+a,(Exception){35,9,11});a+=7;exwrite(p+a,(Exception){3209,14,-13});a+=7;CK(a==OPBYTES);
}
static Operator read_operator(const uint8_t*p){Operator o;CK(!memcmp(p,"OR01",4)&&g32(p+4)==T&&g16(p+8)==D&&g16(p+10)==P&&g16(p+12)==EX&&g16(p+14)==EX);unsigned a=16;
 for(unsigned c=0;c<D;c++,a+=2)o.kb[c]=s16(p+a);
 for(unsigned g=0;g<P;g++,a+=2)o.phase[g]=s16(p+a);
 for(unsigned c=0;c<D;c++,a+=2)o.v0[c]=s16(p+a);
 for(unsigned c=0;c<D;c++,a+=2)o.step[c]=s16(p+a);
 for(unsigned i=0;i<EX;i++,a+=7)o.ke[i]=exread(p+a);
 for(unsigned i=0;i<EX;i++,a+=7)o.ve[i]=exread(p+a);
 CK(a==OPBYTES&&o.ke[0].t!=o.ke[1].t);return o;
}
static void operator_raw(Raw*r){for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){unsigned i=t*D+c;
 r->k[i]=(int16_t)((int)(3*(t%P))+(int)(c%17)-11);r->v[i]=(int16_t)((int)(c%19)-9+(int)t*((int)(c%5)-2));}
 r->k[17*D+3]+=7;r->k[3911*D+33]-=5;r->v[35*D+9]+=11;r->v[3209*D+14]-=13;
}
static int64_t patch_score(const Operator*o,const Query*q,unsigned t){int64_t z=0;for(unsigned i=0;i<EX;i++)if(o->ke[i].t==t)z+=(int64_t)q->q[o->ke[i].c]*o->ke[i].delta;return z;}
static double xexp(double x,unsigned long long*n){if(n)(*n)++;return exp(x);}
static double xexpm1(double x,unsigned long long*n){if(n)(*n)++;return expm1(x);}
static void op_attention(const Operator*o,const Query*q,double*y,unsigned long long*calls){
 CK(q->beta>=0);int64_t qs=0,common=0;for(unsigned d=0;d<D;d++){qs+=q->q[d];common+=(int64_t)q->q[d]*o->kb[d];}
 double base[P],mx=-INFINITY;unsigned count[P]={0},last[P]={0};
 for(unsigned g=0;g<P;g++){base[g]=(common+qs*o->phase[g])/256.0;unsigned first=q->lo+(g+P-q->lo%P)%P;if(first<=q->pos){count[g]=(q->pos-first)/P+1;last[g]=first+(count[g]-1)*P;double m=base[g]+q->beta*((double)last[g]-q->pos);if(m>mx)mx=m;}}
 for(unsigned i=0;i<EX;i++){unsigned t=o->ke[i].t;if(eligible(q,t)){double s=base[t%P]+q->beta*((double)t-q->pos)+patch_score(o,q,t)/256.0;if(s>mx)mx=s;}}
 CK(isfinite(mx));double z=0,zt=0;
 /* Each phase has t=last-P*j; closed geometric zeroth and first moments.
  * beta=0 is polynomial count/moment; expm1 avoids subtraction of two
  * nearly equal numbers at the declared positive test beta.
  */
 double lr=-q->beta*P,r=1,dr=0;
 if(q->beta){r=xexp(lr,calls);dr=-xexpm1(lr,calls);}
 for(unsigned g=0;g<P;g++)if(count[g]){
  double n=count[g],A=n,J=n*(n-1)*0.5;
  if(q->beta){double em=xexpm1(n*lr,calls);double rn=1+em;A=-em/dr;J=(r*A-n*rn)/dr;}
  double w=xexp(base[g]+q->beta*((double)last[g]-q->pos)-mx,calls);
  z+=w*A;zt+=w*(last[g]*A-P*J);
 }
 for(unsigned i=0;i<EX;i++){unsigned t=o->ke[i].t;if(eligible(q,t)){double b=base[t%P]+q->beta*((double)t-q->pos)-mx;double dw=xexp(b+patch_score(o,q,t)/256.0,calls)-xexp(b,calls);z+=dw;zt+=t*dw;}}
 CK(z>0);for(unsigned c=0;c<D;c++)y[c]=o->v0[c]*z+o->step[c]*zt;
 for(unsigned i=0;i<EX;i++){unsigned t=o->ve[i].t;if(eligible(q,t)){double l=base[t%P]+q->beta*((double)t-q->pos)+patch_score(o,q,t)/256.0; y[o->ve[i].c]+=xexp(l-mx,calls)*o->ve[i].delta;}}
 for(unsigned c=0;c<D;c++)y[c]/=z;
}
static void operator_test(void){uint8_t frame[OPBYTES];operator_frame(frame);Operator o=read_operator(frame);Raw r=raw_new(T);operator_raw(&r);
 for(unsigned t=0;t<T;t++)for(unsigned c=0;c<D;c++){int k=o.kb[c]+o.phase[t%P],v=o.v0[c]+(int)t*o.step[c];for(unsigned i=0;i<EX;i++){if(o.ke[i].t==t&&o.ke[i].c==c)k+=o.ke[i].delta;if(o.ve[i].t==t&&o.ve[i].c==c)v+=o.ve[i].delta;}CK(k==r.k[t*D+c]&&v==r.v[t*D+c]);}
 Query q[QN];rng=0x77184501;for(unsigned i=0;i<QN;i++)q[i]=query(T,i);
 double delta=0;unsigned long long dense_exp=0,calls=0;for(unsigned i=0;i<QN;i++){double a[D],b[D];dense(&r,q+i,a);op_attention(&o,q+i,b,&calls);double e=error(a,b);CK(e<1e-7);if(e>delta)delta=e;dense_exp+=q[i].pos-q[i].lo+1;}
 double dt[3],ot[3];unsigned repeats=64;for(unsigned rep=0;rep<3;rep++){double start=now(),check=0;for(unsigned k=0;k<repeats;k++)for(unsigned i=0;i<QN;i++){double a[D];dense(&r,q+i,a);check+=a[rep];}dt[rep]=(now()-start)*1e6/(QN*repeats);sink+=check;start=now();check=0;for(unsigned k=0;k<repeats;k++)for(unsigned i=0;i<QN;i++){double a[D];op_attention(&o,q+i,a,NULL);check+=a[rep];}ot[rep]=(now()-start)*1e6/(QN*repeats);sink+=check;}
 for(unsigned i=0;i<3;i++)for(unsigned j=i+1;j<3;j++){if(dt[j]<dt[i]){double x=dt[j];dt[j]=dt[i];dt[i]=x;}if(ot[j]<ot[i]){double x=ot[j];ot[j]=ot[i];ot[i]=x;}}
 printf("operator,raw_bytes,%u,frame_bytes,%u,bits_per_element,%.9f,queries,%u,dense_position_exps,%llu,recipe_exp_expm1_calls,%llu,max_abs_output_delta,%.12g\n",T*D*4,OPBYTES,8.0*OPBYTES/(2*T*D),QN,dense_exp,calls,delta);
 printf("operator_time_us_per_query,dense,%.6f,recipe,%.6f\n",dt[1],ot[1]);raw_free(&r);
}

/* Small differentiable adapter over a frozen packed cache. This is not
 * training the model or making old KV valid after weight updates.
 * 64 query-dependent channel gains a[c], two value gains b, two shifts z;
 * continuous metadata (doubles) is explicit training state. All packed
 * codes are immutable. Dense oracle materializes independently decoded
 * base vectors, not the student parameters; test VJP and finite differences.
 */
typedef struct {double p[NP];} Params;
typedef struct {double p[ST],y[D];} Forward;
static double getk(const Cache*c,const Raw*decoded,unsigned t,unsigned d,int packed){return packed?kval(cblock(c,t/B),t%B,d):decoded->k[t*D+d];}
static double getv(const Cache*c,const Raw*decoded,unsigned t,unsigned d,int packed){return (packed?vval(cblock(c,t/B),t%B,d):decoded->v[t*D+d])/32.0;}
static void train_forward(const Cache*c,const Raw*decoded,const Params*a,const Query*q,int packed,Forward*f){
 double max=-INFINITY;memset(f,0,sizeof(*f));
 for(unsigned t=0;t<ST;t++)if(eligible(q,t)){double l=0;
  if(packed){const uint8_t*b=cblock(c,t/B);for(unsigned d=0;d<D;d++){double k=s16(b+KB+4*d)+(double)g16(b+KB+4*d+2)*code(b,t%B,d,0);l+=q->q[d]*a->p[d]*k;}}
  else for(unsigned d=0;d<D;d++)l+=q->q[d]*a->p[d]*decoded->k[t*D+d];
  f->p[t]=l/256.0+q->beta*((double)t-q->pos);if(f->p[t]>max)max=f->p[t];}
 double z=0;for(unsigned t=0;t<ST;t++)if(eligible(q,t)){f->p[t]=exp(f->p[t]-max);z+=f->p[t];}
 CK(z>0);double offset=0;
 for(unsigned t=0;t<ST;t++)if(eligible(q,t)){f->p[t]/=z;unsigned b=t/B;double g=a->p[D+b],shift=a->p[D+SB+b];
  if(packed){const uint8_t*row=cblock(c,b);double s=g*g16(row+KB+KPAR+4*(t%B)+2)/32.0;offset+=f->p[t]*(shift+g*s16(row+KB+KPAR+4*(t%B))/32.0);double w=f->p[t]*s;for(unsigned d=0;d<D;d++)f->y[d]+=w*code(row,t%B,d,1);}
  else for(unsigned d=0;d<D;d++)f->y[d]+=f->p[t]*(g*getv(c,decoded,t,d,0)+shift);
 }
 if(packed)for(unsigned d=0;d<D;d++)f->y[d]+=offset;
}
static void teacher(const Raw*r,const Query*q,double*y){State s;init(&s);for(unsigned b=0;b<SB;b++)dense_block(&s,r->k+b*B*D,r->v+b*B*D,b*B,q);finish(&s,y);for(unsigned d=0;d<D;d++)y[d]/=32.0;}
static double train_loss(const Cache*c,const Raw*decoded,const Params*a,const Query*q,const double*target,int packed,double*grad){
 Forward f;train_forward(c,decoded,a,q,packed,&f);double loss=0,dy[D],sumdy=0,doty=0;
 for(unsigned d=0;d<D;d++){double e=f.y[d]-target[d];loss+=e*e/(2*D);dy[d]=e/D;sumdy+=dy[d];doty+=dy[d]*f.y[d];}
 if(!grad)return loss;
 memset(grad,0,NP*sizeof(*grad));
 for(unsigned t=0;t<ST;t++)if(eligible(q,t)){unsigned b=t/B;double dotv=0;
  if(packed){const uint8_t*p=cblock(c,b);double s=g16(p+KB+KPAR+4*(t%B)+2)/32.0,o=s16(p+KB+KPAR+4*(t%B))/32.0;double r=0;for(unsigned d=0;d<D;d++)r+=dy[d]*code(p,t%B,d,1);dotv=s*r+o*sumdy;}
  else for(unsigned d=0;d<D;d++)dotv+=dy[d]*getv(c,decoded,t,d,0);
  double dl=f.p[t]*(a->p[D+b]*dotv+a->p[D+SB+b]*sumdy-doty);
  grad[D+b]+=f.p[t]*dotv;grad[D+SB+b]+=f.p[t]*sumdy;
  for(unsigned d=0;d<D;d++)grad[d]+=dl*q->q[d]*getk(c,decoded,t,d,packed)/256.0;
 }return loss;
}
static double batch_loss(const Cache*c,const Raw*d,const Raw*r,const Params*a,const Query*q,unsigned n,double*grad){
 double z=0;if(grad)memset(grad,0,NP*sizeof(*grad));for(unsigned i=0;i<n;i++){double y[D],g[NP];teacher(r,q+i,y);z+=train_loss(c,d,a,q+i,y,1,grad?g:NULL);if(grad)for(unsigned j=0;j<NP;j++)grad[j]+=g[j]/n;}return z/n;
}
static void training_test(void){Raw r=raw_new(ST),d=raw_new(ST);fixture(&r,1,ST);Cache c={mem(H+SB*BS)};memcpy(c.p,"KP01",4);u32(c.p+4,ST);u16(c.p+8,D);u16(c.p+10,B);u32(c.p+12,SB);pack_all(&c,&r,SB);for(unsigned b=0;b<SB;b++)decode_block(cblock(&c,b),d.k+b*B*D,d.v+b*B*D);
 Params a,best;for(unsigned i=0;i<NP;i++)a.p[i]=i<D+SB?1:0;best=a;Query fit[128],val[64],test[64];rng=0x91237ca1;
 for(unsigned i=0;i<128;i++)fit[i]=query(ST,i);
 rng=0x8bc166a9;for(unsigned i=0;i<64;i++)val[i]=query(ST,i);
 rng=0x671fa082;for(unsigned i=0;i<64;i++)test[i]=query(ST,i);
 double target[D],g[NP],h[NP];teacher(&r,fit,target);double pl=train_loss(&c,&d,&a,fit,target,1,g),dl=train_loss(&c,&d,&a,fit,target,0,h);CK(fabs(pl-dl)<1e-14);
 double max_vjp=0,max_fd=0;for(unsigned i=0;i<NP;i++){double e=fabs(g[i]-h[i]);if(e>max_vjp)max_vjp=e;CK(e<1e-12);Params l=a,u=a;double eps=1e-5;l.p[i]-=eps;u.p[i]+=eps;
 double fd=(train_loss(&c,&d,&u,fit,target,1,NULL)-train_loss(&c,&d,&l,fit,target,1,NULL))/(2*eps);e=fabs(fd-g[i]);if(e>max_fd)max_fd=e;CK(e<1e-7);}
 double targets[64][D];for(unsigned i=0;i<64;i++){teacher(&r,val+i,targets[i]);double l1=train_loss(&c,&d,&a,val+i,targets[i],1,g),l2=train_loss(&c,&d,&a,val+i,targets[i],0,h);CK(fabs(l1-l2)<1e-13);for(unsigned j=0;j<NP;j++){double e=fabs(g[j]-h[j]);if(e>max_vjp)max_vjp=e;CK(e<1e-11);}}
 double times[2][3];for(unsigned method=0;method<2;method++)for(unsigned rep=0;rep<3;rep++){double z=now(),sum=0;for(unsigned pass=0;pass<32;pass++)for(unsigned i=0;i<64;i++){sum+=train_loss(&c,&d,&a,val+i,targets[i],method,g);sum+=g[rep];}times[method][rep]=(now()-z)*1e6/(32*64);sink+=sum;}
 for(unsigned m=0;m<2;m++)for(unsigned i=0;i<3;i++)for(unsigned j=i+1;j<3;j++)if(times[m][j]<times[m][i]){double z=times[m][j];times[m][j]=times[m][i];times[m][i]=z;}
 printf("training_working_set,raw_base_bytes,%u,packed_base_bytes,%u,dense_forward_vjp_us,%.6f,packed_forward_vjp_us,%.6f\n",4*ST*D,H+SB*BS,times[0][1],times[1][1]);
 double baseline=batch_loss(&c,&d,&r,&a,test,64,NULL),bestloss=batch_loss(&c,&d,&r,&a,val,64,NULL),origval=bestloss;unsigned win=0;
 for(unsigned epoch=1;epoch<=40;epoch++){batch_loss(&c,&d,&r,&a,fit,128,g);for(unsigned i=0;i<NP;i++)a.p[i]-=0.5*g[i];double loss=batch_loss(&c,&d,&r,&a,val,64,NULL);if(loss<bestloss){best=a;bestloss=loss;win=epoch;}}
 double final=batch_loss(&c,&d,&r,&best,test,64,NULL);
 printf("training,parameters,%u,parameter_bytes_double,%zu,gradient_bytes,%zu,vjp_max_delta,%.12g,finite_diff_max_delta,%.12g,selected_epoch,%u,validation_baseline_MSE,%.12g,validation_selected_MSE,%.12g,test_baseline_MSE,%.12g,test_selected_MSE,%.12g\n",NP,sizeof(a.p),sizeof(g),max_vjp,max_fd,win,2*origval,2*bestloss,2*baseline,2*final);
 raw_free(&r);raw_free(&d);free(c.p);
}
int main(void){
 printf("geometry,tokens,%u,head_dim,%u,block_tokens,%u,query_count,%u\n",T,D,B,QN);
 printf("materialized_KV_bytes_per_query,full,%u,tile,%u,direct,0,prepared_query_bytes,%zu\n",4*T*D,4*B*D,sizeof(int64_t)*D);
 packed_test(1);packed_test(0);operator_test();training_test();printf("checks,pass,benchmark_sink,%.9g\n",sink);return 0;
}
