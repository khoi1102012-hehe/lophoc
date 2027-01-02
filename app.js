{
const $=id=>document.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
let L=LESSONS[0],LESSON=L.steps;
const store={get(){try{return JSON.parse(localStorage[L.key]||'{}')}catch{return{}}},set(o){try{localStorage[L.key]=JSON.stringify({...this.get(),...o})}catch{}}};
let step=0,score={},run=0,playing=false,seg=0,list=[],after=null,voiceOn=true,tts=null,sample=null,started=false,hoi=null,tieng=false,tiengTat=0,lanNoi=0;
const mic={ro:false,mode:null,nghe:null,tat:null};// mode: null, 'cau' (nói một câu), 'ranh' (rảnh tay)

// ---------- giọng đọc ----------
// Giọng chọn được: 4 giọng Claude (c:tên) và các giọng tiếng Việt có trên máy (m:tên).
const NAM=/\bAn\b|nam ?minh|\bmale/i,NU=/ho[aà]i ?my|linh|female|google/i;
let giong='';try{giong=localStorage.giongco||''}catch{}
const mayVi=()=>(window.speechSynthesis?.getVoices()||[]).filter(v=>/^vi/i.test(v.lang)).sort((a,b)=>NU.test(b.name)-NU.test(a.name)||NAM.test(a.name)-NAM.test(b.name));
const viVoice=()=>mayVi().find(v=>'m:'+v.name===giong)||mayVi()[0];
// Bảng cách đọc: nghe thử từng dòng, sửa được, lưu trên máy này.
try{Object.assign(DOC.SUA,JSON.parse(localStorage.cachdoc||'{}'))}catch{}
function veBang(){const luu=()=>{try{localStorage.cachdoc=JSON.stringify(DOC.SUA)}catch{}};
  $('bangdoc').replaceChildren(...Object.entries(DOC.BANG).flatMap(([ten,ds])=>{const h=document.createElement('h3'),g=document.createElement('div');h.textContent=ten;g.className='luoi';
    g.append(...Object.keys(ds).map(k=>{const r=document.createElement('div'),b=document.createElement('b'),i=document.createElement('input'),n=document.createElement('button');
      b.textContent=k;i.value=DOC.d(k);i.setAttribute('aria-label','Cách đọc '+k);i.maxLength=40;n.textContent='Nghe';n.setAttribute('aria-label','Nghe '+k);
      i.onchange=()=>{const v=i.value.trim();if(v&&v!==ds[k])DOC.SUA[k]=v;else{delete DOC.SUA[k];i.value=ds[k]}luu()};
      n.onclick=()=>{hush();speak('Cô đọc là: '+DOC.d(k)+'.')};r.append(b,i,n);return r}));return[h,g]}))}
$('cachdoc').onclick=()=>{if(playing)pause();else hush();if(after)acts([['Học tiếp',playSegs,1]]);veBang();$('hopdoc').showModal()};
// Phóng to: bảng chiếm hết khung. Xin toàn màn hình thật; nơi nào không cho thì vẫn giữ bảng to trong khung.
const phong=b=>{document.body.classList.toggle('to',b);$('to').textContent=b?'Thu nhỏ':'Phóng to';$('to').setAttribute('aria-pressed',b);scrollTo(0,0);dispatchEvent(new Event('resize'))};
$('to').onclick=async()=>{const b=!document.body.classList.contains('to');phong(b);
  try{if(b)await document.documentElement.requestFullscreen();else if(document.fullscreenElement)await document.exitFullscreen()}catch{}};
addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('to'))phong(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement&&!document.querySelector('dialog[open]')&&document.body.classList.contains('to'))phong(false)});
$('xemvb').onclick=()=>{if(playing)pause();if(after&&!hoi)acts([['Học tiếp',playSegs,1]]);$('tenvb').textContent=L.tacgia;$('vb').textContent=L.trich||L.nguon;$('linkvb').hidden=!L.link;if(L.link)$('linkvb').firstChild.href=L.link;$('tukho').textContent=L.chu.map(x=>x.join(': ')).join('\n');$('hopvb').showModal()};
$('vbxong').onclick=()=>$('hopvb').close();
$('docxong').onclick=()=>$('hopdoc').close();$('hopdoc').onclose=hush;
$('doclai').onclick=()=>{for(const k in DOC.SUA)delete DOC.SUA[k];try{delete localStorage.cachdoc}catch{}veBang()};
// Tốc độ nói: [tên, tốc độ giọng, nghỉ giữa hai câu (ms)]
// [tên, tốc độ giọng, nghỉ giữa hai câu, nghỉ giữa hai cụm]. 0.7 là mức thấp nhất giọng Claude cho, muốn chậm nữa thì đọc từng cụm.
const TOC=[['Chậm từng cụm',.7,2200,1000],['Nói rất chậm',.7,1700],['Nói chậm',.82,1100],['Nói vừa',1,500],['Nói nhanh',1.2,250]];
let toc=2;try{const t=localStorage.tocdo??(localStorage.tocco?+localStorage.tocco+1:2);toc=TOC[t]?+t:2}catch{}// tocco: cách lưu cũ, chưa có mức từng cụm
function datToc(i){toc=Math.max(0,Math.min(TOC.length-1,i));$('toc').value=toc;try{localStorage.tocdo=toc}catch{}}
$('toc').replaceChildren(...TOC.map((t,i)=>new Option(t[0],i)));$('toc').value=toc;
$('toc').onchange=e=>{datToc(+e.target.value);if(playing)playSegs()};
const dungMay=()=>giong.startsWith('m:')&&!!viVoice();
function veGiong(){const o=[...(tts?[['airy','Giọng Claude 1'],['glassy','Giọng Claude 2'],['buttery','Giọng Claude 3'],['rounded','Giọng Claude 4']].map(([v,t])=>['c:'+v,t]):[]),...mayVi().map(v=>['m:'+v.name,'Máy: '+v.name.replace(/^Microsoft /,'').replace(/ - .*/,'')+(NAM.test(v.name)?' (nâng tông)':'')])];
  $('giong').hidden=o.length<1;$('giong').replaceChildren(...o.map(([v,t])=>new Option(t,v)));if(o.some(x=>x[0]===giong))$('giong').value=giong}
window.speechSynthesis?.addEventListener?.('voiceschanged',()=>veGiong());
function hush(){try{Promise.resolve(tts?.stop()).catch(()=>{})}catch{}window.speechSynthesis?.cancel();lanNoi++;if(tieng){tieng=false;tiengTat=Date.now()}CO.talk(false)}
// Cắt lời thành cụm ngắn: ở dấu câu, rồi ở từ nối nếu cụm còn dài. Mỗi cụm ít nhất 3 chữ.
const dem=t=>t.trim().split(/\s+/).length;
function cum(text){
  const gop=(a,min)=>a.reduce((r,x)=>{x=x.trim();if(x)r.length&&(dem(x)<min||dem(r.at(-1))<min)&&dem(r.at(-1))+dem(x)<=12?r[r.length-1]+=' '+x:r.push(x);return r},[]);
  return gop(text.split(/(?<=[,.;:!?…])\s+/),3).flatMap(c=>dem(c)<=8?[c]:gop(c.split(/\s+(?=(?:và|thì|nên|nhưng|mà|để|rồi|vì|nếu|bằng|hoặc)\s)/),3))}
