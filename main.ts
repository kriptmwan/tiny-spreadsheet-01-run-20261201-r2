import *as a from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',U=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const K='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const k=c=>{throw{e:K[c]}};
const F=x=>isFinite(x)?x:k(5);
const N=v=>{
if(typeof v=='number')return v;
if(v==null)return 0;
if(v?.e)throw v;
if(typeof v=='boolean')return v?1:0;
const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);
if(!m)k(1);
return m[2]=='%'?Number(m[1])/100:Number(m[1]);
};
const S=v=>{
if(typeof v=='string')return v;
if(v==null)return'';
if(v?.e)throw v;
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return String(Number(v.toPrecision(15)));
};
const B=v=>{
if(typeof v=='boolean')return v;
if(v?.e)throw v;
if(v==null)return false;
if(typeof v=='number')return!!v;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??k(1);
};
const n=(v,t)=>v==null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const O=(x,y)=>{
x=n(x,y);y=n(y,x);
if(typeof x!=typeof y)return typeof x=='number'||typeof y=='boolean'?-1:1;
if(typeof x=='string')x=x.toLowerCase(),y=y.toLowerCase();
return(x>y)-(x<y);
};
const Y=v=>{
if(v?.e)return v.e;
if(typeof v=='boolean')return v?'TRUE':'FALSE';
if(typeof v=='string')return JSON.stringify(v);
return String(v||0);
};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const Q=s=>{
const o=[];let i=0;
while(s.slice(i).trim()){
TR.lastIndex=i;
const m=TR.exec(s);
if(!m)throw 0;
i=TR.lastIndex;
if(m[1])o.push(['l',+m[1]]);
else if(m[2])o.push(['l',m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]){
const p=m[3].replace(/\$/g,'').split(':'),A=p[0],D=p[1],c=A.charCodeAt(0)-64,r=+A.slice(1);
if(!D)o.push(['r',c,r]);
else{const e=D.charCodeAt(0)-64,t=+D.slice(1);o.push(['g',c<e?c:e,r<t?r:t,c<e?e:c,r<t?t:r])}
}
else if(m[4])o.push(['w',m[4].toUpperCase()]);
else o.push(['o',m[5]]);
}
return o;
};
const P=s=>{
const t=Q(s);let i=0;
const o=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const x=v=>{if(!o(v))throw 0;i++};
const b=(n,f)=>()=>{
let a=n();
while(t[i]&&t[i][0]=='o'&&f.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,n()]}
return a;
};
const n=()=>{
const v=t[i++];
if(!v)throw 0;
if('lrg'.includes(v[0]))return v;
if(v[0]=='w'){
if(o('(')){
i++;
const A=[];
if(!o(')')){A.push(d());while(o(',')){i++;A.push(d())}}
x(')');
return['f',v[1],A];
}
if(v[1]=='TRUE'||v[1]=='FALSE')return['l',v[1]=='TRUE'];
return v;
}
if(v[1]=='('){const e=d();x(')');return e}
throw 0;
};
const u=()=>o('-')||o('+')?['u',t[i++][1],u()]:n();
const p=()=>{
let a=u();
while(o('%')){i++;a=['u','%',a]}
return a;
};
const d=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const g=d();
if(t[i])throw 0;
return g;
};
const Z=(t,s,g)=>{
if(t[0]=='r')s.push(t);
else if(t[0]=='g')g.push(t);
else if(t[0]=='b')Z(t[2],s,g),Z(t[3],s,g);
else if(t[0]=='u')Z(t[2],s,g);
else if(t[0]=='f')for(const n of t[2])Z(n,s,g);
};
const W=t=>{
const m=new Map(),c=[];
for(const l of t.split('\n')){
if(!l)continue;
const i=l.indexOf('\t'),r=l.slice(0,i),f=l.slice(i+1);
const o=[r,r.charCodeAt(0)-64,+r.slice(1),f[0]=='=',null];
if(o[3])o[4]=P(f.slice(1));
else o[5]=f.startsWith("'")?f.slice(1):f=='TRUE'?true:f=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(f)?Number(f):f;
m.set(o[2]*32+o[1],o);c.push(o);
}
const h=c.filter(x=>x[3]),D=new Map();
for(const f of h){
const s=[],g=[];
Z(f[4],s,g);
const o=new Set();
for(const x of s){const y=m.get(x[2]*32+x[1]);if(y?.[3])o.add(y)}
for(const q of g)for(const y of h)if(y[1]>=q[1]&&y[1]<=q[3]&&y[2]>=q[2]&&y[2]<=q[4])o.add(y);
D.set(f,o);
}
const y=new Set();
for(const f of h){const s=new Set(D.get(f));for(const x of s)for(const t of D.get(x))s.add(t);if(s.has(f))y.add(f)}
const R=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const V=(c,r)=>{
const x=m.get(r*32+c);
if(!x?.[3])return x?.[5]??null;
if(y.has(x))return{e:K[6]};
try{x[5]??=E(x[4])}catch(e){x[5]=e}
return x[5];
};
const C=q=>{
const o=[];
for(let r=q[2];r<=q[4];r++)for(let j=q[1];j<=q[3];j++)o.push(V(j,r));
return o;
};
const M=a=>{
const o=[];
for(const x of a){
const q=R(x);
if(q)for(const v of C(q)){if(v?.e)throw v;if(typeof v=='number')o.push(v)}
else o.push(N(E(x)));
}
return o;
};
const L=(v,l,t)=>{
let f=-1;
for(let i=0;i<l.length;i++){
const x=l[i];
if(x==null||x?.e||typeof x!=typeof v)continue;
const o=O(x,v);
if(t===0){if(o===0)return i}
else if(t===1?o<=0:o>=0)f=i;
else break;
}
return f;
};
const A=(a,b,c)=>{if(a.length<b||a.length>c)k(1)};
const w=a=>Math.trunc(N(E(a)));
const H=(a,l)=>{
A(a,1,2);
const t=S(E(a[0]));
const n=a[1]?w(a[1]):1;
if(n<0)k(1);
return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const J=(a,p)=>{
A(a,1,1);
const n=w(a[0]);
if(n<61|n>2958465)k(5);
return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[p];
};
const X={
SUM(a){return F(M(a).reduce((p,v)=>p+v,0))},
AVERAGE(a){const x=M(a);return x.length?F(x.reduce((p,v)=>p+v,0)/x.length):k(0)},
MIN(a){const x=M(a);return x.length?Math.min(...x):0},
MAX(a){const x=M(a);return x.length?Math.max(...x):0},
COUNT(a){
let n=0;
for(const x of a){
const q=R(x);
if(q){for(const v of C(q))if(typeof v=='number')n++}
else try{const v=E(x);if(v!=null)N(v),n++}catch(e){}
}
return n;
},
IF(a){
A(a,2,3);
if(B(E(a[0])))return E(a[1]);
return a[2]?E(a[2]):false;
},
VLOOKUP(a){
A(a,3,4);
const v=E(a[0]);
if(v?.e)throw v;
if(v==null)k(4);
const q=R(a[1])||k(1);
const c=w(a[2]);
const p=a[3]?B(E(a[3])):true;
if(c<1)k(1);
if(c>q[3]-q[1]+1)k(2);
const j=L(v,C(['g',q[1],q[2],q[1],q[4]]),p?1:0);
if(j<0)k(4);
return V(q[1]+c-1,q[2]+j);
},
INDEX(a){
A(a,2,3);
const q=R(a[0])||k(1);
let r=w(a[1]),c=1;
if(a[2])c=w(a[2]);
else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;
if(r<1|c<1)k(1);
if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)k(2);
return V(q[1]+c-1,q[2]+r-1);
},
MATCH(a){
A(a,2,3);
const v=E(a[0]);
if(v?.e)throw v;
if(v==null)k(4);
const q=R(a[1])||k(1);
let t=a[2]?Math.sign(w(a[2])):1;
if(q[2]!=q[4]&&q[1]!=q[3])k(4);
const j=L(v,C(q),t);
return j<0?k(4):j+1;
},
CONCAT(a){
let s='';
for(const x of a){
const q=R(x);
for(const v of q?C(q):[E(x)])s+=S(v);
}
return s;
},
LEFT(a){return H(a,true)},
RIGHT(a){return H(a,false)},
LEN(a){A(a,1,1);return S(E(a[0])).length},
DATE(a){
A(a,3,3);
const[y,m,d]=a.map(w);
if(y<1900|y>9999)k(5);
const s=Date.UTC(y,m-1,d)/864e5+25569;
if(!(s>=61&&s<=2958465))k(5);
return s;
},
YEAR(a){return J(a,0)},
MONTH(a){return J(a,1)},
DAY(a){return J(a,2)},
};
const E=n=>{
switch(n[0]){
case'l':return n[1];
case'r':return V(n[1],n[2]);
case'g':k(1);
case'w':k(3);
case'u':{
if(n[1]=='+')return E(n[2]);
const x=N(E(n[2]));
return n[1]=='%'?x/100:-x||0;
}
case'f':{
const f=X[n[1]];
if(!f)k(3);
return f(n[2]);
}
case'b':{
const o=n[1],a=E(n[2]);
if(o=='&')return S(a)+S(E(n[3]));
if('<>=<><=>='.includes(o)){
if(a?.e)throw a;
const b=E(n[3]);
if(b?.e)throw b;
const w=O(a,b);
return{'=':w===0,'<>':w!==0,'<':w<0,'>':w>0,'<=':w<=0,'>=':w>=0}[o];
}
const x=N(a),y=N(E(n[3]));
if(o!='^')return F(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:y===0?k(0):x/y);
if(!x)!y?k(5):y<0&&k(0);
return F(Math.pow(x,y));
}
}
};
return c.filter(x=>x[3]).map(x=>x[0]+'\t'+Y(V(x[1],x[2]))+'\n').join('');
};
for(let j=1;j<=10;j++){
const id='i0'+(j<10?'0':'')+j;
a.mkdirSync(U+'/'+id,{recursive:true});
a.writeFileSync(U+'/'+id+'/values.txt',W(a.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
