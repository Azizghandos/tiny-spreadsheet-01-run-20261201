import*as f from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),Z=v=>v?.e;
const[A,B,C,D,F,G,H]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(E),J='TRUE',K='FALSE';
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|[A-Za-z_]\w*|\d+(?:\.\d+)?|<>|<=|>=|[-+*/^&=<>%(),]/g;
const at2=x=>[x.charCodeAt()-64,+x.slice(1)];
function wb(text){const cs=new Map();
const Q=x=>x*0==0?x:F;
const cv=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return G;return x.v??(x.v=x.e()??0)};
const tn=v=>{if(v===+v)return v;if(v==null)return 0;if(Z(v))return v;if(v===!0||v===!1)return+v;const m=NR.exec(v);return m===null?A:+m[1]/(m[3]?100:1)};
const tt=v=>{if(v+''===v)return v;if(v==null)return'';if(Z(v))return v;if(v===!0||v===!1)return v?J:K;return+v.toPrecision(15)+''};
const tb=v=>{if(v===+v||v===!0||v===!1)return v;if(Z(v))return v;if(v===null)return!1;const u=v.toUpperCase();return u===J?1:u===K?0:A};
const rk=v=>v===+v?0:v+''===v?1:2;
const bl=(x,y)=>x??(y===+y?0:y+''===y?'':false);
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n.q||null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?al(q):[n()]){const x=q?v:tn(v);if(Z(x))return x;x===+x&&o.push(x)}}return o};
const lk=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||Z(x)||rk(x)!=rv)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
const wi=x=>{const v=tn(x());return Z(v)?v:v-v%1};
const ag=(a,f)=>{const x=nm(a);return Z(x)?x:f(x)};
const su=x=>x.reduce((s,y)=>s+y,0);
const sd=(a,lf)=>{const t=tt(a[0]());if(Z(t))return t;const n=a[1]?wi(a[1]):1;if(Z(n)||n<0)return Z(n)?n:A;return lf?t.slice(0,n):t.slice(-n||1e9)};
const pt=(a,k)=>{const x=tn(a[0]());if(Z(x))return x;const n=x|0;if(n<61||n>2958465)return F;return+new Date((n-25569)*864e5).toISOString().split(/\D/)[k]};
const FN={
SUM:a=>ag(a,x=>Q(su(x))),
AVERAGE:a=>ag(a,x=>x.length?Q(su(x)/x.length):B),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);for(const v of q?al(q):[g()]){n+=v===+v||!q&&(v===!0||v===!1||v+''===v&&!Z(tn(v)))}}return n},
IF:a=>{const c=tb(a[0]());return Z(c)?c:c?a[1]():a[2]?a[2]():false},
VLOOKUP:a=>{const v=a[0]();if(Z(v))return v;if(v===null)return D;const q=rc(a[1]);if(!q)return A;const col=wi(a[2]);if(Z(col))return col;const ap=a[3]?tb(a[3]()):true;if(Z(ap))return ap;if(col<1)return A;if(col>q[2]-q[0]+1)return C;const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?D:cv(q[0]+col-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return A;let row=wi(a[1]);if(Z(row))return row;let col=1;if(a[2]){col=wi(a[2]);if(Z(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return A;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return C;return cv(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{const v=a[0]();if(Z(v))return v;if(v===null)return D;const q=rc(a[1]);if(!q)return A;let t=a[2]?wi(a[2]):1;if(Z(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return D;const k=lk(v,al(q),t);return k<0?D:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?al(q):[g()]){const t=tt(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(a[0]());return Z(t)?t:t.length},
DATE:a=>{const p=a.map(wi);for(const x of p)if(Z(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return F;const mo=y*12+m-1,yy=(mo/12)|0,s=((Date.UTC(yy,mo%12,1)/864e5)|0)+25569+d-1;if(s<61||s>2958465)return F;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==='&'){const s=tt(a),t=tt(b);return Z(s)?s:Z(t)?t:s+t}
if(!'+-*/^'.includes(op)){if(Z(a))return a;if(Z(b))return b;const o=od(a,b);return eval('o'+(op==='='?'==':op==='<>'?'!=':op)+'0')}
const x=tn(a);if(Z(x))return x;const y=tn(b);if(Z(y))return y;
if(op==='/')return!y?B:Q(x/y);return op==='^'&&!x?(!y?F:y<0?B:0):Q({'+':x+y,'-':x-y,'*':x*y}[op]??x**y)}
function parse(src){const ts=(src.match(TR)||[]).map(x=>x[0]==='"'?[1,x.slice(1,-1).replace(/""/g,'"')]:/^\$?[A-Z]\$?\d/.test(x)?[2,x.replace(/\$/g,'')]:/^\d/.test(x)?[0,+x]:/^[A-Za-z_]/.test(x)?[3,x.toUpperCase()]:[4,x]);let i=0;const dp=[];
const op=v=>ts[i]?.[0]===4&&ts[i][1]===v;
const bin=(n,o)=>()=>{let a=n();while(ts[i]?.[0]===4&&o.includes(ts[i][1])){const p=ts[i++][1],l=a,r=n();a=()=>bn(p,l(),r())}return a};
const prim=()=>{const t=ts[i++];if(t[0]<2)return()=>t[1];
if(t[0]===2){const[u,w]=t[1].split(':').map(at2);if(!w){dp.push([u[0],u[1]]);const f=()=>cv(u[0],u[1]);f.q=[u[0],u[1],u[0],u[1]];return f}const q=[Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])];dp.push(q);const f=()=>A;f.q=q;return f}
if(t[0]===3){if(op('(')){i++;const g=[];if(!op(')')){g.push(cmp());while(op(',')){i++;g.push(cmp())}}i++;const fn=FN[t[1]];return()=>fn?fn(g):H}if(t[1]==J||t[1]==K)return()=>t[1]==J;return()=>H}
const e=cmp();i++;return e};
const un=()=>{let a;if(op('-')||op('+')){const s=ts[i++][1],v=un();a=()=>{const x=v(),y=tn(x);return s==='+'?x:Z(y)?y:-y||0}}else a=prim();while(op('%')){i++;const l=a;a=()=>{const x=tn(l());return Z(x)?x:x/100}}return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
const e=cmp();return[e,dp]}
for(const line of text.split('\n')){if(!line)continue;const[rf,s]=line.split('\t'),[c,r]=at2(rf),x={c,r,rf};
if(s[0]=='='){const[a,d]=parse(s.slice(1));x.e=a;x.d=d;x.f=1}else x.v=s[0]=="'"?s.slice(1):s===J||s===K?s===J:s&&s==+s?+s:s;cs.set(r*32+c,x)}
const fs=[...cs.values()].filter(x=>x.f);
const dn=f=>{const d=[];for(const q of f.d){if(!q[2]){const g=cs.get(q[1]*32+q[0]);if(g&&g.f)d.push(g)}else for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])d.push(g)}return d};
const cc=new Set();
for(const f of fs){const se=new Set([f]),q=dn(f);while(q.length){const w=q.pop();if(se.has(w)){w===f&&cc.add(f);continue}se.add(w);q.push(...dn(w))}}
return fs.map(f=>{const v=cv(f.c,f.r);return f.rf+'\t'+(Z(v)?v.e:v===!0?J:v===!1?K:v+''===v?JSON.stringify(v):v)+'\n'}).join('')}
for(const id of f.readdirSync(I)){const o=O+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
