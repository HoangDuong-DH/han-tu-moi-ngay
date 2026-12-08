(() => {
 'use strict';
 window.createHanHsk2=host=>{
  const D=window.HAN_HSK2,K=window.HAN_KNOWLEDGE,E=window.HAN_ENGINE,esc=host.esc;
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],all=D.units.flatMap(u=>u.words),wordsById=new Map(host.words.map(w=>[w.id,w]));
  const names={form:'Tự nhớ mặt chữ',meaning:'Hiểu nghĩa',sound:'Tự gõ pinyin',listening:'Nghe → nhận chữ',grammar:'Ngữ pháp',read:'Đọc đoạn',listen:'Nghe đoạn',mixed:'Ôn tổng hợp',repair:'Ôn chỗ vướng'};
  const reviewId='1-7',reviewHref='#hsk2/'+reviewId,reviewSize=8;
  const reviewUnits=D.units.filter(u=>u.id>=1&&u.id<=7);
  const reviewWords=reviewUnits.flatMap(u=>u.words);
  const reviewByKey=new Map(reviewWords.map(w=>[w.key,w]));
  const vocabModes=['meaning','form','sound','listening'];
  const reviewMix=[['meaning',4],['form',2],['sound',2]];
  let run=null,epoch=0,recorder=null,stream=null,recordURL='',recordTimer=null;
  const state=()=>host.db().knowledge;
  const unit=id=>D.units.find(u=>u.id===Number(id));
  const latest=()=>{const m=new Map();for(const e of state().events)if(e.item.startsWith('hsk2:'))m.set(e.item,e);return m;};
  const target=w=>w.key;
  function exposed(ids){for(const id of ids)state().exposures[id]=Date.now();host.save();}
  function cancel(){run=null;epoch++;clearTimeout(recordTimer);if(recorder&&recorder.state!=='inactive')recorder.stop();stream?.getTracks().forEach(t=>t.stop());recorder=null;stream=null;if(recordURL)URL.revokeObjectURL(recordURL);recordURL='';}
  const head=(title,desc,scoped=false)=>`<header class="h2-head"><p class="eyebrow">HỌC TIẾP SAU HSK 1 · 新HSK教程 2</p><h1>${esc(title)}</h1><p>${esc(desc)}</p></header><nav class="h2-local" aria-label="Bộ HSK 2">${scoped?'<a href="#hsk2">← Lộ trình HSK 2</a><a href="#hsk2/progress">Tiến độ HSK 2</a>':`<a href="#hsk2">${D.units.length} bài học</a><a href="#hsk2/all/mixed">Ôn tổng hợp</a><a href="#hsk2/progress">Tiến độ HSK 2</a><a href="#review">Bộ ôn HSK 1</a>`}</nav>`;
  function mount(html){host.mount(`<div class="h2-shell">${html}</div>`);window.scrollTo(0,0);bindAudio();}
  function bindAudio(){ $$('[data-h2-say]').forEach(b=>b.onclick=()=>{const id=b.dataset.h2Exposure;if(id)exposed([id]);host.speak(b.dataset.h2Say,!!b.dataset.h2Slow);});}
  const audio=(text,id='')=>`<span class="h2-audio"><button class="btn" data-h2-say="${esc(text)}" data-h2-exposure="${esc(id)}">▶ Nghe</button><button class="text-btn" data-h2-say="${esc(text)}" data-h2-exposure="${esc(id)}" data-h2-slow="1">Chậm</button></span>`;
  const source=()=>`<details class="h2-source"><summary>Nguồn & cách ghi nhận tiến độ</summary><p>Từ và điểm ngữ pháp đối chiếu 新HSK教程2, ISBN 9787521368048, trang in 1–${D.units.at(-1).pages.split('–').at(-1)} và bảng từ 141–146. Ví dụ và bài luyện tự biên soạn. ★ là từ sách đánh dấu mở rộng ngoài đại cương cấp này. ${D.wordCount} mục tính theo cách dùng trong từng bài. Tên riêng trong đoạn dùng để luyện đọc.</p><p><a href="${esc(D.book.publisherSource)}" target="_blank" rel="noopener noreferrer">Nhà xuất bản</a> · <a href="${esc(D.book.source)}" target="_blank" rel="noopener noreferrer">Giáo trình đối chiếu</a></p><p>Âm thanh là TTS Quan thoại của thiết bị, không phải bản thu của giáo trình. Nghe mẫu và tự ghi âm chưa chứng minh phát âm đúng. Bài đã xem gợi ý hoặc đáp án gần đây được ghi là có hỗ trợ. Tiến độ lưu chung trong sổ trình duyệt; xuất/nhập ở trang Tiến độ, chưa có đồng bộ tự động.</p></details>`;
  function stats(id){const scope=id?all.filter(w=>w.lesson===Number(id)):all,keys=new Set(scope.map(w=>w.key)),ev=[...latest().values()].filter(e=>keys.has(e.targets?.find(t=>keys.has(t)))||(!id||e.context==='hsk2-unit-'+id)&&e.item.startsWith('hsk2:q:'));
   const covered=new Set(ev.flatMap(e=>e.targets.filter(t=>keys.has(t)))),good=ev.filter(e=>e.ok&&!e.helped),weak=ev.filter(e=>!e.ok||e.helped);return {scope,ev,covered:covered.size,good:good.length,weak:weak.length};}
  const guide=window.createHanHsk2Guide?.({esc,state,words:host.words,save:host.save,stats,source:()=>source(),audio,exposed,oral,mount});
  function recordFor(events,word,mode){
   const event=events.get(word.key+':'+mode);
   return event?.kind==='attempt' ? event : undefined;
  }

  function reviewReading(word){
   if(word.hv)return word.hv;
   const entry=wordsById.get(word.catalogId);
   const readings=entry?.hv?.split(/\s*\/\s*/u)||[];
   if(readings.length===1&&readings[0])return readings[0];
   const sounds=entry?.py?.split(/\s*\/\s*/u)||[];
   const matching=sounds.indexOf(word.pinyin);
   if(matching!==-1&&sounds.length===readings.length)return readings[matching];
   const characters=window.HAN_STUDY_HAN_VIET?.characters(word.han,word.pinyin)||[];
   return characters.length&&characters.every(c=>c.hv&&!c.hv.includes('/'))
    ? characters.map(c=>c.hv).join(' ') : '';
  }

  function reviewReadingLabel(word){
   const reading=reviewReading(word);
   return `<small class="h2-review-reading" data-h2-review-hv="${esc(word.key)}"${reading?'':' hidden'}>${reading?'Hán–Việt · '+esc(reading):''}</small>`;
  }

  function fillReviewReadings(container){
   const index=window.HAN_STUDY_HAN_VIET;
   if(!index)return;
   const labels=container.querySelectorAll('[data-h2-review-hv][hidden]');
   if(!labels.length)return;
   index.load().then(()=>{
    if(!container.isConnected)return;
    for(const label of labels){
     const word=reviewByKey.get(label.dataset.h2ReviewHv);
     const reading=word&&reviewReading(word);
     if(reading){label.textContent='Hán–Việt · '+reading;label.hidden=false;}
    }
   }).catch(()=>{});
  }

  function reviewHome(emptyRepair=false){
   const events=latest();
   const covered=reviewWords.filter(w=>vocabModes.some(mode=>recordFor(events,w,mode))).length;
   const repairCount=reviewWords.filter(w=>vocabModes.some(mode=>recordFor(events,w,mode)?.ok===false)).length;
   const byLesson=reviewUnits.map(u=>`<details class="h2-panel h2-review-lesson" data-h2-review-lesson="${u.id}">
    <summary><b>Bài ${u.id} · ${esc(u.vn)}</b><span>${u.words.length} mục</span></summary>
    <dl class="h2-review-words">${u.words.map(w=>`<div>
     <dt><span lang="zh-CN" data-study-text>${esc(w.han)}</span><span class="py" lang="zh-Latn">${esc(w.pinyin)}</span>${reviewReadingLabel(w)}</dt>
     <dd>${esc(w.meaning)}</dd>
     </div>`).join('')}</dl>
    <a class="text-btn" href="#hsk2/${u.id}/reference">Xem ví dụ và nghe từng từ →</a></details>`).join('');
   mount(head('Ôn từ vựng HSK 2',`Bài 1–7 · ${reviewWords.length} mục từ`,true)+`
    <section class="h2-panel h2-review-start">
     <h2>Ôn trộn mặt chữ, nghĩa và pinyin</h2>
     <p>Đã thử <strong>${covered}/${reviewWords.length}</strong> mục. Từ chưa ôn xuất hiện trước.</p>
     <div class="chip-row"><a class="btn primary" href="${reviewHref}/mixed">Bắt đầu ${reviewSize} câu →</a>
     <a class="btn" href="${reviewHref}/repair">Ôn câu sai${repairCount?' · '+repairCount+' từ':''}</a></div>
     ${emptyRepair?'<p role="status">Chưa có câu sai trong bộ Bài 1–7 cần ôn lại.</p>':''}
    </section><section class="h2-panel"><h2>Ôn riêng từng kỹ năng</h2><div class="h2-mode-grid">
     ${vocabModes.map(mode=>`<a href="${reviewHref}/${mode}">${esc(mode==='listening'?'Nghe và nhận chữ':names[mode])} →</a>`).join('')}
    </div></section><section class="h2-review-list"><h2>Tra từ theo bài</h2>${byLesson}</section>`);
   $$('[data-h2-review-lesson]').forEach(region=>{
    region.ontoggle=()=>{
     if(!region.open)return;
     exposed(unit(region.dataset.h2ReviewLesson).words.map(w=>w.key));
     fillReviewReadings(region);
    };
   });
  }

  function hub(){const s=stats();mount(head('HSK 2, từng bước dùng được.','Từ đón bạn và đi lại đến nói về thể thao, chọn quà và so sánh.')+`
   <section class="h2-start"><div><span class="h2-kicker">${D.wordCount} MỤC TỪ · ${D.grammarCount} ĐIỂM NGỮ PHÁP</span><h2>Từ quen mở sang cách dùng mới.</h2><p>Gọi lại chữ, âm và nghĩa trước; đưa chúng vào câu rồi đọc/nghe một tình huống. Mỗi lượt 8–12 mục, ưu tiên phần còn vướng.</p><a class="btn primary" href="#hsk2/1">Bắt đầu bài 1 →</a> <a class="text-btn" href="#hsk2/all/repair">Ôn phần còn vướng</a></div><div class="h2-mini"><b>${s.covered}<small>/${D.wordCount} mục đã thử</small></b><span>${s.good} kết quả gần nhất đúng chưa hỗ trợ</span><span>${s.weak} mục/kỹ năng còn cần ôn</span></div></section>
   <div class="h2-units">${D.units.map(u=>{const t=stats(u.id);return `<a class="h2-unit-card" href="#hsk2/${u.id}"><span class="h2-number">${String(u.id).padStart(2,'0')}</span><div><h2 lang="zh-CN">${esc(u.title)}</h2><p>${esc(u.vn)}</p><small>${u.words.length} mục từ · 3 điểm ngữ pháp · ${t.covered} mục đã thử</small></div><span>↗</span></a>`;}).join('')}</div>
   <section class="h2-panel"><h2>Chọn đúng phần muốn luyện</h2><div class="h2-mode-grid">${['form','meaning','sound','listening','grammar','read'].map(m=>`<a href="#hsk2/all/${m}">${names[m]} →</a>`).join('')}</div><p class="tiny muted">Tự gõ pinyin kiểm tra việc nhớ âm; phần nghe mẫu và ghi âm nằm trong mỗi bài. App không tự chấm giọng nói.</p></section>${source()}`);}
  function unitPage(id){const u=unit(id);if(!u)return hub();mount(head('Bài '+u.id+' · '+u.vn,u.practice)+`
   <section class="h2-panel"><h2 class="h2-chinese-title" lang="zh-CN">${esc(u.title)}</h2><p>${u.words.length} mục từ · 3 điểm ngữ pháp · ${u.exercises.length} bài luyện cấu trúc · 3 câu đọc/nghe đoạn</p><div class="h2-mode-grid">${['form','meaning','sound','listening','grammar','read','listen','mixed'].map(m=>`<a href="#hsk2/${u.id}/${m}">${names[m]} →</a>`).join('')}</div></section>
   <details class="h2-panel" id="h2-word-list"><summary><b>Học từ · chữ, pinyin & nghĩa</b><span>${u.words.length} mục</span></summary><p>Đọc rồi đóng lại để tự nhớ. Mục đã có trong kho giữ nguyên ID và lịch sử cũ.</p><div class="h2-word-list">${u.words.map(w=>`<article><div><strong lang="zh-CN">${esc(w.han)}${w.beyondLevelSyllabus?' ★':''}</strong><span class="py">${esc(w.pinyin)}</span><p>${esc(w.meaning)}</p>${w.context?`<p class="inline-han" lang="zh-CN">${esc(w.context)}</p>`:''}<small>${w.previouslyInCatalogue?'Đã có trong kho từ · học thêm cách dùng':'Mục mới của HSK 2'}</small></div><div>${audio(w.context||w.han,w.key)}<a class="text-btn" href="#wordlab/write/${esc(w.catalogId)}">Viết tay</a><button class="text-btn" data-h2-record-word="${esc(w.key)}">Đọc theo & ghi âm</button></div></article>`).join('')}</div></details>
   <div id="h2-oral-slot"></div>
   <section class="h2-panel"><h2>Nối từ bạn đã học</h2><p>${esc(u.bridge)}</p><div class="chip-row">${u.oldWords.filter(h=>host.words.some(w=>w.han===h)).map(h=>`<button class="chip inline-han" data-detail="${esc(h)}">${esc(h)}</button>`).join('')}</div><p class="tiny muted">Các mục này được dùng lại trong câu và tình huống. Tên Hán Việt là điểm tựa; không thay thế nghĩa hiện đại.</p></section>
   <section class="h2-grammar"><h2>Ba cấu trúc để dùng ngay</h2>${u.grammar.map((g,j)=>`<details class="h2-panel" data-h2-grammar="${g.id}"><summary><b>${j+1}. ${esc(g.title)}</b></summary><p>${esc(g.rule)}</p><p class="inline-han" lang="zh-CN">${esc(g.han)}</p><p class="py">${esc(g.py)}</p><p>${esc(g.vn)}</p>${audio(g.han,g.id)}<p class="h2-contrast">${esc(g.contrast)}</p><a href="#syntax/${encodeURIComponent(g.id)}/hsk-${u.id}">Phân vai, phạm vi & cách đổi câu →</a></details>`).join('')}<a class="btn primary" href="#hsk2/${u.id}/grammar">Luyện ba cấu trúc →</a></section>
   <section class="h2-panel"><h2>Tự nói / viết trong tình huống</h2><p>${esc(u.practice)}</p><a class="btn" href="#hsk2/${u.id}/write">Viết câu của bạn →</a></section><div class="chip-row">${u.id<D.units.length?`<a class="btn" href="#hsk2/${u.id+1}">Sang bài ${u.id+1} →</a>`:''}<a class="text-btn" href="#hsk2/progress">Xem tiến độ</a></div>${source()}`);
   $('#h2-word-list').ontoggle=e=>{if(e.target.open)exposed(u.words.map(w=>w.key));};
   $$('[data-h2-grammar]').forEach(el=>el.ontoggle=()=>{if(el.open)exposed([el.dataset.h2Grammar]);});
   $$('[data-h2-record-word]').forEach(b=>b.onclick=()=>oral(all.find(w=>w.key===b.dataset.h2RecordWord)));
  }
  async function oral(w){const slot=$('#h2-oral-slot');if(!w||!slot)return;const token=++epoch;clearTimeout(recordTimer);if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(t=>t.stop());recorder=null;stream=null;if(recordURL)URL.revokeObjectURL(recordURL);recordURL='';exposed([w.key]);slot.innerHTML=`<section class="h2-panel h2-oral"><h2>Nghe, đọc theo, tự đối chiếu</h2><p class="h2-oral-han" lang="zh-CN">${esc(w.han)}</p><p class="py">${esc(w.pinyin)}</p><p>${esc(w.meaning)}</p>${audio(w.context||w.han,w.key)}<p>Nghe một lần, đọc thành tiếng rồi ghi âm. Tự so âm đầu, vần và thanh. Bản ghi chỉ nằm trong trang này; không tải lên máy chủ và không được app tự chấm.</p><div class="chip-row"><button class="btn primary" id="h2-rec-start">● Ghi âm tối đa 30 giây</button><button class="btn" id="h2-rec-stop" disabled>Dừng</button></div><p id="h2-rec-status" role="status">${esc(host.voiceStatus())}</p><audio id="h2-rec-audio" controls hidden></audio><p><a id="h2-rec-download" hidden>Tải bản ghi của tôi</a></p><label><input type="checkbox" id="h2-self-check"> Tôi đã nghe lại và tự đối chiếu, chưa được chấm phát âm.</label><button class="btn" id="h2-self-save">Ghi nhận tự luyện</button></section>`;bindAudio();slot.scrollIntoView?.({behavior:'smooth',block:'start'});
   $('#h2-rec-start').onclick=async()=>{
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){$('#h2-rec-status').textContent='Trình duyệt chưa hỗ trợ ghi âm. Bạn vẫn có thể đọc theo và dùng ứng dụng ghi âm của điện thoại.';return;}
    try{if(recordURL)URL.revokeObjectURL(recordURL);recordURL='';$('#h2-rec-audio').hidden=true;$('#h2-rec-download').hidden=true;$('#h2-rec-start').disabled=true;const s=await navigator.mediaDevices.getUserMedia({audio:true});if(token!==epoch||!$('#h2-rec-status')){s.getTracks().forEach(t=>t.stop());return;}stream=s;const mime=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(m=>MediaRecorder.isTypeSupported(m));recorder=new MediaRecorder(s,mime?{mimeType:mime}:undefined);const chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};recorder.onstop=()=>{s.getTracks().forEach(t=>t.stop());if(token!==epoch||!$('#h2-rec-audio'))return;const blob=new Blob(chunks,{type:recorder?.mimeType||mime||'audio/webm'});recordURL=URL.createObjectURL(blob);const a=$('#h2-rec-audio');a.src=recordURL;a.hidden=false;const dl=$('#h2-rec-download');dl.href=recordURL;dl.download='tu-doc-'+w.han+(blob.type.includes('mp4')?'.m4a':'.webm');dl.hidden=false;$('#h2-rec-start').disabled=false;$('#h2-rec-stop').disabled=true;$('#h2-rec-status').textContent='Đã ghi xong. Nghe lại để tự so với mẫu; app chưa chấm giọng của bạn.';};recorder.start();$('#h2-rec-stop').disabled=false;$('#h2-rec-status').textContent='Đang ghi âm… tối đa 30 giây.';recordTimer=setTimeout(()=>$('#h2-rec-stop')?.onclick(),30000);}catch(e){if(token===epoch&&$('#h2-rec-status')){$('#h2-rec-start').disabled=false;$('#h2-rec-status').textContent='Chưa được phép dùng micro. Bạn có thể cho phép micro trong trình duyệt hoặc tự ghi âm bằng điện thoại.';}}
   };
   $('#h2-rec-stop').onclick=()=>{clearTimeout(recordTimer);if(recorder?.state==='recording')recorder.stop();};
   $('#h2-self-save').onclick=()=>{if(!$('#h2-self-check').checked){$('#h2-rec-status').textContent='Đánh dấu sau khi tự nghe lại, hoặc tiếp tục luyện.';return;}K.record(state(),{kind:'self',item:w.key+':oral',facet:'sound',mode:'word',targets:[w.key,'w:'+w.catalogId],context:'hsk2-unit-'+w.lesson,helped:true,reason:'Tự luyện đọc, chưa chấm phát âm'});host.save();$('#h2-self-save').disabled=true;$('#h2-rec-status').textContent='Đã ghi nhận tự luyện; không cộng thành kết quả phát âm được chấm.';};
  }
  const catWord=w=>({key:'hsk2:old:'+w.id,han:w.han,pinyin:w.py,meaning:w.gloss||w.meaning,catalogId:w.id,lesson:0,context:'',old:true});
  function wordQuestion(w,mode,wordPool=all){const base={id:w.key+':'+mode,lesson:w.lesson,type:['form','sound'].includes(mode)?'typed':'choice',word:w,facet:{form:'form',sound:'sound',meaning:'meaning',listening:'listening'}[mode],mode,targets:[w.key,...(w.han==='过'?[]:['w:'+w.catalogId])],why:w.meaning+(w.context?' · Ngữ cảnh: '+w.context:'')};
   if(mode==='form')return {...base,prompt:'Tự viết chữ Hán cho âm và nghĩa này.',cue:w.pinyin+' · '+w.meaning,answer:w.han,han:''};
   if(mode==='sound')return {...base,prompt:'Tự gõ pinyin có dấu hoặc số thanh (ví dụ: lv3you2).',han:w.han,cue:w.context?'Ngữ cảnh để chọn cách đọc: '+w.context:'',answer:w.pinyin};
   const say=w.context||w.han;
   const pool=host.shuffle(wordPool.filter(x=>x.han!==w.han&&x.meaning!==w.meaning&&
    (wordPool===all||mode!=='listening'||!say.includes(x.han)&&x.pinyin!==w.pinyin)));
   const answer=mode==='meaning'?w.meaning:w.han,values=[answer];for(const x of pool){const v=mode==='meaning'?x.meaning:x.han;if(!values.includes(v))values.push(v);if(values.length===4)break;}
   return {...base,prompt:mode==='meaning'?'Chữ này có nghĩa nào trong bài?':'Nghe từ/cụm rồi chọn chữ Hán tương ứng.',han:mode==='listening'?'':w.han,cue:mode==='meaning'&&w.context?'Trong câu '+w.context:'',say,answer,options:values};
  }
  function reviewQuestions(mode){
   const modes=mode==='mixed'?reviewMix.map(([name])=>name):mode==='repair'?vocabModes:
    vocabModes.includes(mode)?[mode]:[];
   const events=latest();
   const seen=new Map(reviewWords.map(w=>[w.key,Math.max(0,...vocabModes.map(m=>recordFor(events,w,m)?.at||0))]));
   const queue=modes.flatMap(m=>reviewWords
    .filter(w=>mode!=='repair'||recordFor(events,w,m)?.ok===false)
    .map(w=>wordQuestion(w,m,reviewWords)));
   const time=q=>mode==='mixed'?seen.get(q.word.key):recordFor(events,q.word,q.mode)?.at||0;
   return host.shuffle(queue).sort((a,b)=>time(a)-time(b));
  }

  function reviewRound(mode){
   const remaining=new Map(reviewMix);
   const included=new Set();
   const queue=[];
   for(const q of reviewQuestions(mode)){
    if(included.has(q.word.han))continue;
    if(mode==='mixed'){
     const slots=remaining.get(q.mode);
     if(!slots)continue;
     remaining.set(q.mode,slots-1);
    }
    included.add(q.word.han);
    queue.push(q);
    if(queue.length===reviewSize)break;
   }
   return host.shuffle(queue);
  }

  function questions(id,mode){if(id===reviewId)return reviewQuestions(mode);const u=unit(id),us=u?[u]:D.units;let qs=[];
   if(['form','meaning','sound','listening'].includes(mode))qs=us.flatMap(x=>x.words).map(w=>wordQuestion(w,mode));
   else if(mode==='grammar')qs=us.flatMap(x=>x.exercises);
   else if(mode==='read'||mode==='listen')qs=us.flatMap(x=>x.passage.questions.map(q=>({...q,targets:['hsk2:passage:'+x.id],passage:x.passage,mode,facet:mode==='listen'?'listening':q.facet,id:q.id+':'+mode})));
   else {qs=us.flatMap(x=>[...x.words.map((w,i)=>wordQuestion(w,['form','meaning','sound','listening'][i%4])),...x.exercises,...x.passage.questions.map(q=>({...q,targets:['hsk2:passage:'+x.id],passage:x.passage,mode:'read',id:q.id+':read'}))]);
    const oldHans=new Set(us.flatMap(x=>x.oldWords));
    const currentHans=new Set(us.flatMap(x=>x.words.map(w=>w.han)));
    qs.push(...host.words.filter(w=>oldHans.has(w.han)&&!currentHans.has(w.han)).map((w,i)=>wordQuestion(catWord(w),['form','meaning','sound'][i%3])));
   }
   const ev=latest();if(mode==='repair')qs=qs.filter(q=>{const e=ev.get(q.id);return e&&(!e.ok||e.helped);});
   const rank=q=>{const e=ev.get(q.id);return !e?1:!e.ok||e.helped?0:state().nodes[q.word?.key||q.concept||q.id]?.facets[q.facet]?.due<=Date.now()?2:3;};
   return host.shuffle(qs).sort((a,b)=>rank(a)-rank(b)||(ev.get(a.id)?.at||0)-(ev.get(b.id)?.at||0));
  }
  function begin(id,mode,guided=false){
   if(id===reviewId){
    const queue=reviewRound(mode);
    if(!queue.length)return reviewHome(mode==='repair');
    run={id,mode,queue,index:0,rows:[],guided:false};
    step();
    return;
   }
   const bank=questions(id,mode);let queue=bank.slice(0,['mixed','repair','grammar'].includes(mode)?12:8);if(mode==='mixed'){queue=[];const seen=new Set(),take=(predicate,count)=>{if(count<=0)return;for(const q of bank.filter(predicate)){if(seen.has(q.id))continue;queue.push(q);seen.add(q.id);if(--count===0)break;}};for(const m of ['form','meaning','sound','listening'])take(q=>q.word&&!q.word.old&&q.mode===m,1);take(q=>q.type==='choice'&&q.facet==='syntax',2);take(q=>q.type==='order',2);take(q=>!!q.passage,2);take(q=>q.word?.old,2);take(()=>true,12-queue.length);queue=host.shuffle(queue.slice(0,12));}if(!queue.length){mount(head('Chưa có mục cần sửa.','Làm một lượt tổng hợp để biết phần nào đang vướng.')+'<a class="btn primary" href="#hsk2/all/mixed">Bắt đầu lượt tổng hợp →</a>');return;}run={id,mode,queue,index:0,rows:[],guided};step();
  }
  function step(){const r=run;if(!r)return;if(r.index>=r.queue.length)return finish();const q=r.queue[r.index];r.answered=false;r.heard=false;r.fallback=false;r.replays=0;r.assembled=[];r.tiles=q.tokens?host.shuffle(q.tokens.map((text,i)=>({text,id:i}))):[];r.options=q.options?host.shuffle(q.options):[];
   const ids=q.targets||[q.concept||q.id],now=Date.now();r.helped=ids.some(id=>(state().exposures[id]||0)>now-E.RETRY)||(state().exposures[q.id]||0)>now-E.RETRY;
   const listening=q.mode==='listening'||q.mode==='listen',text=q.passage?.han||q.say||q.han||'';
   const back=r.id===reviewId?reviewHref:unit(r.id)?'#hsk2/'+r.id:'#hsk2';
   const sessionLabel=r.id===reviewId?'Bài 1–7':names[r.mode];
   mount(`${r.guided&&guide?guide.trail(r.id,2):''}<section class="h2-session"><div class="session-top"><a href="${back}">← Dừng, giữ kết quả</a><span>${r.index+1}/${r.queue.length} · ${esc(sessionLabel)}</span></div><progress max="${r.queue.length}" value="${r.index}"></progress><p class="eyebrow">${q.lesson?'BÀI '+q.lesson:'TỪ ĐÃ HỌC'} · ${esc(q.type==='order'?'XẾP KHỐI THÀNH CÂU':q.facet==='inference'?'ĐỌC CĂN CỨ':names[q.mode]||'DÙNG CÂU')}</p><h1>${esc(q.prompt)}</h1>
    ${listening?`<div class="h2-listen"><button class="btn primary" id="h2-play">▶ Nghe${q.passage?' đoạn':' từ/cụm'}</button> <button class="btn" id="h2-slow">Nghe chậm · hỗ trợ</button><p id="h2-audio-status" role="status">${esc(host.voiceStatus())}</p><button class="text-btn" id="h2-fallback">Chuyển sang đọc · không tính nghe</button></div>`:`${q.passage?`<p class="h2-passage" lang="zh-CN">${esc(q.passage.han)}</p>`:q.han?`<p class="h2-question-han" lang="zh-CN">${esc(q.han)}</p>`:''}${q.cue?`<p class="h2-cue">${esc(q.cue)}</p>`:''}`}
    <button class="text-btn" id="h2-help">Mở gợi ý / pinyin · ghi nhận hỗ trợ</button><div id="h2-hint" hidden></div>
    ${q.type==='typed'?`<label for="h2-input">${q.mode==='sound'?'Pinyin của bạn':'Chữ Hán của bạn'}</label><input id="h2-input" class="search-input" autocomplete="off" spellcheck="false" maxlength="150" lang="${q.mode==='sound'?'en':'zh-CN'}"><button class="btn primary" id="h2-submit">Kiểm tra →</button>`:q.type==='order'?`<p class="tiny muted">Chạm các khối theo thứ tự. Bài này đối chiếu đúng mẫu đã cho; không chấm mọi câu diễn đạt tương đương.</p><div id="h2-assembled" class="h2-assembled" aria-live="polite">…</div><div class="h2-tiles">${r.tiles.map(t=>`<button data-h2-tile="${t.id}" lang="zh-CN">${esc(t.text)}</button>`).join('')}</div><div class="chip-row"><button class="btn" id="h2-undo">Bỏ khối cuối</button><button class="btn primary" id="h2-submit">Kiểm tra câu →</button></div>`:`<div class="h2-choices">${r.options.map((o,i)=>`<button data-h2-choice="${i}">${esc(o)}</button>`).join('')}</div>`}
    <p id="h2-error" role="status"></p><div id="h2-feedback" aria-live="polite"></div></section>`);
   $('#h2-help').onclick=()=>{r.helped=true;exposed([...ids,q.id]);$('#h2-hint').hidden=false;$('#h2-hint').innerHTML=q.word?`<p class="inline-han">${esc(q.word.han)}</p><p class="py">${esc(q.word.pinyin)}</p><p>${esc(q.word.meaning)}</p>`:q.passage?`<p class="h2-passage">${esc(q.passage.han)}</p><p>${esc(q.passage.py)}</p><p>${esc(q.passage.vn)}</p>`:`<p>${esc(unit(q.lesson)?.grammar.find(g=>g.id===q.concept)?.rule||q.why)}</p>`;};
   if(listening){const play=slow=>{if(run!==r||r.answered)return;r.heard=false;r.replays++;if(slow||r.replays>2)r.helped=true;$('#h2-audio-status').textContent='Đang phát…';host.speak(text,slow,ok=>{if(run!==r||r.queue[r.index]!==q)return;r.heard=ok;if($('#h2-audio-status'))$('#h2-audio-status').textContent=ok?'Đã phát hết. Chọn câu trả lời.':'Chưa phát được. Thử lại hoặc chuyển sang đọc.';});};$('#h2-play').onclick=()=>play(false);$('#h2-slow').onclick=()=>play(true);$('#h2-fallback').onclick=()=>{r.fallback=true;r.helped=true;$('#h2-hint').hidden=false;$('#h2-hint').innerHTML=`<p class="h2-passage">${esc(text)}</p>`;$('#h2-audio-status').textContent='Đang làm bản đọc có hỗ trợ; không ghi kết quả nghe.';};}
   if(q.type==='typed'){
    const input=$('#h2-input');
    $('#h2-submit').onclick=()=>answer(input.value);
    input.onkeydown=event=>{if(event.key==='Enter'&&!event.isComposing&&event.keyCode!==229)answer(input.value);};
   }
   else if(q.type==='order'){const update=()=>{$('#h2-assembled').textContent=r.assembled.map(t=>t.text).join(' ')||'…';$$('[data-h2-tile]').forEach(b=>{b.disabled=r.assembled.some(t=>t.id===Number(b.dataset.h2Tile));});};$$('[data-h2-tile]').forEach(b=>b.onclick=()=>{if(r.answered)return;r.assembled.push(r.tiles.find(t=>t.id===Number(b.dataset.h2Tile)));update();});$('#h2-undo').onclick=()=>{if(!r.answered){r.assembled.pop();update();}};$('#h2-submit').onclick=()=>{if(r.assembled.length!==q.tokens.length){$('#h2-error').textContent='Dùng đủ các khối, mỗi khối một lần.';return;}answer(r.assembled.map(t=>t.text).join(''));};}
   else $$('[data-h2-choice]').forEach(b=>b.onclick=()=>answer(r.options[Number(b.dataset.h2Choice)]));
  }
  function reviewExplanation(word,ok){
   return reviewReadingLabel(word)+
    (word.context?`<p class="h2-review-example"><span lang="zh-CN" data-study-text>${esc(word.context)}</span>
     ${word.contextPy?`<small lang="zh-Latn">${esc(word.contextPy)}</small>`:''}
     ${word.contextVn?`<small>${esc(word.contextVn)}</small>`:''}</p>`:'')+
    (!ok&&word.study?.contrast?`<details><summary>Chỗ dễ nhầm</summary><p>${esc(word.study.contrast)}</p></details>`:'');
  }

  function answer(input){const r=run;if(!r||r.answered)return;const q=r.queue[r.index];if((q.mode==='listening'||q.mode==='listen')&&!r.heard&&!r.fallback){$('#h2-error').textContent='Nghe hết trước khi trả lời, hoặc chọn chuyển sang đọc.';return;}if(!String(input).trim()){$('#h2-error').textContent='Thử trả lời trước khi đối chiếu nhé.';return;}
   const result=q.mode==='sound'?E.readingAnswer(input,q.answer):null,ok=result?result.ok:q.type==='choice'?input===q.answer:E.hanKey(input)===E.hanKey(q.answer);r.answered=true;const targets=q.targets||[q.concept||q.id],facet=r.fallback?(q.word?'form':'meaning'):q.facet;
   const e=K.record(state(),{kind:'attempt',item:q.id,facet,mode:r.fallback?'read':q.mode==='listening'||q.mode==='listen'?'listen':'read',targets,ok,helped:r.helped,input,context:'hsk2-unit-'+q.lesson,reason:q.word?.old?'Dùng lại từ đã học trong bộ HSK 2':'Bộ HSK 2 · '+(q.word?'chữ/âm/nghĩa':'câu và tình huống')});exposed([...targets,q.id]);r.rows.push(e);$$('[data-h2-choice], [data-h2-tile]').forEach(b=>b.disabled=true);if($('#h2-submit'))$('#h2-submit').disabled=true;
   const full=q.word?`${q.word.han} · ${q.word.pinyin} · ${q.word.meaning}`:q.answer;
   const feedback=$('#h2-feedback');
   const scoped=r.id===reviewId&&q.word;
   const heading=scoped?`<p class="h2-answer"><strong lang="zh-CN" data-study-text>${esc(q.word.han)}</strong> · ${esc(q.word.pinyin)} · ${esc(q.word.meaning)}</p>`:`<p class="h2-answer" lang="zh-CN">${esc(full)}</p>`;
   feedback.innerHTML=`<div class="feedback ${ok?'correct':'error'}"><h2>${ok?(r.helped?'Đúng sau hỗ trợ':'Đúng ở lượt này'):'Đối chiếu chỗ này'}</h2>${heading}${scoped?reviewExplanation(q.word,ok):`<p>${esc(q.why)}</p>`}${q.py?`<p class="py">${esc(q.py)}</p>`:''}${q.passage?`<details><summary>Đối chiếu đoạn, âm & nghĩa</summary><p class="h2-passage">${esc(q.passage.han)}</p><p class="py">${esc(q.passage.py)}</p><p>${esc(q.passage.vn)}</p>${q.passage.extension?`<p>${esc(q.passage.extension)}</p>`:''}</details><p><a href="#readings/hsk-${q.lesson}">Hiểu từng từ & cụm của đoạn này →</a></p>`:''}${audio(q.passage?.han||q.word?.context||q.word?.han||q.answer)}${q.word?`<p><a href="#wordlab/write/${esc(q.word.catalogId)}">Luyện viết tay chữ này →</a></p>`:''}<p class="tiny muted">${e.independent?'Đã ghi một lần đúng độc lập đến hạn.':'Đã lưu lượt làm. Làm lại ngay hoặc xem gợi ý không tự tăng thêm một ngày nhớ.'}</p><button class="btn primary" id="h2-next">${r.index+1<r.queue.length?'Tiếp tục →':'Xem kết quả →'}</button></div>`;
   if(scoped)fillReviewReadings(feedback);
   bindAudio();$('#h2-next').onclick=()=>{r.index++;step();};
  }
  function finish(){const r=run;run=null;if(r.guided&&guide?.finished(r))return;const good=r.rows.filter(e=>e.ok&&!e.helped).length;
   if(r.id===reviewId){
    const wrong=r.rows.filter(e=>!e.ok).length;
    mount(head('Đã xong một lượt','Ôn từ vựng Bài 1–7',true)+`<section class="h2-panel">
     <p class="h2-score">${good}/${r.rows.length}</p><p>Đúng chưa dùng gợi ý · ${wrong} câu sai.</p>
     <div class="chip-row"><button class="btn primary" id="h2-review-again">Lượt tiếp theo →</button>
     ${r.mode==='repair'?'':`<a class="btn" href="${reviewHref}/repair">Ôn câu sai</a>`}
     <a class="text-btn" href="${reviewHref}">Về bộ từ Bài 1–7</a></div></section>`);
    $('#h2-review-again').onclick=()=>begin(r.id,r.mode);
    return;
   }
   mount(head('Đã xong một lượt.',names[r.mode])+`<section class="h2-panel"><p class="h2-score">${good}/${r.rows.length}</p><p>Đúng chưa hỗ trợ trong lượt này · ${r.rows.filter(e=>e.helped).length} mục có hỗ trợ.</p><p>Lượt sau ưu tiên câu sai và mục chưa kiểm tra. Kết quả một lượt chưa phải chứng nhận đã thuộc.</p><div class="chip-row"><a class="btn primary" href="#hsk2/${r.id}/repair">Ôn chỗ vướng →</a><a class="btn" href="#hsk2/progress">Xem tiến độ</a><a class="btn" href="#hsk2/${unit(r.id)?r.id:''}">Về bài học</a></div></section>`);
  }
  function write(id){const u=unit(id);if(!u)return hub();const key='hsk2:draft:'+u.id,d=state().drafts[key];mount(head('Bài '+u.id+' · Tự diễn đạt',u.practice)+`<section class="h2-panel"><p>Dùng lại từ HSK 1 và ít nhất hai cấu trúc của bài. Nói trước, rồi ghi câu đã nói hoặc viết trực tiếp. App lưu bài để bạn gửi vào chat sửa, chưa tự chấm đúng/sai.</p><label for="h2-draft">Bài của bạn</label><textarea id="h2-draft" maxlength="5000" rows="7" placeholder="Viết chữ Hán hoặc pinyin…">${esc(d?.text||'')}</textarea><p id="h2-draft-status" role="status">${d?'Đã có bản nháp.':'Tự lưu khi gõ.'}</p><div class="chip-row"><a class="btn" href="#hsk2/${u.id}">Xem từ và cấu trúc</a><a class="btn primary" href="#hsk2/progress">Đã viết, xem sổ →</a></div></section>`);$('#h2-draft').oninput=()=>{K.saveDraft(state(),key,$('#h2-draft').value,[],false);host.save();$('#h2-draft-status').textContent='Đã lưu bản nháp trên thiết bị này. Chưa chấm thành thạo.';};}
  function progress(){const ev=[...latest().values()].filter(e=>e.kind==='attempt'),facets=[['form','Mặt chữ'],['meaning','Nghĩa'],['sound','Âm & pinyin'],['listening','Nghe hiểu'],['syntax','Ngữ pháp'],['inference','Suy luận đoạn']],drafts=D.units.filter(u=>state().drafts['hsk2:draft:'+u.id]?.text.trim());mount(head('Tiến độ từng bài HSK 2','Tách kết quả theo kỹ năng; việc xem bài và tự luyện đọc không tự cộng vào thành thạo.')+`
   <section class="h2-progress">${facets.map(([f,t])=>{const es=ev.filter(e=>e.facet===f);return `<article><h2>${t}</h2><b>${es.filter(e=>e.ok&&!e.helped).length}<small> / ${es.length}</small></b><p>Đúng chưa hỗ trợ / mục đã thử, theo lần gần nhất.</p></article>`;}).join('')}</section><section class="h2-panel"><h2>Đi tiếp từ phần nào?</h2><div class="h2-mode-grid"><a href="#hsk2/all/repair">Sửa câu & từ còn vướng →</a><a href="#hsk2/all/mixed">Ôn trộn cả cũ và mới →</a><a href="#progress">Xuất / nhập sổ ôn chung →</a><a href="#review/progress">Tiến độ toàn bộ →</a></div><p>${drafts.length}/${D.units.length} tình huống có bản nháp; ${state().events.filter(e=>e.kind==='self'&&e.item.startsWith('hsk2:')).length} lần tự ghi nhận đọc theo. Các mục này chưa được chấm.</p></section>
   <section class="h2-panel"><h2>Những mục nên nhìn lại</h2>${ev.filter(e=>!e.ok||e.helped).slice(-10).reverse().map(e=>{const w=all.find(w=>e.targets.includes(w.key)),u=unit(e.context.split('-').at(-1));return `<p><a href="#hsk2/${u?.id||''}">${esc(w?w.han+' · '+w.meaning:u?.vn||'Từ đã học dùng lại')}</a> · ${e.ok?'có hỗ trợ':'cần sửa'}</p>`;}).join('')||'<p>Chưa có mục cần sửa. Hãy làm một lượt để tạo dữ liệu học của chính bạn.</p>'}</section>${drafts.length?`<section class="h2-panel"><h2>Bài bạn đã viết</h2>${drafts.map(u=>`<details><summary>Bài ${u.id} · ${esc(u.vn)}</summary><pre class="h2-draft-text">${esc(state().drafts['hsk2:draft:'+u.id].text)}</pre><a href="#hsk2/${u.id}/write">Sửa bản nháp →</a></details>`).join('')}</section>`:''}${source()}`);}
  function route(parts=[]){cancel();if(guide?.route(parts))return;const [id,mode]=parts;
   if(id===reviewId)return [...vocabModes,'mixed','repair'].includes(mode)?begin(id,mode):reviewHome();
   if(mode==='reference'&&unit(id))return unitPage(id);if(mode==='guided'&&unit(id))return begin(id,'mixed',true);if(id==='progress')return progress();if(!id)return hub();if(!mode)return unitPage(id);if(mode==='write')return write(id);if(!['form','meaning','sound','listening','grammar','read','listen','mixed','repair'].includes(mode)||id!=='all'&&!unit(id))return hub();begin(id,mode);
  }
  return {route,cancel,questions,wordQuestion,stats};
 };
})();
