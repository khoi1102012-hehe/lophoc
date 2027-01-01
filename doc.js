// Cách đọc: chữ trên bảng viết AB, x², 55° nhưng miệng cô đọc "a bê", "ích bình phương", "năm mươi lăm độ".
// Muốn đổi cách đọc thì sửa BANG. Học sinh cũng sửa được trong trang, lưu ở SUA. Không dính giao diện nên thử riêng được.
const DOC=(()=>{
const BANG={
 'Chữ cái':{A:'a',B:'bê',C:'xê',D:'đê',E:'e',F:'ép',G:'giê',H:'hát',I:'i',J:'gi',K:'ca',L:'lờ',M:'mờ',N:'nờ',O:'ô',P:'pê',Q:'quy',R:'rờ',S:'ét',T:'tê',U:'u',V:'vê',W:'vê kép',X:'ích',Y:'i',Z:'dét'},
 'Lượng giác':{sin:'sin',cos:'cô sin',tan:'tang',cot:'cô tang'},
 'Ký hiệu':{'+':'cộng','−':'trừ','− (số âm)':'âm','×':'nhân',':':'chia','/':'phần','=':'bằng','≈':'xấp xỉ','≠':'khác','<':'nhỏ hơn','>':'lớn hơn','≤':'nhỏ hơn hoặc bằng','≥':'lớn hơn hoặc bằng','±':'cộng trừ','²':'bình phương','³':'lập phương','^':'mũ','√':'căn','π':'pi','α':'an pha','β':'bê ta','Δ':'đen ta','°':'độ','%':'phần trăm','⊥':'vuông góc với','∥':'song song với','∽':'đồng dạng với','△':'tam giác','∠':'góc','∈':'thuộc','⇒':'suy ra','⇔':'tương đương',"'":'phẩy'},
 'Đơn vị':{mm:'mi li mét',cm:'xen ti mét',dm:'đề xi mét',m:'mét',km:'ki lô mét',g:'gam',kg:'ki lô gam',l:'lít','cm²':'xen ti mét vuông','m²':'mét vuông','cm³':'xen ti mét khối','m³':'mét khối','km/h':'ki lô mét trên giờ','m/s':'mét trên giây'},
 'Từ tiếng Anh':{AI:'ây ai',ok:'được',camera:'ca mê ra',mic:'mích',video:'vi đê ô',game:'gêm',online:'on lai',app:'áp',Claude:'clốt',Google:'gu gồ',internet:'in tơ nét'}};
const SUA={};const goc=Object.assign({},...Object.values(BANG)),d=k=>SUA[k]||goc[k];
const S=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function duoi100(n){const c=Math.floor(n/10),v=n%10;if(!c)return S[v];return(c===1?'mười':S[c]+' mươi')+(v===0?'':' '+(v===5?'lăm':v===1&&c>1?'mốt':S[v]))}
function nguyen(n){
  if(n<100)return duoi100(n);
  if(n<1000){const r=n%100;return S[Math.floor(n/100)]+' trăm'+(r?r<10?' linh '+S[r]:' '+duoi100(r):'')}
  for(const[m,t]of[[1e9,'tỉ'],[1e6,'triệu'],[1e3,'nghìn']])if(n>=m){const r=n%m;return nguyen(Math.floor(n/m))+' '+t+(r?(r<100&&m===1e3?' không trăm '+(r<10?'linh ':''):' ')+nguyen(r):'')}}
function le(s){return s.length===2&&s[0]!=='0'&&s[1]!=='0'?S[s[0]]+' '+(s[1]==='5'&&s[0]!=='1'?'lăm':S[s[1]]):[...s].map(c=>S[c]).join(' ')}
const so=(a,b)=>(a.length>12||/^0\d/.test(a)?[...a].map(c=>S[c]).join(' '):nguyen(+a))+(b?' phẩy '+le(b):'');
function doc(text){
  let t=String(text).normalize('NFC').replace(/[–—]/g,'−').replace(/[∆]/g,'△').replace(/[~]/g,'∽').replace(/→/g,'⇒').replace(/\/\/(?=\s*[A-Z])/g,'∥').replace(/…/g,'.').replace(/[’′]/g,"'");
  const L='\\p{L}\\p{N}',tu=(k,v)=>{t=t.replace(new RegExp(`(?<![${L}])${k}(?![${L}])`,'giu'),` ${v} `)};
  t=t.replace(/(?<![\p{L}])AI(?![\p{L}])/gu,d('AI')).replace(/(?<![\p{L}])(ok|Ok|okay|oke|okê)(?![\p{L}])/gu,d('ok'));
  for(const k of['camera','mic','video','game','online','app','Claude','Google','internet'])tu(k,d(k));
  // đơn vị: chỉ khi đứng ngay sau số
  t=t.replace(/(\d)\s*(km\/h|m\/s|cm²|cm³|m²|m³|mm|cm|dm|km|kg|m|g|l)(?![\p{L}\p{N}²³'])/gu,(_,n,u)=>n+' '+d(u)+' ');
  t=t.replace(/\(cm\)/g,d('cm')).replace(/\(m\)/g,d('m'));
  t=t.replace(/(?<![\p{L}])(sin|cos|tan|cot)(?![\p{L}])/gu,(_,k)=>' '+d(k)+' ').replace(/(?<![\p{L}])(tg|cotg)(?![\p{L}])/gu,(_,k)=>' '+d(k==='tg'?'tan':'cot')+' ');
  t=t.replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1');
  // dấu trừ: đứng sau một số, chữ hay ngoặc đóng là "trừ", còn lại là "âm"
  t=t.replace(/(^|.)(\s*)[−-](\s*)(?=[\d\p{L}(√])/gsu,(m,a,s1,s2,i)=>{
    const am=m.includes('−');if(!am&&!(s1&&s2)&&!/\d/.test(t[i+m.length]||''))return m;// gạch nối như Py-ta-go
    if(!am&&!s1&&/\p{L}/u.test(a)&&!(/\d/.test(t[i+m.length]||'')&&/(^|[^\p{L}])\p{L}$/u.test(t.slice(0,i+1))))return m;
    return a+(/[\p{L}\p{N})²³°π']/u.test(a)&&!(s1&&!s2&&!/[\d)²³π]/.test(a))?` ${d('−')} `:` ${d('− (số âm)')} `)});
  t=t.replace(/(\d|[A-Za-z]|\))\s*\/\s*(?=[\dA-Za-z(√])/g,(_,a)=>a+` ${/\d/.test(a)?d('/'):'trên'} `);
  t=t.replace(/\s:\s|(?<=\d):(?=\d)/g,` ${d(':')} `).replace(/[·×*÷]/g,c=>` ${d(c==='÷'?':':'×')} `);
  t=t.replace(/\^\s*/g,` ${d('^')} `);
  for(const k of['+','=','≈','≠','<','>','≤','≥','±','²','³','√','π','α','β','Δ','°','%','⊥','∥','∽','△','∠','∈','⇒','⇔'])t=t.split(k).join(` ${d(k)} `);
  // chữ cái đứng riêng hoặc tên điểm viết liền: AB, OK, x, 2y
  t=t.replace(/(?<![\p{L}])((?:[A-Z]'*){1,5})(?![\p{L}])/gu,(_,w)=>' '+[...w].map(d).join(' ')+' ');
  t=t.replace(/(?<![\p{L}])([b-df-hj-np-tv-z])(')?(?![\p{L}])/gu,(_,w,p)=>' '+d(w.toUpperCase())+(p?' '+d("'"):'')+' ');
  t=t.replace(/(\d+)(?:[,.](\d+))?/g,(_,a,b)=>' '+so(a,b)+' ');
  t=t.replace(/;/g,',').replace(/[()[\]{}"“”|_*`]/g,' ').replace(/\s+/g,' ').replace(/ ([,.!?:])/g,'$1').replace(/,+/g,',').trim();
  return t;
}
return{doc,BANG,SUA,d};
})();
if(typeof module!=='undefined')module.exports=DOC;