async function speak(text){
  text=DOC.doc(text);// bảng viết AB, miệng cô đọc "a bê"
  const quiet=()=>wait(Math.max(2200,text.length*60/TOC[toc][1])),lan=++lanNoi;
  CO.talk(true);
  try{
    if(!voiceOn)await quiet();
    else if(tts&&!dungMay()){tieng=true;try{const nghi=TOC[toc][3],ds=nghi?cum(text.slice(0,1900)):[text.slice(0,1900)];for(let i=0;i<ds.length;i++){if(i)await wait(nghi);if(lan!==lanNoi)break;await tts.speak(ds[i],{voice:giong.startsWith('c:')?giong.slice(2):'airy',rate:TOC[toc][1]})}}catch(e){if(e?.code==='not_granted')tts=null;if(lan===lanNoi){tieng=false;await quiet()}}}
    else if(viVoice()){tieng=true;const nghi=TOC[toc][3],ds=nghi?cum(text):[text];for(let i=0;i<ds.length;i++){if(i)await wait(nghi);if(lan!==lanNoi)break;await new Promise(r=>{const u=new SpeechSynthesisUtterance(ds[i]);u.voice=viVoice();u.lang='vi-VN';u.rate=TOC[toc][1];u.pitch=NAM.test(u.voice.name)?1.55:1.1;u.onend=u.onerror=r;speechSynthesis.speak(u)})}}
    else await quiet();
  }finally{if(lan===lanNoi){CO.talk(false);if(tieng){tieng=false;tiengTat=Date.now()}}}
}
// ---------- bảng và lời cô ----------
let coNoi=[];
function say(t,warn){coNoi=[...coNoi.slice(-2),t];$('txt').textContent=t;$('say').classList.toggle('warn',!!warn)}
function chalk(h){const p=document.createElement('p');p.innerHTML=h;$('lines').append(p);return p}
function acts(a,h=null){hoi=h;$('act').replaceChildren(...a.map(x=>{if(x instanceof Node)return x;const b=document.createElement('button');b.textContent=x[0];b.onclick=x[1];if(x[2])b.className='go';return b}))}
function dots(){$('dots').innerHTML=LESSON.map((s,i)=>`<button class="${i===step?'now':i<step?'done':''}" title="${s.t}" aria-label="Phần ${i+1}: ${s.t}"></button>`).join('');[...$('dots').children].forEach((b,i)=>b.onclick=()=>go(i))}
function head(full){const s=LESSON[step];
  $('board').className=s.fig?'cohinh':'';
  $('board').innerHTML=`<h3>${s.t}</h3><div id="lines"></div>`+(s.fig?`<div id="fig"><div id="pic">${s.fig()}</div>${s.move?'<label>Kéo để M chạy<input type="range" id="mx" min="90" max="190" value="140"></label>':''}</div>`:'');
  if(s.move)$('mx').oninput=e=>{$('pic').innerHTML=s.fig(+e.target.value);CO.show()};
  CO.set([...(s.has||[]),...(full?s.segs.flatMap(x=>x[2]?.d||[]).filter(d=>!/^t[A-Z]|seg|quat/.test(d)):[])])}
function setPlay(p){playing=p;$('play').textContent=p?'Tạm dừng':'Học tiếp';$('play').disabled=!started||(!p&&!after)}

// Chạy lần lượt từng đoạn. Dừng giữa chừng thì học tiếp từ đúng đoạn đó.
async function playSegs(){
  const me=++run;hush();setPlay(true);acts([]);
  while(seg<list.length){
    const [h,s,c]=list[seg];
    const n=$('lines').children.length<=seg+base,p=n?chalk(h):$('lines').children[seg+base];
    say(s);CO.mood('');await Promise.all([speak(s),CO.perform(p,n,c,()=>me===run)]);if(me!==run)return;
    seg++;await wait(TOC[toc][2]);if(me!==run)return;
  }
  const f=after;after=null;setPlay(false);f?.();if(mic.mode==='ranh')nghe('Đang nghe. '+goiY());
}
let base=0;
function play(segs,then){list=segs;seg=0;base=$('lines').children.length;after=then;playSegs()}
function pause(){run++;hush();CO.clear();setPlay(false)}
function go(i){step=i;started=true;store.set({step});dots();head();const s=LESSON[i];tries=0;
  play(s.ask?[...s.segs,s.ask]:s.segs,s.check?check:quiz)}
function next(){step+1<LESSON.length?go(step+1):finish()}

function check(n=0){
  say('Em hiểu phần này chưa?');CO.mood('ask');lastInput=Date.now();
  const s=LESSON[step];
  acts([['Em hiểu rồi',next,1],['Chưa hiểu lắm',()=>{
    if(typeof n!=='number'||n===0){head(true);play(s.again,()=>check(1))}
    else askTeacher('Em vẫn chưa hiểu phần này. Cô giảng lại thật dễ, bằng một ví dụ khác đời thường hơn được không ạ?',()=>check(1))}]],'hieu');
}
// ---------- hỏi bài ----------
const KHEN=['Chính xác! Em làm tốt lắm.','Chuẩn luôn! Cô biết em làm được mà.','Đúng rồi! Nhanh đấy.','Tuyệt vời! Cứ thế nhé.'];
let tries=0;
function quiz(){
  const s=LESSON[step];lastInput=Date.now();hinted=false;CO.mood('ask');
  if(s.mo){const f=document.createElement('form');f.id='mo';
    f.innerHTML='<textarea id="am" rows="3" maxlength="1500" aria-label="Câu trả lời của em" placeholder="Em nói luôn, hoặc gõ vào đây"></textarea><button class="go">Gửi cô chấm</button>';
    const xem=()=>{score[step]??=0;store.set({score});CO.write(chalk(s.sol),()=>true);tell('Cô cho em xem một cách trả lời nhé. '+s.sol);acts([['Tiếp tục',next,1]])};
    f.onsubmit=e=>{e.preventDefault();const v=$('am').value.trim();if(v.length<2){say('Em viết vài chữ cũng được, cô đợi.');return}if(sample)coNghe(v,{go:1});else xem()};
    const g=(t,lam)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=lam;f.append(b)};
    g('Gợi ý',()=>{hinted=true;tell(s.hint)});g('Xem đáp án',xem);acts([f],'mo')}
  else if(s.pick)acts(s.pick.map((p,i)=>[p,()=>mark(i===s.ok,p)]),'chon');
  else{
    const n=s.f||['x','y'],f=document.createElement('form');f.id='xy';f.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:center';
    f.innerHTML=`<label>${n[0]} = <input id="ax" inputmode="text" autocomplete="off"></label><label>${n[1]} = <input id="ay" inputmode="text" autocomplete="off"></label><button class="go">Trả lời</button>`;
    f.onsubmit=e=>{e.preventDefault();const v=['ax','ay'].map(k=>$(k).value.trim().replace(',','.').replace('−','-'));
      if(v.some(x=>x===''||isNaN(x))){say('Em điền số vào cả hai ô nhé.');return}
      mark(v.every((x,i)=>Math.abs(x-s.xy[i])<.0051),`${n[0]} = ${v[0]}, ${n[1]} = ${v[1]}`)};
    acts([f],'so');if(!mic.mode)$('ax').focus({preventScroll:true});
  }
}
function tell(t){say(t);const me=++run;hush();return speak(t).then(()=>{if(me===run){hush();return true}})}
function mark(ok,ans,loi){
  const s=LESSON[step];lastInput=Date.now();CO.mood(ok?'cheer':'ask',ok?2400:1e9);CO.clear();
  if(s.done&&(ok||tries))CO.draw(s.done,()=>true).then(()=>CO.clear());
  if(ok){if(tries<1)score[step]=1;else score[step]??=0;store.set({score});
    const xong=tell(loi||(tries?'Đúng rồi! Sai rồi sửa được là nhớ lâu lắm đấy.':KHEN[Math.random()*KHEN.length|0]));acts([['Tiếp tục',next,1]]);if(loi)tuTiep(xong,next);return}
  tries++;score[step]??=0;store.set({score});
  if(tries===1){tell('Chưa đúng, không sao. '+s.hint);return}
  CO.write(chalk(s.sol),()=>true);tell('Cô giải cho em xem nhé. '+s.sol);
  acts([['Em hiểu rồi, tiếp tục',next,1],['Giải thích chỗ em sai',()=>askTeacher(`Em trả lời "${ans}" nhưng sai. Cô chỉ giúp em sai ở bước nào ạ?`,()=>acts([['Tiếp tục',next,1]]))]]);
}
function finish(){
  run++;const quizzes=LESSON.filter(s=>!s.check).length,n=Object.values(score).reduce((a,b)=>a+b,0);
  CO.mood('cheer',4000);CO.set([]);$('board').className='';$('board').innerHTML=`<h3>Học xong rồi!</h3><div id="lines"><p>Đúng ngay lần đầu: <b>${n}/${quizzes}</b> câu</p>${L.end.map(x=>`<p>${x}</p>`).join('')}</div>`;
  setPlay(false);tell(n>=quizzes-1?'Giỏi lắm! Em nắm chắc bài này rồi.':'Em đã học hết bài. Mai em làm lại các câu còn sai nhé, sẽ nhớ hơn nhiều.');
  acts([['Học lại từ đầu',()=>{score={};store.set({score});go(0)},1],['Cho em thêm bài tập',()=>askTeacher(`Cô cho em 3 bài về ${L.topic}, từ dễ đến vừa, chưa cần đáp án ạ.`)]]);
}
// ---------- cô nghe và tự quyết định (Claude) ----------
// Mic đang mở: cô nói xong, đợi em vài giây, em không nói gì thì làm tiếp.
async function tuTiep(xong,lam,ms=3000){const ok=await xong,me=run;if(!ok||mic.mode!=='ranh')return;
  for(let i=0;i<ms/250;i++){await wait(250);if(me!==run||asking||nudged)return;if(mic.ban)i=0}lam()}
