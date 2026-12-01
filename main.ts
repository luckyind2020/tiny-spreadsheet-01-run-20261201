import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const Y=c=>({e:c}),K=v=>v?.e,N=v=>typeof v=='number',A=x=>isFinite(x)?x:Y(v5);
const v1='#VALUE!',v2='#DIV/0!',v3='#N/A',v4='#REF!',v5='#NUM!',v6='#NAME?';
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+))\s*(%?)\s*$/;
const U=v=>N(v)?v:v==null?0:K(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:Y(v1))(NT.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:K(v)?v:v==null?false:N(v)?v!==0:({TRUE:1,FALSE:0})[v.toUpperCase()]??Y(v1);
const R=v=>N(v)?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a==null)a=N(b)?0:typeof b=='string'?'':false;if(b==null)b=N(a)?0:typeof a=='string'?'':false;a=typeof a=='string'?a.toLowerCase():a;b=typeof b=='string'?b.toLowerCase():b;const x=R(a),y=R(b);return x-y||(a<b?-1:a>b?1:0)};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||K(x)||R(x)!==R(v))continue;const o=C(x,v);if(o==0||t*o<0){if(!t)return k;f=k}else if(t)break}return f};
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const CV=w=>[w.charCodeAt(0)-64,+w.slice(1)];
function P(s){const q=[...s.matchAll(RX)];let i=0;const D=[];
const is=v=>q[i]?.[5]===v,ex=v=>{if(!is(v))throw 0;i++};
const pr=()=>{const t=q[i++];if(!t)throw 0;
if(t[1]||t[2])return()=>t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"');
if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=CV(p[0]),b=p[1]?CV(p[1]):a,r=[a[0],a[1],b[0],b[1]],f=()=>p[1]?Y(v1):V(a[0],a[1]);return f.q=r,D.push(r),f}
if(t[4]){const w=t[4].toUpperCase();if(!is('('))return()=>({TRUE:true,FALSE:false})[w]??Y(v6);i++;const a=[];while(!is(')'))a.push(pe(0)),is(',')&&i++;ex(')');return()=>G[w]?G[w](a):Y(v6)}
const e=pe(0);ex(')');return e};
const un=()=>{if(is('-')||is('+')){const o=q[i++][5],a=un();return()=>{const v=a(),x=U(v);return o=='+'?v:K(x)?x:-x||0}}return pr()};
const pc=()=>{let a=un();while(is('%')){i++;const b=a;a=()=>{const x=U(b());return K(x)?x:x/100}}return a};
const LV=['=<><=>=','&','+-','*/','^'];
const pe=d=>{let a=d==4?pc():pe(d+1);while(LV[d].includes(q[i]?.[5])){const o=q[i++][5],l=a,r=d==4?pc():pe(d+1);a=()=>BI(o,l(),r())}return a};
const t=pe(0);if(q[i])throw 0;return[t,D]}
let X;
const V=(c,r)=>{const x=X[r*32+c];return!x?null:!x.f?x.v:x.z?Y('#CIRC!'):x.v??=x.a()??0};
const E=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const M=a=>{const o=[];for(const n of a){const q=n.q;for(const v of q?E(q):[U(n())]){if(K(v))return v;if(!q||N(v))o.push(v)}}return o};
const SM=x=>x.reduce((s,y)=>s+y,0);
const NM=(a,f)=>{const x=M(a);return K(x)?x:f(x)};
const W=n=>{const v=U(n());return K(v)?v:Math.trunc(v)};
const T=(a,l)=>{const z=AC(a,1,2);if(z)return z;const t=S(a[0]());if(K(t))return t;const n=a.length==2?W(a[1]):1;if(K(n))return n;if(n<0)return Y(v1);return l?t.slice(0,n):t.slice(t.length-n)};
const J=(a,k)=>{const z=AC(a,1,1);if(z)return z;let n=U(a[0]());if(K(n))return n;n=F(n);if(n<61||n>2958465)return Y(v5);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const AC=(a,l,h)=>a.length<l||a.length>h?Y(v1):0;
const G={
SUM:a=>NM(a,x=>A(SM(x))),
AVERAGE:a=>NM(a,x=>x.length?A(SM(x)/x.length):Y(v2)),
MIN:a=>NM(a,x=>x.length?Math.min(...x):0),
MAX:a=>NM(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=x.q;if(q){for(const v of E(q))if(N(v))n++}else{const v=x();if(N(v)||v===!0||v===!1||typeof v=='string'&&!K(U(v)))n++}}return n},
IF:a=>{const z=AC(a,2,3);if(z)return z;const c=B(a[0]());if(K(c))return c;return c?a[1]():a.length==3?a[2]():false},
VLOOKUP:a=>{const z=AC(a,3,4);if(z)return z;const v=a[0]();if(K(v))return v;if(v==null)return Y(v3);const q=a[1].q;if(!q)return Y(v1);const c=W(a[2]);if(K(c))return c;const p=a.length==4?B(a[3]()):true;if(K(p))return p;if(c<1)return Y(v1);if(c>q[2]-q[0]+1)return Y(v4);q[2]=q[0];const k=L(v,E(q),p?1:0);return k<0?Y(v3):V(q[0]+c-1,q[1]+k)},
INDEX:a=>{const z=AC(a,2,3);if(z)return z;const q=a[0].q;if(!q)return Y(v1);let r=W(a[1]);if(K(r))return r;let c=1;if(a.length==3){c=W(a[2]);if(K(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return Y(v1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Y(v4);return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const z=AC(a,2,3);if(z)return z;const v=a[0]();if(K(v))return v;if(v==null)return Y(v3);const q=a[1].q;if(!q)return Y(v1);let t=1;if(a.length==3){t=W(a[2]);if(K(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return Y(v3);const k=L(v,E(q),t);return k<0?Y(v3):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=n.q;for(const v of q?E(q):[n()]){const t=S(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>T(a,1),
RIGHT:a=>T(a,0),
LEN:a=>{const z=AC(a,1,1);if(z)return z;const t=S(a[0]());return K(t)?t:t.length},
DATE:a=>{const e=AC(a,3,3);if(e)return e;const p=a.map(W),[y,m,d]=p;for(const x of p)if(K(x))return x;if(y<1900||y>9999)return Y(v5);const w=y*12+m-1,z=F(w/12),s=F(Date.UTC(z,w-z*12,1)/864e5)+d-1+25569;return s>=61&&s<=2958465?s:Y(v5)},
YEAR:a=>J(a,0),
MONTH:a=>J(a,1),
DAY:a=>J(a,2)};
const BI=(o,a,b)=>{
if(o=='&'){const s=S(a),t=K(s)?s:S(b);return K(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(K(a))return a;if(K(b))return b;const r=C(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=U(a);if(K(x))return x;const y=U(b);if(K(y))return y;
if('+-*'.includes(o))return A(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?Y(v2):A(x/y);
if(!x)return y==0?Y(v5):y<0?Y(v2):0;
const p=x**y;return p!=p?Y(v5):A(p)};
function WB(t){
X={};
for(const ln of t.split('\n').filter(x=>x)){const[rf,s]=ln.split('\t'),[c,r]=CV(rf),x={c,r,rf};
if(s[0]=='='){x.f=1;[x.a,x.d]=P(s.slice(1))}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':s&&s==+s?+s:s;
X[r*32+c]=x}
const fs=Object.values(X).filter(x=>x.f);
for(const f of fs){const o=new Set;for(const q of f.d)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.add(g);f.e=o}
for(const f of fs){const s=new Set([f]),q=[...f.e];while(q.length){const w=q.pop();if(w===f){f.z=1;break}if(!s.has(w)){s.add(w);q.push(...w.e)}}}
const Q=v=>K(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
return fs.map(x=>x.rf+'\t'+Q(V(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',WB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
