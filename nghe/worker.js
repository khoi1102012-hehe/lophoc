// AI nghe tiếng Việt, chạy ngay trên máy (Zipformer-30M của hynt, bản ONNX của dự án sherpa-onnx). Tiếng nói không gửi đi đâu.
import * as ort from './ort.js';
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths={wasm:new URL('ort.wasm',import.meta.url).href};
// ---------- đổi âm thanh thành đặc trưng (log-mel 80, kiểu Kaldi) ----------
const N=512,WIN=400,HOP=160,MEL=80,cua=Float32Array.from({length:WIN},(_,i)=>(.5-.5*Math.cos(2*Math.PI*i/(WIN-1)))**.85);
const mel=f=>1127*Math.log(1+f/700),lo=mel(20),buoc=(mel(7600)-lo)/(MEL+1);
const loc=Array.from({length:MEL},(_,m)=>{const l=lo+m*buoc,c=l+buoc,r=c+buoc,o=[];for(let k=0;k<N/2;k++){const x=mel(k*16000/N);if(x>l&&x<r)o.push([k,x<=c?(x-l)/buoc:(r-x)/buoc])}return o});
const cs=Float64Array.from({length:N/2},(_,i)=>Math.cos(2*Math.PI*i/N)),sn=Float64Array.from({length:N/2},(_,i)=>-Math.sin(2*Math.PI*i/N));
function fft(re,im){for(let i=1,j=0;i<N;i++){let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]]}}
  for(let s=2;s<=N;s<<=1){const h=s>>1,q=N/s;for(let i=0;i<N;i+=s)for(let k=0;k<h;k++){const a=i+k,b=a+h,c=cs[k*q],d=sn[k*q],x=re[b]*c-im[b]*d,y=re[b]*d+im[b]*c;re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y}}}
export function dacTrung(s){
  const T=Math.floor((s.length+HOP/2)/HOP),out=new Float32Array(T*MEL),f=new Float64Array(WIN),n=s.length;
  for(let t=0;t<T;t++){const st=t*HOP+HOP/2-WIN/2;let tb=0;
    for(let i=0;i<WIN;i++){let k=st+i;while(k<0||k>=n)k=k<0?-k-1:2*n-1-k;tb+=f[i]=s[k]}tb/=WIN;for(let i=0;i<WIN;i++)f[i]-=tb;
    for(let i=WIN-1;i>0;i--)f[i]-=.97*f[i-1];f[0]-=.97*f[0];
    const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<WIN;i++)re[i]=f[i]*cua[i];fft(re,im);
    for(let m=0;m<MEL;m++){let e=0;for(const[k,w]of loc[m])e+=w*(re[k]*re[k]+im[k]*im[k]);out[t*MEL+m]=Math.log(Math.max(e,1.1920929e-7))}}
  return[out,T];
}
// ---------- nhận chữ ----------
let E,D,J,chu;
export async function nap(lay){
  const o={executionProviders:['wasm']};chu=new TextDecoder().decode(await lay('tokens.txt')).split('\n').map(l=>l.replace(/\s+\d+\s*$/,''));
  E=await ort.InferenceSession.create(await lay('encoder.onnx'),o);D=await ort.InferenceSession.create(await lay('decoder.onnx'),o);J=await ort.InferenceSession.create(await lay('joiner.onnx'),o);
}
const VO=512,nho=new Map();
// tách câu thành mã: luôn lấy mảnh dài nhất có trong bảng chữ
let ma=null;
function tachMa(c){ma??=new Map(chu.map((x,i)=>[x,i]));const o=[];for(const w of c.normalize('NFC').toUpperCase().split(/\s+/).filter(Boolean)){let r='▁'+w;while(r){let n=r.length;while(n&&!ma.has(r.slice(0,n)))n--;if(!n)return null;o.push(ma.get(r.slice(0,n)));r=r.slice(n)}}return o}
async function decOut(a,b){const k=a+','+b;if(!nho.has(k))nho.set(k,(await D.run({y:new ort.Tensor('int64',BigInt64Array.from([a,b].map(BigInt)),[1,2])})).decoder_out.data.slice());return nho.get(k)}
const lse=(a,b)=>a===-Infinity?b:b===-Infinity?a:Math.max(a,b)+Math.log1p(Math.exp(-Math.abs(a-b)));
// log xác suất của bước trống và của các mã cần xem, cho mọi khung, với cùng một ngữ cảnh
async function hang(h,L,a,b){const d=await decOut(a,b),dd=new Float32Array(L*VO);for(let t=0;t<L;t++)dd.set(d,t*VO);
  const g=(await J.run({encoder_out:new ort.Tensor('float32',h.subarray(0,L*VO),[L,VO]),decoder_out:new ort.Tensor('float32',dd,[L,VO])})).logit.data,V=g.length/L;
  for(let t=0;t<L;t++){let m=-Infinity;for(let i=t*V;i<t*V+V;i++)if(g[i]>m)m=g[i];let z=0;for(let i=t*V;i<t*V+V;i++)z+=Math.exp(g[i]-m);z=m+Math.log(z);for(let i=t*V;i<t*V+V;i++)g[i]-=z}return{g,V}}