let acHoi=null,dangNoi='',daDung=false;const batDau=Date.now();
async function coNghe(cau,o={}){
  cau=cau.trim();if(!cau)return;
  while(asking&&!acHoi)await wait(150);
  if(acHoi){acHoi.abort();cau=dangNoi+'. '+cau}// em nói thêm khi cô đang nghĩ: gộp lại nghĩ một lượt
  else daDung=!!o.daDung;
  const ac=acHoi=new AbortController();asking=true;dangNoi=cau;lastInput=Date.now();$('send').disabled=true;
  const dang=!started?'dau':playing?'giang':hoi||(after?'cho':'xong'),cauDo=list[seg]?.[1]||'';
  if(playing&&(o.go||HOI.test(cau)||KHO.test(cau))){pause();daDung=true}
  nghe('Cô nghe: "'+cau+'". Cô đang nghĩ…');
  const s=LESSON[step],h=chat.slice(-10);while(h.length&&h[0].role!=='user')h.shift();
  const de=NAO.de({mon:L.mon,nguon:L.nguon,bai:L.name,phan:s,ds:LESSON.map(x=>x.t),buoc:step,dang:dang==='giang'&&daDung?'giang':dang,cau:cauDo,sai:tries,diem:Object.values(score).reduce((a,b)=>a+b,0),phut:Math.round((Date.now()-batDau)/6e4),cam:!!stream,nghe:o.nghe,go:o.go},cau);
  let p=null;const hien=x=>{if(!x.viec||x.viec==='bo_qua'||!x.noi)return;if(!p){if(playing){pause();daDung=true}bubble(cau,1);p=bubble('')}p.textContent=x.noi;$('log').scrollTop=1e6};
  let x;
  try{const r=await sample([...h,{role:'user',content:de}],{cache:false,signal:ac.signal,onText:({text})=>{if(ac===acHoi)hien(NAO.tach(text))}});
    if(ac!==acHoi)return;x=NAO.tach(r.text);if(!x.viec)x.viec='cho';if(x.viec!=='bo_qua'&&!x.noi)x.noi='Ừ, cô nghe đây.';hien(x)}
  catch(e){if(ac!==acHoi)return;
    acHoi=null;asking=false;$('send').disabled=false;nghe(e?.code==='rate_limited'?'Cô đang bận, em đợi một phút rồi nói lại nhé.':'Cô chưa trả lời được. Em nói lại giúp cô nhé.');
    if(daDung&&after)acts([['Học tiếp',playSegs,1]]);return}
  acHoi=null;asking=false;$('send').disabled=false;lastInput=Date.now();
  if(x.viec==='bo_qua'){nghe('Đang nghe. '+goiY());if(daDung&&after&&!playing)playSegs();return}
  chat.push({role:'user',content:cau},{role:'assistant',content:x.noi});nghe('Cô nghe: "'+cau+'"');
  lam(x);
}
function lam({viec,noi}){
  if(playing)pause();
  const s=LESSON[step],cauHoi=['chon','so','mo'].includes(hoi),hocTiep=()=>{if(after&&!playing)playSegs()};
  if(viec==='dung'&&cauHoi)return mark(true,'',noi);
  CO.mood(viec==='sai'||cauHoi?'ask':'');
  if(viec==='sai'&&cauHoi){tries++;score[step]??=0;store.set({score})}
  if(viec==='cham')datToc(toc-1);
  const nutDau=!started&&['chuyen','giang_tiep'].includes(viec)&&$('act').lastChild;
  const xong=tell(noi);if(!started){if(nutDau)xong.then(ok=>ok&&!started&&nutDau.click());return}
  if(viec==='chuyen')return void xong.then(ok=>ok&&next());
  if(viec==='giang_lai')return void xong.then(ok=>{if(!ok)return;if(hoi==='hieu'&&s.again){head(true);play(s.again,()=>check(1))}else go(step)});
  if(viec==='nghi'){lastNudge=Date.now()+6e5;if(after)acts([['Em quay lại rồi',hocTiep,1]]);xong.then(ok=>ok&&nghe('Cô đợi em. Quay lại thì em nói "tiếp tục" nhé.'));return}
  if(after)acts([['Học tiếp',playSegs,1]]);
  if((viec==='giang_tiep'||viec==='cham')&&after)tuTiep(xong,hocTiep,1000);
}
// ---------- nút nhờ cô giải thích ----------
const chat=[];let asking=false;
function bubble(t,me){const p=document.createElement('p');p.textContent=t;if(me)p.className='me';$('log').append(p);$('log').scrollTop=1e6;return p}
async function askTeacher(q,then,hien){
  if(asking)return;
  const resume=playing;if(playing)pause();
  bubble(hien||q,1);
  if(!sample){if(hien){bubble('Cô giảng lại phần này nhé.');go(step);return}bubble('Cô chưa kết nối được để trả lời. Phần Hỏi cô chỉ chạy khi em mở bài này trên claude.ai bằng đúng tài khoản của em.');then?.();return}
  let noi;asking=true;$('send').disabled=true;const p=bubble('Cô đang nghĩ…');
  const s=LESSON[step],strip=h=>h.replace(/<\/span><span>/g,' ; ').replace(/<[^>]+>/g,'');
  chat.push({role:'user',content:q});
  const ctx=`Bạn là cô giáo dạy ${L.mon||'Toán'} lớp 9 ở Việt Nam, xưng "cô", gọi học sinh là "em". Học sinh học yếu, cần lời giải thích thật dễ, từng bước ngắn, ấm áp. Trả lời tối đa 120 chữ, tiếng Việt, chữ thường, không Markdown, không LaTeX. Tự kiểm tra phép tính trước khi trả lời. Với câu em chưa trả lời xong, gợi ý chứ đừng cho ngay đáp án. Nếu hỏi lạc đề, trả lời một câu rồi kéo về bài.\nĐang học phần "${s.t}". Trên bảng: ${[...s.segs,...(s.ask?[s.ask]:[])].map(x=>strip(x[0])).join(' | ')}.`+(resume?`\nCô đang giảng dở câu: "${list[seg]?.[1]||''}". Em vừa nói chen vào, trả lời đúng chỗ đó.`:'');
  const h=chat.slice(-8);while(h[0].role!=='user')h.shift();
  const msgs=h.map((m,i)=>i?m:{role:'user',content:ctx+'\n\nHọc sinh: '+m.content});
  try{
    const r=await sample(msgs,{cache:false,onText:({text})=>{p.textContent=text;$('log').scrollTop=1e6}});
    p.textContent=r.text;chat.push({role:'assistant',content:r.text});
    noi=tell(r.text);
  }catch(e){chat.pop();p.textContent=e?.code==='rate_limited'?'Cô đang bận, em đợi một phút rồi hỏi lại nhé.':'Cô chưa trả lời được. Em thử hỏi lại nhé.'}
  asking=false;$('send').disabled=false;lastInput=Date.now();
  if(then)then();
  else if(resume||(after&&!playing)){acts([['Học tiếp',playSegs,1]]);
    // mic đang mở: trả lời xong, đợi em một chút rồi cô tự giảng tiếp
    if(noi&&mic.mode==='ranh'){const me=run;noi.then(async ok=>{if(!ok)return;nghe('Còn khó thì em nói luôn. Không thì cô giảng tiếp nhé.');
      for(let i=0;i<9;i++){await wait(500);if(me!==run||asking||doiHoi)return;if(mic.ban)i=0}
      if(after&&!playing&&!nudged)playSegs()})}}
}
$('ask').onsubmit=e=>{e.preventDefault();const q=$('q').value.trim();if(!q||asking)return;$('q').value='';sample?coNghe(q,{go:1}):askTeacher(q)};

