import{mkdirSync as M,readdirSync as L,readFileSync as R,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),Z=v=>v&&v.e,fl=Math.floor;
const A=E('#VALUE!'),B=E('#DIV/0!'),C=E('#REF!'),D=E('#N/A'),F=E('#NUM!'),G=E('#CIRC!'),H=E('#NAME?'),J='TRUE',K='FALSE';
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|[A-Za-z_][A-Za-z0-9_.]*|\d+(?:\.\d+)?|<>|<=|>=|[-+*/^&=<>%(),]/g;
const at2=x=>[x.charCodeAt(0)-64,+x.slice(1)];
function parse(src){const ts=(src.match(TR)||[]).map(x=>x[0]==='"'?[1,x.slice(1,-1).replaceAll('""','"')]:/^\$?[A-Z]\$?\d/.test(x)?[2,x.replaceAll('$','')]:/^\d/.test(x)?[0,+x]:/^[A-Za-z_]/.test(x)?[3,x.toUpperCase()]:[4,x]);let i=0;
const op=v=>ts[i]&&ts[i][0]===4&&ts[i][1]===v;
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&ts[i][0]===4&&o.includes(ts[i][1])){const p=ts[i++][1];a=['b',p,a,n()]}return a};
const prim=()=>{const t=ts[i++];if(t[0]<2)return['l',t[1]];
if(t[0]===2){const[u,w]=t[1].split(':').map(at2);if(!w)return['r',u[0],u[1]];return['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]}
if(t[0]===3){if(op('(')){i++;const g=[];if(!op(')')){g.push(cmp());while(op(',')){i++;g.push(cmp())}}i++;return['f',t[1],g]}if(t[1]===J||t[1]===K)return['l',t[1]===J];return['n',t[1]]}
const e=cmp();i++;return e};
const un=()=>{let a=op('-')||op('+')?['u',ts[i++][1],un()]:prim();while(op('%')){i++;a=['p',a]}return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return cmp()}
function wb(text){const cs=new Map();
for(const line of text.split('\n')){if(!line)continue;const[rf,s]=line.split('\t'),[c,r]=at2(rf),x={c,r,rf};
if(s[0]==='='){x.a=parse(s.slice(1));x.f=1}else x.v=s[0]==="'"?s.slice(1):s===J?true:s===K?false:s!==''&&s==+s?+s:s;cs.set(r*32+c,x)}
const fs=[...cs.values()].filter(x=>x.f);
const dn=f=>{const d=[],wk=n=>{const k=n[0];if(k==='r'){const g=cs.get(n[2]*32+n[1]);if(g&&g.f)d.push(g)}else if(k==='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.push(g)}else for(const a of k==='b'?[n[2],n[3]]:k==='f'?n[2]:k==='u'?[n[2]]:k==='p'?[n[1]]:[])wk(a)};wk(f.a);return d};
const cc=new Set();
for(const f of fs){const se=new Set([f]),q=dn(f);while(q.length){const w=q.pop();if(se.has(w)){if(w===f)cc.add(f);continue}se.add(w);q.push(...dn(w))}}
const Q=x=>isFinite(x)?x:F;
const cv=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return G;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const tn=v=>{if(v===+v)return v;if(v===null)return 0;if(Z(v))return v;if(v===!0)return 1;if(v===!1)return 0;const m=NR.exec(v);return m===null?A:m[2]==='%'?+m[1]/100:+m[1]};
const tt=v=>{if(v+''===v)return v;if(v===null)return'';if(Z(v))return v;if(v===!0)return J;if(v===!1)return K;return v===0?'0':''+(+v.toPrecision(15))};
const tb=v=>{if(v===!0||v===!1)return v;if(Z(v))return v;if(v===null)return false;if(v===+v)return v;const u=v.toUpperCase();return u===J?1:u===K?0:A};
const rk=v=>v===+v?0:v+''===v?1:2;
const od=(a,b)=>{if(a===null)a=b===+b?0:b+''===b?'':false;if(b===null)b=a===+a?0:a+''===a?'':false;const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(rk(a)===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?al(q):[ev(n)]){const x=q?v:tn(v);if(Z(x))return x;if(x===+x)o.push(x)}}return o};
const lk=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||Z(x)||rk(x)!==rv)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>Z(v)?v:Math.trunc(v),wi=x=>wh(tn(ev(x)));
const ag=(a,f)=>{const x=nm(a);return Z(x)?x:f(x)};
const sd=(a,lf)=>{const t=tt(ev(a[0]));if(Z(t))return t;const n=a[1]?wi(a[1]):1;if(Z(n))return n;if(n<0)return A;return lf?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{const x=tn(ev(a[0]));if(Z(x))return x;const n=fl(x);if(n<61||n>2958465)return F;return+new Date((n-25569)*864e5).toISOString().split(/[-T]/)[k]};
const AR={SUM:[1,99],AVERAGE:[1,99],MIN:[1,99],MAX:[1,99],COUNT:[1,99],CONCAT:[1,99],IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
const FN={
SUM:a=>ag(a,x=>Q(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?Q(x.reduce((s,y)=>s+y,0)/x.length):B),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);for(const v of q?al(q):[ev(g)]){n+=v===+v?1:!q&&(v===!0||v===!1||v+''===v&&!Z(tn(v)))?1:0}}return n},
IF:a=>{const c=tb(ev(a[0]));if(Z(c))return c;if(c)return ev(a[1]);return a[2]?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(Z(v)||v===null)return v===null?D:v;const q=rc(a[1]);if(!q)return A;const col=wi(a[2]);if(Z(col))return col;const ap=a[3]?tb(ev(a[3])):true;if(Z(ap))return ap;if(col<1)return A;if(col>q[2]-q[0]+1)return C;const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return D;return cv(q[0]+col-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return A;let row=wi(a[1]);if(Z(row))return row;let col=1;if(a[2]){col=wi(a[2]);if(Z(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return A;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return C;return cv(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{const v=ev(a[0]);if(Z(v)||v===null)return v===null?D:v;const q=rc(a[1]);if(!q)return A;let t=a[2]?wi(a[2]):1;if(Z(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return D;const k=lk(v,al(q),t);return k<0?D:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?al(q):[ev(g)]){const t=tt(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(ev(a[0]));return Z(t)?t:t.length},
DATE:a=>{const p=a.map(wi);for(const x of p)if(Z(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return F;const mo=y*12+m-1,yy=fl(mo/12),s=fl(new Date(0).setUTCFullYear(yy,mo-yy*12,1)/864e5)+25569+d-1;if(s<61||s>2958465)return F;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return cv(n[1],n[2]);if(k==='g')return A;if(k==='n')return H;
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return Z(x)?x:-x||0}
if(k==='p'){const x=tn(ev(n[1]));return Z(x)?x:x/100}
if(k==='f'){const f=FN[n[1]];if(!f)return H;const r=AR[n[1]];if(n[2].length<r[0]||n[2].length>r[1])return A;return f(n[2])}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){if(op==='&'){const s=tt(a);if(Z(s))return s;const t=tt(b);return Z(t)?t:s+t}
if(!'+-*/^&'.includes(op)){if(Z(a))return a;if(Z(b))return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=tn(a);if(Z(x))return x;const y=tn(b);if(Z(y))return y;
if(op==='+')return Q(x+y);if(op==='-')return Q(x-y);if(op==='*')return Q(x*y);if(op==='/')return y===0?B:Q(x/y);
if(x===0&&y===0)return F;if(x===0&&y<0)return B;const p=x**y;return Number.isNaN(p)?F:Q(p)}
return fs.map(f=>{const v=cv(f.c,f.r);return f.rf+'\t'+(Z(v)?v.e:v===!0?J:v===!1?K:v+''===v?JSON.stringify(v):''+v)+'\n'}).join('')}
for(const id of L(I)){const o=O+'/'+id;M(o,{recursive:true});W(o+'/values.txt',wb(R(I+'/'+id+'/workbook.txt','utf8')))}