async function cham(h,L,y,luu){
  const G=[];for(let u=0;u<=y.length;u++){const a=y[u-2]??0,b=y[u-1]??0,k=a+','+b;if(!luu.has(k))luu.set(k,await hang(h,L,a,b));G.push(luu.get(k))}
  let al=new Float64Array(y.length+1).fill(-Infinity);al[0]=0;
  for(let t=0;t<L;t++){const n=new Float64Array(al.length);for(let u=0;u<al.length;u++){n[u]=al[u]+G[u].g[t*G[u].V];if(u)n[u]=lse(n[u],al[u-1]+G[u-1].g[t*G[u-1].V+y[u-1]])}al=n}
  return al[y.length];
}
const SO='x y bằng và một hai ba bốn năm sáu bảy tám chín mười mươi trăm linh lẻ mốt tư lăm phẩy âm trừ không độ ạ'.split(' ');let maSo=null;
async function giai(h,L,chi){
  const ct=[0,0],ra=[];let d=await decOut(0,0);
  for(let t=0;t<L;t++){const g=(await J.run({encoder_out:new ort.Tensor('float32',h.slice(t*VO,t*VO+VO),[1,VO]),decoder_out:new ort.Tensor('float32',d,[1,VO])})).logit.data;let b=0;
    if(chi){for(const i of chi)if(g[i]>g[b])b=i}else for(let i=3;i<g.length;i++)if(g[i]>g[b])b=i;
    if(b){ct.push(b);ra.push(b);d=await decOut(ct.at(-2),b)}}
  return ra;
}
const thanhChu=r=>r.map(i=>chu[i]).join('').replace(/▁/g,' ').trim().toLowerCase();
// ung = [[câu, ý nghĩa], ...]. Trả về chữ nghe được; khop = câu khớp nhất (lech: kém câu nghe tự do bao nhiêu); so = đọc theo bộ từ số.
export async function nhan(s,ung,can){
  const[x,T]=dacTrung(s);if(T<20)return{text:''};
  const e=await E.run({x:new ort.Tensor('float32',x,[1,T,MEL]),x_lens:new ort.Tensor('int64',BigInt64Array.from([BigInt(T)]),[1])}),h=e.encoder_out.data,L=Number(e.encoder_out_lens.data[0]);
  const r=await giai(h,L),o={text:thanhChu(r)},luu=new Map();
  if(ung?.length){const goc=await cham(h,L,r,luu),k=[];for(const[u,lam]of ung){const y=tachMa(u);if(y)k.push({cau:u,lam,diem:await cham(h,L,y,luu)})}k.sort((a,b)=>b.diem-a.diem);if(k[0]){const a=k[0],b=k.find(z=>z.lam!==a.lam);o.khop={cau:a.cau,lam:a.lam,lech:goc-a.diem,hon:a.diem-(b?.diem??-1e3)}}}
  if(can){maSo??=SO.map(w=>tachMa(w)).filter(y=>y?.length===1).map(y=>y[0]);o.so=thanhChu(await giai(h,L,maSo))}
  return o;
}
if(typeof WorkerGlobalScope!=='undefined')onmessage=async({data:m})=>{
  try{if(m.nap){let n=0;await nap(async f=>{const r=await fetch(new URL(f,import.meta.url));if(!r.ok)throw Error(f+' '+r.status);const d=r.body.getReader(),c=[];for(;;){const{done,value}=await d.read();if(done)break;c.push(value);n+=value.length;postMessage({tai:n})}return new Uint8Array(await new Blob(c).arrayBuffer())});postMessage({san:1})}
    else postMessage({id:m.id,...await nhan(m.am,m.ung,m.so)})}catch(e){postMessage({id:m.id,loi:String(e?.message||e)})}};