// ---------- nhắc nhở ----------
let nudged=null,nudges=0,lastNudge=0,lastInput=Date.now(),hinted=false;
const SAY={away:['Em ơi, em đi đâu rồi? Cô đợi em quay lại nhé.','Cô không thấy em. Quay lại học với cô nào.'],
 look:['Em ơi, nhìn lên bảng nào!','Mắt em đang nhìn đi đâu đấy? Quay lại với cô nhé.','Cố thêm chút nữa, sắp xong phần này rồi.'],
 sleep:['Em buồn ngủ à? Ngồi thẳng dậy, hít một hơi sâu nhé.'],
 down:['Em cúi xuống hơi lâu rồi. Chép xong chưa? Nhìn lên bảng nhé.'],
 body:['Em ngồi thẳng lưng lên nào, ngồi lệch lâu sẽ mỏi đấy.'],
 tab:['Em vừa rời trang học. Mình học tiếp từ chỗ cũ nhé?']};
function nudge(k){
  if(nudged||asking||!started||Date.now()-lastNudge<9000)return;
  const was=playing,old=[$('txt').textContent,[...$('act').childNodes],hoi];
  if(was)pause();
  nudges++;lastNudge=Date.now();const a=SAY[k];let t=a[nudges%a.length];
  if(nudges%5===0)t='Em mất tập trung mấy lần rồi. Nghỉ năm phút, uống nước, rồi mình học tiếp nhé.';
  CO.clear();CO.mood('wave');tell(t);$('say').classList.add('warn');
  const back=()=>{if(!nudged)return;nudged=null;CO.mood('');run++;hush();if(was)playSegs();else{say(old[0]);acts(old[1],old[2])}};
  nudged={k,back,at:Date.now(),rest:nudges%5===0};acts([['Em học tiếp đây',back,1]]);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(playing){pause();document.addEventListener('visibilitychange',()=>{lastNudge=0;playing=true;nudge('tab')},{once:true})}}});
setInterval(()=>{if(started&&!playing&&!hinted&&!nudged&&!asking&&!document.hidden&&$('act').childElementCount&&tries===0&&LESSON[step].hint&&Date.now()-lastInput>60000&&!$('q').value){hinted=true;tell('Em đang bí à? Cô gợi ý nhé. '+LESSON[step].hint)}},3000);
for(const x of ['keydown','pointerdown'])addEventListener(x,()=>lastInput=Date.now(),true);

