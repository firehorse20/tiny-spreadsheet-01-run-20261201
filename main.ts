import f from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const isE=v=>v&&typeof v=='object'&&typeof v.e=='string',err=c=>{throw{e:c}},X=v=>{if(isE(v))throw v;return v},W=a=>Math.trunc(N(ev(a)));
const N=v=>(v=X(v),typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):err('#VALUE!'));
const T=v=>(v=X(v),typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:(v=X(v))===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:err('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const dc=(y,m,d)=>{let a=fl((14-m)/12),Y=y+4800-a,M=m+12*a-3;return d+fl((153*M+2)/5)+365*Y+fl(Y/4)-fl(Y/100)+fl(Y/400)-2472633};
const cd=z=>{z+=2472632;let b=fl((4*z+3)/146097),c=z-fl(b*146097/4),d=fl((4*c+3)/1461),e=c-fl(d*1461/4),m=fl((5*e+2)/153),g=fl(m/10);return[100*b+d-4800+g,m+3-12*g,e-fl((153*m+2)/5)+1]};
const EP=dc(1899,12,30);
let cells,DP,m,u;
function parse(s){DP=[];let t=[],i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{let m=t[i++];if(m[1])return['l',+m[1]];if(m[2])return['l',m[2].slice(1,-1).replace(/""/g,'"')];if(m[3]){let p=m[3].replaceAll('$','').split(':'),a=cv(p[0]),n;if(p.length<2)n=['r',a[0],a[1]];else{let b=cv(p[1]);n=['g',a[0],a[1],b[0],b[1]]}DP.push(n);return n}if(m[4]){let w=m[4].toUpperCase();if(op('(')){i++;let A=[];for(;;){if(op(')')){i++;return['f',w,A]}A.push(cmp());if(op(','))i++}}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}let e=cmp();i++;return e};
const un=()=>{let s=0;while(op('-')||op('+')){s^=t[i][5]==='-';i++}let a=prim();while(op('%')){i++;a=['p',a]}return s?['n','-',a]:a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<><=>=');return cmp()}
const val=(c,r)=>{let x=cells[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.ci)return{e:'#CIRC!'};if(x.v===undefined){try{x.v=ev(x.ast)??0}catch(e){x.v=e}}return x.v};
const rc=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cls=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const nums=a=>{let o=[];for(let n of a){let q=rc(n);if(q){for(let v of cls(q))typeof v=='number'?o.push(v):X(v)}else o.push(N(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1,w=rk(v);for(let k=0,x,o;k<l.length;k++){x=l[k];if(x===null||isE(x)||rk(x)!==w)continue;o=ord(x,v);if(!t){if(!o)return k}else if(o<=0)f=k;else break}return f};
const side=(a,l)=>{let t=T(ev(a[0])),n=a.length===2?W(a[1]):1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{let n=fl(N(ev(a[0])));return cd(n+EP)[k]};
const ag=(a,k)=>{let x=nums(a),s=0;if(k<3){for(let y of x)s+=y;return k===1?s:s/x.length}let w=x[0];for(let y of x)if(k===3?y<w:y>w)w=y;return w};
const F={
SUM:a=>ag(a,1),AVERAGE:a=>ag(a,2),MIN:a=>ag(a,3),MAX:a=>ag(a,4),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cls(q))if(typeof v=='number')n++}else{try{let v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){N(v);n++}}catch{}}}return n},
IF:a=>{let c=B(ev(a[0]));return c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{let v=X(ev(a[0]));if(v===null)err('#N/A');let q=rc(a[1])||err('#VALUE!'),c=W(a[2]),ap=a.length===4?B(ev(a[3])):true;if(c<1)err('#VALUE!');if(c>q[2]-q[0]+1)err('#REF!');let k=lk(v,cls([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)err('#N/A');return val(q[0]+c-1,q[1]+k)},
INDEX:a=>{let q=rc(a[0])||err('#VALUE!'),r=W(a[1]),c=a.length===3?W(a[2]):1;if(r<1||c<1)err('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)err('#REF!');return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{let v=X(ev(a[0]));if(v===null)err('#N/A');let q=rc(a[1])||err('#VALUE!'),t=1;if(a.length===3)t=W(a[2]);if(q[1]!==q[3]&&q[0]!==q[2])err('#N/A');let k=lk(v,cls(q),t);return k<0?err('#N/A'):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?cls(q):[ev(x)])s+=T(v)}return s},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>T(ev(a[0])).length,
DATE:a=>{let[y,m2,d]=a.map(x=>W(x));if(y<1900||y>9999)err('#NUM!');let o=y*12+m2-1,z=fl(o/12);return dc(z,o-z*12+1,1)+d-1-EP},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function bn(op,a,b){
if(op==='&')return T(a)+T(b);
let k='=|<>|<|>|<=|>='.split('|').indexOf(op);
if(k>=0){let o=ord(X(a),X(b));return[o===0,o!==0,o<0,o>0,o<=0,o>=0][k]}
let x=N(a),y=N(b);
if(op==='/')return y===0?err('#DIV/0!'):x/y;
if(op==='^'){if(x===0&&y===0)err('#NUM!');let p=Math.pow(x,y);return p!==p?err('#NUM!'):p}
return op==='+'?x+y:op==='-'?x-y:x*y}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return val(n[1],n[2]);
case'g':err('#VALUE!');
case'm':err('#NAME?');
case'n':{let x=N(ev(n[2]));return -x||0}
case'p':return N(ev(n[1]))/100;
case'f':{let f=F[n[1]];if(f)return f(n[2]);err('#NAME?')}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
function wb(text){cells={};let order=[];
for(let line of text.split('\n')){if(!line)continue;let[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={ref,c,r};if(s[0]==='='){x.f=1;x.ast=parse(s.slice(1));x.dp=DP;order.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells[r*32+c]=x}
let Fm=Object.values(cells).filter(x=>x.f);
for(let f of Fm){let o=[];for(let n of f.dp){if(n[0]==='r'){let g=cells[n[2]*32+n[1]];if(g?.f)o.push(g)}else for(let g of Fm)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}f.ds=o}
let st=[],n=0;
const visit=v=>{v.ix=n++;v.lo=v.ix;st.push(v);v.on=1;for(let w of v.ds){if(w.ix===undefined){visit(w);v.lo=Math.min(v.lo,w.lo)}else if(w.on)v.lo=Math.min(v.lo,w.ix)}if(v.lo===v.ix){let a=[],w;do a.push(w=st.pop()),w.on=0;while(w!==v);if(a.length>1||v.ds.includes(v))for(let x of a)x.ci=1}};
for(let f of Fm)if(f.ix===undefined)visit(f);
return order.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('')}
for(let id of f.readdirSync(I)){f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