// ---------- camera: mắt, đầu, thân ----------
let stream=null,face=null,pose=null,timer=0,cal=[],baseL=null,bodyBase=null,bodyCal=[],since={},okSince=0,body=null,tick=0;
const focus=(t,c)=>{$('focus').textContent=t;$('focus').className=c||''};
async function buf(u,label){const r=await fetch(u);if(!r.ok)throw Error(u);const rd=r.body.getReader(),c=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);n+=value.length;focus(`${label}: ${(n/1e6).toFixed(1)} MB`)}return new Uint8Array(await new Blob(c).arrayBuffer())}
async function loadAI(){
  if(face)return;
  const at=p=>new URL('vision/'+p,document.baseURI).href;
  const V=await import(at('vision_bundle.js'));
  const wasm=at('vision_wasm_internal.wasm');await buf(wasm,'Đang tải AI nhìn');
  const fs={wasmLoaderPath:at('vision_wasm_internal.js'),wasmBinaryPath:wasm};
  const fb=await buf(at('face.task'),'Đang tải phần nhận mắt'),pb=await buf(at('pose.task'),'Đang tải phần nhận dáng');
  const f=await V.FaceLandmarker.createFromOptions(fs,{baseOptions:{modelAssetBuffer:fb,delegate:'CPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});
  try{pose=await V.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetBuffer:pb,delegate:'CPU'},runningMode:'VIDEO',numPoses:1})}catch(e){console.warn('pose',e)}
  face=f;
}
async function camOn(){
  $('cambtn').disabled=true;
  try{stream=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480,facingMode:'user'}})}
  catch(e){$('cambtn').disabled=false;focus('Chưa dùng được camera');
    $('camtxt').textContent=e?.name==='NotFoundError'?'Máy này không có camera. Cô vẫn nhắc khi em rời trang.':'Camera chưa được phép ở đây. Em mở trang bằng trình duyệt Chrome trên máy tính, rồi bấm Cho phép. Nếu trang tự tải lại thì bấm Bật camera lần nữa.';return false}
  const v=$('vid');v.srcObject=stream;v.hidden=false;await v.play().catch(()=>{});
  try{await loadAI()}catch(e){console.error(e);camOff();focus('Không tải được AI nhìn');$('camtxt').textContent='Không tải được phần theo dõi. Nếu đang mở link công khai trên claude.ai thì em đăng nhập đúng tài khoản của mình. Nếu không thì kiểm tra mạng rồi thử lại.';return false}
  if(!stream)return false;
  $('cambtn').disabled=false;$('cambtn').textContent='Tắt camera';recal();timer=setInterval(look,200);return true;
}
function camOff(){clearInterval(timer);stream?.getTracks().forEach(t=>t.stop());stream=null;$('vid').srcObject=null;$('vid').hidden=true;$('cambtn').disabled=false;$('cambtn').textContent='Bật camera';$('camtxt').textContent='Camera đã tắt.';focus('Chưa theo dõi');$('detail').textContent='Cúi xuống chép bài thì cô không nhắc.';if(nudged&&nudged.k!=='tab')nudged.back()}
function recal(){cal=[];baseL=null;bodyCal=[];bodyBase=null;body=null;since={};okSince=0}
const avg=(a,k)=>a.reduce((s,x)=>s+x[k],0)/a.length;
function read(r){
  if(!r.faceLandmarks?.length)return null;
  const m=r.facialTransformationMatrixes[0].data,d=180/Math.PI,b={};
  for(const c of r.faceBlendshapes[0].categories)b[c.categoryName]=c.score;
  return{yaw:Math.atan2(m[8],m[10])*d,pitch:Math.atan2(-m[9],Math.hypot(m[8],m[10]))*d,
    gx:(b.eyeLookOutLeft+b.eyeLookInRight-b.eyeLookInLeft-b.eyeLookOutRight)/2,
    gy:(b.eyeLookDownLeft+b.eyeLookDownRight-b.eyeLookUpLeft-b.eyeLookUpRight)/2,
    shut:(b.eyeBlinkLeft+b.eyeBlinkRight)/2};
}
function readBody(r){const p=r.landmarks?.[0];if(!p||p[11].visibility<.5||p[12].visibility<.5)return null;
  const a=p[11],b=p[12],w=Math.hypot(a.x-b.x,a.y-b.y)||.01;return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,w,tilt:Math.atan2(a.y-b.y,Math.abs(a.x-b.x))*180/Math.PI}}
function look(){
  const v=$('vid');if(!stream||v.readyState<2||document.hidden)return;
  const now=performance.now(),f=read(face.detectForVideo(v,now));
  if(pose&&tick++%5===0){body=readBody(pose.detectForVideo(v,now));if(body&&!bodyBase){bodyCal.push(body);if(bodyCal.length>=4)bodyBase={x:avg(bodyCal,'x'),y:avg(bodyCal,'y'),w:avg(bodyCal,'w'),tilt:avg(bodyCal,'tilt')}}}
  if(!baseL){if(f&&f.shut<.5)cal.push(f);focus(f?'Em nhìn thẳng vào bảng một chút…':'Em ngồi vào giữa khung hình nhé');
    if(cal.length>=10)baseL={yaw:avg(cal,'yaw'),pitch:avg(cal,'pitch'),gx:avg(cal,'gx'),gy:avg(cal,'gy')};return}
  let k=null,t='Đang tập trung';
  if(!f){k='away';t='Không thấy khuôn mặt'}
  else{
    const yaw=f.yaw-baseL.yaw,pit=f.pitch-baseL.pitch,gx=f.gx-baseL.gx,gy=f.gy-baseL.gy;
    if(Math.abs(yaw)>25){k='look';t='Đầu quay sang bên'}
    else if(pit>16||gy>.5){k='down';t='Đang cúi xuống (chép bài?)'}
    else if(f.shut>.6){k='sleep';t='Mắt đang nhắm'}
    else if(pit<-20||gy<-.45){k='look';t='Đang nhìn lên cao'}
    else if(Math.abs(gx)>.42){k='look';t='Mắt nhìn sang bên'}
    else if(body&&bodyBase&&(Math.abs(body.tilt-bodyBase.tilt)>14||Math.abs(body.x-bodyBase.x)>bodyBase.w*.6||body.y-bodyBase.y>bodyBase.w*.4)){k='body';t='Người ngồi lệch'}
    $('detail').textContent=`Đầu lệch ${Math.round(Math.abs(yaw))}°, ${body?'thấy hai vai':'chưa thấy vai'}`;
  }
  focus(t,!k||k==='down'?'ok':'bad');
  for(const x of Object.keys(since))if(x!==k)delete since[x];
  if(!k){okSince||=now;if(nudged&&nudged.k!=='tab'&&!nudged.rest&&now-okSince>1500&&Date.now()-nudged.at>2500)nudged.back();return}
  okSince=0;since[k]||=now;
  const s=+$('strict').value,lim={away:s,look:s,sleep:Math.max(2.5,s*.7),down:playing?s*5:s*20,body:s*3}[k];
  if(now-since[k]>lim*1000)nudge(k);
}
// ---------- nút ----------
$('cambtn').onclick=()=>stream?camOff():camOn();
$('play').onclick=()=>playing?pause():after&&playSegs();
$('replay').onclick=()=>{nudged=null;go(step)};
$('voice').onclick=()=>{voiceOn=!voiceOn;$('voice').textContent='Giọng đọc: '+(voiceOn?'bật':'tắt');$('voice').setAttribute('aria-pressed',voiceOn);if(playing)playSegs();else hush()};
$('giong').onchange=e=>{giong=e.target.value;try{localStorage.giongco=giong}catch{}
  if(!voiceOn)$('voice').click();if(playing)playSegs();else{hush();speak('Chào em, cô là cô giáo của em đây. Em thích giọng này không?')}};
veGiong();
addEventListener('pagehide',()=>{hush();stream?.getTracks().forEach(t=>t.stop())});

function open(){
  run++;hush();nudged=null;after=null;started=false;tries=0;chat.length=0;
  L=LESSONS.find(x=>'#'+x.id===location.hash)||LESSONS[0];LESSON=L.steps;$('pickl').value=L.id;$('xemvb').hidden=!L.nguon;$('xemvb').textContent=L.nutvb||'Xem cả đoạn';$('tenlop').textContent='Lớp học '+(L.mon||'Toán')+' 9';
  const o=store.get();step=Math.min(o.step|0,LESSON.length-1);score=o.score||{};setPlay(false);
  dots();head(true);LESSON[step].segs.slice(0,2).forEach(s=>chalk(s[0]));
  say(step?'Chào em, mình học tiếp từ phần đang dở nhé.':'Chào em! Cô là cô giáo AI. Bài này khoảng 10 phút, cô sẽ dừng lại hỏi em vài câu. Em lấy giấy nháp nhé.');
  acts([['Học có camera',async()=>{if(stream){tuMic();go(step);return}acts([]);say('Em bấm Cho phép camera, rồi đợi cô tải phần theo dõi một chút.');const ok=await camOn();if(ok){tuMic();go(step)}else{say('Chưa bật được camera. Em xem hướng dẫn ở khung camera, hoặc cứ học không camera trước.');acts([['Thử lại camera',()=>camOn().then(o=>o&&(tuMic(),go(step)))],['Học không camera',()=>{tuMic();go(step)},1]])}},1],['Học không camera',()=>{tuMic();go(step)}]]);
}
$('pickl').innerHTML=LESSONS.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');
$('pickl').onchange=e=>location.hash=e.target.value;
addEventListener('hashchange',open);open();
// ---------- trả lời bằng giọng nói ----------
const nghe=t=>$('nghe').textContent=t,goiY=()=>({hieu:'Em nói: "hiểu rồi" hoặc "chưa hiểu".',chon:'Em nói "đáp án một", "đáp án hai", hoặc nói cách làm của em.',mo:'Em cứ trả lời bằng lời của em, nói hoặc gõ.',so:`Em nói, ví dụ: "${(LESSON[step].f||['x','y']).join(' bằng 5, ')} bằng 7", hoặc kể cách em làm.`})[hoi]||(playing?'Thấy khó chỗ nào, em cứ nói luôn.':'Em nói "tiếp tục", hoặc hỏi cô điều em muốn.');
let doiHoi=false,cham=0;
// Hiểu một câu học sinh vừa nói. Trả về true nếu đã làm gì đó.
const KHO=/khó|(chưa|không|chả|chẳng|hổng) (hiểu|rõ|biết|kịp)|rối quá/;
const HOI=/(^| )(chậm|sao|gì|nào|đâu|hả|mấy|bao nhiêu|giải thích|ví dụ|giúp|nghĩa là|cô ơi|cô cho em|em hỏi|em muốn)( |$)/;
// Mic có thể lọt tiếng cô: phần lớn chữ nghe được nằm trong câu cô vừa nói thì bỏ qua.
function laTiengCo(text){const w=x=>x.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu,' ').split(/\s+/).filter(Boolean),c=new Set(w(coNoi.join(' ')+' '+coNoi.map(DOC.doc).join(' '))),t=w(text);return !t.length||t.filter(x=>c.has(x)).length/t.length>.65}
// Câu lệnh ngắn, rõ ý thì làm ngay cho nhanh. Mọi câu khác để Claude hiểu và quyết định.
function lenhNgan(t,cau){
  if(/^(dạ |vâng |em |cô ơi |thôi )*(tiếp tục|học tiếp|dừng lại|tạm dừng|nghe lại|gợi ý|chậm lại|cô nói chậm (thôi|lại)|không phải|đúng rồi|cô ơi)( ạ| cô| đi)*$/.test(t))return true;
  if(!playing&&/^(dạ |vâng |em )*hiểu rồi( ạ| cô)*$/.test(t)||hoi==='hieu'&&/^(dạ |em )*(chưa|không) hiểu( lắm| ạ| cô)*$/.test(t))return true;
  if(hoi==='chon')return t.split(' ').length<=4&&NGHE.chon(cau,LESSON[step].pick)>=0;
  if(hoi==='so'){const w=t.split(' '),n=w.filter(x=>/^(x|y|bằng|và|phẩy|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười|mươi|trăm|linh|lẻ|mốt|tư|lăm|âm|là|ạ|[\d.,]+)$/.test(x)).length;return n/w.length>=.8&&NGHE.so(cau).length>0}
  return false}
function hieuLoi(cau,mot,hien,chac,them){
  const t=cau.normalize('NFC').toLowerCase().replace(/[.,!?…]/g,' ').replace(/\s+/g,' ').trim(),co=r=>r.test(t),nut=$('act').querySelector('.go');
  if(!t)return false;lastInput=Date.now();nghe('Cô nghe: "'+(hien||cau).trim()+'"');
  const bam=b=>{b.click();return true};
  if(sample&&!chac&&!lenhNgan(t,cau)){const o={nghe:them,daDung:phatLai};phatLai=false;clearTimeout(cham);cham=0;if(nudged){if(t.split(' ').length<3)return bam(nut);nudged.back()}coNghe(hien||cau,o);return true}
  if(nudged)return bam(nut);
  if(cham){clearTimeout(cham);cham=0;if(co(/^(không|sai|nhầm|chưa|khoan)/)&&!NGHE.so(cau).length){say('Ừ, em nói lại nhé.');$('ax').value=$('ay').value='';return true}if(co(/^(đúng|ừ|vâng|dạ|rồi|ok|chấm)/))return bam(nut)}
  if(co(/chậm (thôi|lại|hơn|chút|đi)|nhanh quá|nói chậm|nghe không kịp|không kịp/)){const het=toc===0;datToc(toc-1);nghe(het?'Cô đang nói chậm nhất rồi. Em nói "nghe lại" nếu chưa kịp nhé.':'Cô nói chậm lại nhé. ('+TOC[toc][0]+')');if(playing)playSegs();return true}
  const goi=t.match(/cô ơi(.*)/);
  if(goi||doiHoi){const h=(goi?goi[1]:t).trim();doiHoi=false;
    if(goi&&h.split(' ').length<2){if(playing)pause();tell('Cô nghe đây, em hỏi đi.');if(after)acts([['Học tiếp',playSegs,1]]);doiHoi=true;return true}
    if(!/^(tiếp|dừng|nghe lại|hiểu|chưa hiểu)/.test(h)){askTeacher(h);return true}}
  if(co(/dừng lại|tạm dừng|dừng đã|khoan đã/)){if(playing){pause();say('Cô dừng rồi. Em nói "tiếp tục" khi sẵn sàng nhé.')}return true}
  if(co(/nghe lại|nói lại|nhắc lại|đọc lại/)){nudged=null;go(step);return true}
  if(!sample&&started&&hoi!=='hieu'&&co(KHO)){const d=(playing?list[seg]?.[1]:coNoi.at(-1))||'';
    askTeacher(`${cau.trim()}. Em thấy khó ở đoạn: "${d}". Cô giảng lại chỗ đó dễ hơn giúp em.`,null,(hien||cau).trim());return true}
  if(playing){if(t.split(' ').length>=3&&co(HOI)){askTeacher(cau.trim());return true}return false}
  if(!started){if(co(/không/)||!nut)return bam($('act').lastChild);if(co(/bắt đầu|học|có camera|rồi/))return bam(nut);return false}
  if(hoi==='hieu'){const b=$('act').children;if(co(/(chưa|không|chả|hổng) (hiểu|rõ|biết)|khó|giảng lại|^chưa/))return bam(b[1]);if(co(/hiểu|rồi|tiếp|^(dạ|vâng|có|ok)/))return bam(b[0])}
  else if(hoi&&co(/gợi ý/)){tell(LESSON[step].hint);return true}
  else if(hoi==='chon'){const k=NGHE.chon(cau,LESSON[step].pick);if(k>=0)return bam($('act').children[k])}
  else if(hoi==='so'){const n=LESSON[step].f||['x','y'],v=NGHE.dien(cau,n),o=[$('ax'),$('ay')];
    if(v.some(x=>x!==null)){if(v[1]===null&&o[0].value&&!o[1].value&&!NGHE.tach(cau).includes(NGHE.tach(n[0])[0]))v.reverse();
      v.forEach((x,i)=>{if(x!==null)o[i].value=String(x).replace('.',',')});const thieu=o.findIndex(e=>!e.value);
      if(thieu>=0)say(`Cô ghi rồi. Còn ${n[thieu]} bằng bao nhiêu?`);
      else{say(`Cô nghe là ${n[0]} = ${o[0].value}, ${n[1]} = ${o[1].value}. Cô chấm nhé? Nếu nhầm thì em nói "không phải".`);cham=setTimeout(()=>{cham=0;if(hoi==='so')$('xy').requestSubmit()},3500)}return true}}
  else if(nut&&co(/tiếp|hiểu|rồi|xong|^(dạ|vâng|ok|có)/))return bam(nut);
  if(co(/tiếp tục|học tiếp/)&&after){playSegs();return true}
  if(t.split(' ').length>=3&&(mot||co(/sao|gì|nào|không hiểu|chưa hiểu|giải thích|giúp|làm thế|bao nhiêu/))){askTeacher(cau.trim());return true}
  nghe(`Cô nghe "${(hien||cau).trim()}" mà chưa rõ ý. ${goiY()}`);return false;
}
// Gom các mẩu chữ tới khi em ngừng nói một chút rồi mới hiểu cả câu.
let gom='',hen=0;
function chuMoi(text,xong){
  if(!mic.mode)return;
  if(mic.mode==='ranh'&&(tieng||Date.now()-tiengTat<700)&&(laTiengCo(text)||!(/dừng lại|khoan đã/i.test(text)||KHO.test(text)||HOI.test(text))))return;// tiếng cô lọt vào mic
  if(!xong){if(text.trim()){nghe('Đang nghe: '+(gom+' '+text).trim());clearTimeout(hen);if(gom)hen=setTimeout(hetCau,1600)}return}
  gom=(gom+' '+text).trim();clearTimeout(hen);hen=setTimeout(hetCau,900);
}
function hetCau(){const c=gom;gom='';clearTimeout(hen);if(!c||!mic.mode)return;
  if(mic.mode==='cau'){tatMic(true).then(()=>{mic.mode=null;veMic();const r=hieuLoi(c,true);if(!r&&phatLai){phatLai=false;playSegs()}phatLai=false})}else hieuLoi(c)}
let phatLai=false,hetGio=0;
function veMic(){const r=mic.mode==='ranh';$('ranh').textContent='Mic luôn nghe: '+(r?'bật':'tắt');$('ranh').setAttribute('aria-pressed',r);$('mot').hidden=!mic.ro||r;$('ranh').hidden=!mic.ro;$('mot').textContent=mic.mode==='cau'?'Đang nghe… bấm để dừng':'Nói một câu (phím cách)';$('nghe').classList.toggle('on',!!mic.mode);if(!mic.mode)$('nghe').textContent=''}
async function tatMic(giu){clearTimeout(hetGio);clearTimeout(hen);if(!giu)mic.mode=null;try{await mic.tat()}catch{}if(!giu){gom='';veMic()}}
function batMic(mode){
  mic.mode=mode;gom='';hush();const p=mic.nghe();// phải gọi ngay trong cú bấm
  phatLai=mode==='cau'&&playing;if(phatLai)pause();else if(mode==='ranh'&&playing)playSegs();
  veMic();nghe('Đang mở mic…');
  const demGio=()=>{if(mode==='cau'&&mic.mode==='cau')hetGio=setTimeout(()=>{if(mic.mode==='cau'&&!gom){const l=phatLai;phatLai=false;tatMic().then(()=>{nghe('Cô chưa nghe thấy gì. Em bấm rồi nói lại nhé.');if(l)playSegs()})}},9000)};
  p.then(demGio).catch(e=>{const m=mic.mode;clearTimeout(hetGio);if(e?.code==='dung')return;mic.tat();mic.mode=null;if(['unavailable','not_granted'].includes(e?.code))mic.ro=false;veMic();
    nghe(e?.code==='chuacho'?'Mic chưa được phép. Em chọn Cho phép, trang có thể tự tải lại, rồi bấm lại nút này nhé.':e?.code==='khongmic'?'Máy chưa có mic. Em cắm tai nghe có mic rồi thử lại nhé.':e?.code==='tai'?'Chưa tải được AI nghe tiếng Việt. Em thử lại nhé.':e?.code==='not_granted'?'Mic chưa được phép. Em bật lại trong phần quyền của trang nhé.':e?.code==='unavailable'?'Mic ở đây chưa nghe được tiếng Việt. Em bấm nút như cũ nhé.':'Mic chưa bật được. Em thử lại nhé.');if(m==='cau'&&phatLai){phatLai=false;playSegs()}});
}
$('mot').onclick=()=>mic.mode?tatMic():batMic('cau');
// Vào bài là mic tự mở và nghe suốt, trừ khi em đã tắt. Chỉ khi AI nghe chạy ngay trên máy.
function tuMic(){let tat='';try{tat=localStorage.mictu}catch{}if(mic.may&&!mic.mode&&tat!=='0')batMic('ranh')}
$('ranh').onclick=()=>{try{localStorage.mictu=mic.mode?'0':'1'}catch{}if(mic.mode){const p=playing;tatMic().then(()=>{if(p&&playing)playSegs()})}else batMic('ranh')};
addEventListener('keydown',e=>{if(e.code!=='Space'||e.repeat||!mic.ro||mic.mode==='ranh'||e.target.closest?.('input,select,button,a,textarea'))return;e.preventDefault();$('mot').click()});
setInterval(()=>{if(mic.mode==='ranh'&&!gom&&Date.now()-lastInput>7000)nghe('Đang nghe. '+goiY())},2500);
// Trên claude.ai và trong app: AI nghe tiếng Việt chạy ngay trên máy (thư mục nghe/). Tiếng nói không gửi đi đâu.
const CHUNG=[['cô ơi','cô ơi'],['dừng lại','dừng lại'],['nghe lại','nghe lại'],['cô nói lại đi','nghe lại']];
const CHAM=['cô nói chậm thôi','nói chậm thôi cô','chậm lại','chậm lại cô ơi','cô nói nhanh quá','nhanh quá cô ơi','nhanh quá'].map(x=>[x,'chậm lại']);
const CHEN=['khó quá','khó quá cô ơi','đoạn này khó quá','chỗ này khó quá','em chưa hiểu','em không hiểu','chưa hiểu','không hiểu','em chưa hiểu đoạn này','em chưa hiểu chỗ này','cô ơi em chưa hiểu'].map(x=>[x,x]);
function cauCoThe(){
  if(playing||(tieng&&!hoi))return[...CHUNG,...CHAM,...CHEN];
  const c=[...CHUNG.slice(0,1),...CHUNG.slice(2),...CHAM,...(started&&hoi!=='hieu'?CHEN:[])],them=(y,...x)=>x.forEach(u=>c.push([u,y]));
  if(nudged)them('tiếp tục','dạ','vâng ạ','em học tiếp đây','tiếp tục','rồi ạ');
  else if(cham)them('đúng rồi','đúng','đúng rồi','vâng','chấm đi cô'),them('không phải','không phải','sai rồi','nhầm rồi');
  else if(!started)them('có camera','học có camera','có camera'),them('không camera','học không camera','không camera');
  else if(hoi==='hieu')them('hiểu rồi','hiểu rồi','em hiểu rồi','hiểu rồi ạ','dạ hiểu','rồi ạ','tiếp tục'),them('chưa hiểu','chưa hiểu','em chưa hiểu','em chưa hiểu lắm','không hiểu','giảng lại đi cô',...(sample?[]:['khó quá','khó quá cô ơi','em thấy khó']));
  else if(hoi==='chon'){const so=['một','hai','ba'];(LESSON[step].noi||[]).forEach((n,i)=>them('đáp án '+so[i],'đáp án '+so[i],'câu '+so[i],'số '+so[i],...n,...n.map(x=>'chọn '+x)));them('gợi ý','gợi ý','gợi ý đi cô')}
  else if(hoi==='so'||hoi==='mo')them('gợi ý','gợi ý','gợi ý đi cô','em không biết');
  else them('tiếp tục','tiếp tục','tiếp đi cô','học tiếp','hiểu rồi','em hiểu rồi','rồi ạ');
  return c;
}
function micMay(){
  if(!navigator.mediaDevices?.getUserMedia||!window.AudioContext)return;
  let w=null,san=null,ac=null,luong=null,so=0;const cho=new Map();
  const nap=()=>san??=new Promise((ok,loi)=>{w=new Worker(new URL('nghe/worker.js',document.baseURI),{type:'module'});w.onerror=e=>loi(e);
    w.onmessage=({data:m})=>{if(m.tai)nghe(`Đang tải AI nghe tiếng Việt: ${(m.tai/1e6).toFixed(0)}/34 MB (chỉ lần đầu)`);else if(m.san)ok();else if(m.id)cho.get(m.id)?.(m),cho.delete(m.id);else loi(Error(m.loi))};w.postMessage({nap:1})}).catch(e=>{san=null;w?.terminate();console.error('nghe',e);throw{code:'tai'}});
  async function hieuAm(am){
    const id=++so,luc=tieng,dang=playing,h=hoi;nghe('Cô đang nghe ra…');
    const m=await new Promise(r=>{cho.set(id,r);w.postMessage({id,am,ung:cauCoThe(),so:h==='so'},[am.buffer])});
    mic.ban=false;if(!mic.mode)return;const k=m.khop,tu=(m.text||'').split(' ').length;
    if(luc||tieng||Date.now()-tiengTat<900){if(laTiengCo(m.text||'')||(k&&m.text&&laTiengCo(k.cau)&&k.lech>=1)){nghe('Đang nghe. '+goiY());return}}
    const khop=k&&(k.lech<1||(k.hon>=2.5&&k.lech<=(k.hon>=7?12:8)+1.5*k.cau.split(' ').length));
    if(sample){const x=m.text||'',lenh=khop&&!CHEN.some(c=>c[1]===k.lam),n=k?.cau.split(' ').length;
      if(lenh&&Math.abs(tu-n)<=1&&(k.lech<1||!(dang||luc)||k.lech<=4))return xong(k.lam,k.cau,true);
      if(khop&&!lenh&&k.hon>=2.5&&k.lech<=3)return xong(k.cau,k.cau);
      if(x&&(tu>1||!(dang||luc)||/^(chán|mệt|đau|khó|buồn|cô)$/.test(x))&&x.length>2)return xong(x,x,false,{khop:k&&k.lech<=6+2.5*n?k.cau:'',so:h==='so'?m.so:''})}
    else{
    if(khop)return xong(k.lam,k.cau);
    if(dang||luc){const x=m.text||'';if(tu>=3&&(HOI.test(x)||KHO.test(x)))return xong(x,x);nghe('Đang nghe. '+goiY());return}// tiếng ồn, không phải lời hỏi
    if(h==='so'&&m.so&&!/^(và|phẩy)|(bằng|phẩy|và)$/.test(m.so)&&NGHE.so(m.so).length&&!/sao|gì|không hiểu|cô ơi/.test(m.text))return xong(m.so,m.so);
    const laHoi=/(^| )(vì sao|tại sao|sao|gì|không hiểu|cô ơi|thế nào|là gì|giải thích|giúp|lấy đâu)( |$)/.test(m.text||'');
    if(m.text&&(!h||laHoi)&&(tu>1||mic.mode==='cau'))return xong(m.text,m.text);
    }
    if(dang||luc){nghe('Đang nghe. '+goiY());return}
    nghe('Cô nghe chưa rõ, em nói lại nhé. '+goiY());if(mic.mode==='cau')hetGio=setTimeout(()=>{if(mic.mode==='cau'){const l=phatLai;phatLai=false;tatMic().then(()=>{if(l)playSegs()})}},12000);
    function xong(c,hien,chac,them){
      if(mic.mode==='cau')tatMic(true).then(()=>{mic.mode=null;veMic();const r=hieuLoi(c,true,hien,chac,them);if(!r&&phatLai)playSegs();phatLai=false});else hieuLoi(c,false,hien,chac,them)}
  }
  mic.nghe=async()=>{
    try{luong=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){throw{code:e?.name==='NotFoundError'?'khongmic':'chuacho'}}
    ac=new AudioContext({sampleRate:16000});ac.resume();await nap();if(!mic.mode){mic.tat();throw{code:'dung'}}
    const vao=ac.createMediaStreamSource(luong),p=ac.createScriptProcessor(1024,1,1);let nen=.004,noi=0,im=0,truoc=[],am=null;
    p.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0).slice();let n=0;for(const v of x)n+=v*v;n=Math.sqrt(n/x.length);const to=n>Math.max(.009,nen*3);
      if(!am){if(!to)nen=nen*.95+n*.05;noi=to?noi+1:0;truoc.push(x);if(truoc.length>7)truoc.shift();if(noi>=2){am=truoc;truoc=[];im=0;clearTimeout(hetGio);mic.ban=true;nghe('Đang nghe em nói…')}}
      else{am.push(x);im=to?0:im+1;if(im>=11||am.length>190){const d=new Float32Array(am.length*1024);am.forEach((b,i)=>d.set(b,i*1024));am=null;noi=0;if(im<11)nen=Math.max(nen,n*.5);hieuAm(d)}}};
    const cam=ac.createGain();cam.gain.value=0;vao.connect(p);p.connect(cam);cam.connect(ac.destination);nghe('Đang nghe. '+goiY());
  };
  mic.tat=async()=>{luong?.getTracks().forEach(t=>t.stop());luong=null;const c=ac;ac=null;await c?.close().catch(()=>{})};
  addEventListener('pagehide',()=>mic.tat());mic.ro=mic.may=true;veMic();
}
// Trên trang web thường: dùng bộ nghe có sẵn của trình duyệt.
function micWeb(){
  const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return;let r=null,muon=false;
  mic.nghe=()=>new Promise((ok,loi)=>{muon=true;const chay=()=>{r=new R();r.lang='vi-VN';r.continuous=r.interimResults=true;let chet=false;
    r.onstart=()=>{ok();nghe('Đang nghe. '+goiY())};r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)chuMoi(e.results[i][0].transcript,e.results[i].isFinal)};
    r.onerror=e=>{if(!['no-speech','aborted'].includes(e.error)){chet=true;muon=false;const err={code:/not-allowed|service/.test(e.error)?'not_granted':e.error==='language-not-supported'?'unavailable':'loi'};loi(err);if(mic.mode){mic.mode=null;veMic();nghe(err.code==='not_granted'?'Mic chưa được phép. Em cho phép mic trong trình duyệt nhé.':'Mic bị ngắt. Em bật lại nhé.')}}};
    r.onend=()=>{if(muon&&!chet)setTimeout(()=>muon&&chay(),250)};try{r.start()}catch(e){loi({code:'loi'})}};chay()});
  mic.tat=async()=>{muon=false;try{r?.stop()}catch{}};mic.ro=true;$('ghichu').hidden=false;veMic();
}
if(!window.claude)micWeb();
(async()=>{const c=window.claude;if(!c?.use)return;
  c.use('tts').then(t=>{tts=t;veGiong()}).catch(()=>{});
  c.use('sample').then(s=>sample=s).catch(()=>{});
  micMay();
})();
}
