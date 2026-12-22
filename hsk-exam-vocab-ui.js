(() => {
  'use strict';

  const V=window.HAN_EXAM_VOCAB;
  const K=window.HAN_KNOWLEDGE;
  const levelNames={all:'Cả hai cấp','1':'HSK 1','2':'HSK 2 bổ sung'};
  const activities={round:'Luyện tổng hợp',repair:'Làm lại từ sai',contrast:'Phân biệt từ dễ lẫn'};
  const pageSize=24;
  const syllabus='https://www.chinesetest.cn/syllabus';
  const prompts={
    cloze:'Chọn từ giữ đúng ý của câu',
    meaning:'Từ in đậm có nghĩa gì trong câu này?',
    han:'Gõ chữ Hán vào chỗ trống',
    pinyin:'Gõ pinyin có thanh điệu của từ in đậm',
    listen:'Nghe câu rồi chọn từ vừa nghe'
  };

  window.createHanExamVocabulary=host=>{
    const {root,esc,speak}=host;
    const known=new Set(host.words.map(w=>w.han));
    const state=()=>host.db().knowledge;
    const url=(level='all',view='')=>'#exam-vocab'+(level==='all'&&!view?'':'/'+level+(view?'/'+view:''));
    const sizeKey='han-exam-quick-size';
    const directionKey='han-exam-quick-direction';
    let direction='forward';
    let size=5;
    try{
      const stored=Number(window.localStorage.getItem(sizeKey));
      if(V.sizes.includes(stored))size=stored;
      const savedDirection=window.localStorage.getItem(directionKey);
      if(Object.hasOwn(V.directions,savedDirection))direction=savedDirection;
    }catch{}
    const slot=(level,mode)=>'exam-vocab:draft:'+level+':'+mode
      +(mode==='quick'&&size!==5?':'+size:'')
      +(mode==='quick'&&direction!=='forward'?':'+direction:'');
    function setDirection(value){
      direction=value;
      try{window.localStorage.setItem(directionKey,direction);}catch{}
    }
    function quickSettings(){
      return `<div class="quick-size quick-direction" role="group" aria-label="Chiều trắc nghiệm">
        ${Object.entries(V.directions).map(([id,label])=>`<button type="button" id="quick-direction-${id}" aria-pressed="${id===direction}">${label}</button>`).join('')}
      </div><div class="quick-size" role="group" aria-label="Số câu mỗi lượt">
        ${V.sizes.map(n=>`<button type="button" id="quick-size-${n}" aria-pressed="${n===size}">${n} câu</button>`).join('')}
      </div>`;
    }
    function bindSettings(level,onDashboard=false){
      for(const id of Object.keys(V.directions)){
        root.querySelector('#quick-direction-'+id)?.addEventListener('click',()=>{
          if(id===direction)return;
          setDirection(id);
          if(onDashboard)dashboard(level);
          else{
            if(window.location)window.history.replaceState(null,'',url(level,'quick')+'/'+direction);
            start(level,'quick');
          }
        });
      }
      for(const n of V.sizes){
        root.querySelector('#quick-size-'+n)?.addEventListener('click',()=>{
          if(n===size)return;
          size=n;
          try{window.localStorage.setItem(sizeKey,String(n));}catch{}
          if(onDashboard)dashboard(level);
          else start(level,'quick');
        });
      }
    }
    const source=()=>`<details class="exam-source"><summary>Phạm vi ôn và nguồn</summary>
      <p>Đề cương HSK 3.0 công bố tháng 11/2025 có 300 mục ở HSK 1 và 200 mục mới ở HSK 2. Bốn mục 多、给、好、那 có thêm cách dùng ở cấp 2 và được luyện riêng. Ví dụ tiếng Trung và lời giải tiếng Việt do web biên soạn.</p>
      <p><a href="${syllabus}" target="_blank" rel="noopener noreferrer">Đề cương của Chinese Testing International ↗</a></p>
    </details>`;
    let activeRound=null;

    function render(html,focus=false){
      root.innerHTML='<div class="exam-vocab">'+html+'</div>';
      if(focus)root.querySelector('h1')?.focus({preventScroll:true});
      window.scrollTo(0,0);
    }

    function tabs(level,view=''){
      return `<nav class="exam-levels" aria-label="Phạm vi ôn">${['all','1','2'].map(id=>
        `<a href="${url(id,view)}"${id===level?' aria-current="page"':''}>${levelNames[id]}</a>`).join('')}</nav>`;
    }

    function back(level){
      return `<a class="exam-back" href="${url(level)}">← Ôn thi HSK 1–2</a>`;
    }

    function activityLink(level,mode,label,style='exam-secondary'){
      return `<a class="${style}" href="${url(level,mode)}" data-exam-activity="${mode}" data-exam-level="${level}">${label}</a>`;
    }

    function readRound(entries,level,mode){
      return V.restore(state().drafts[slot(level,mode)]?.text,entries,mode);
    }

    function dashboard(level){
      const entries=V.scope(level);
      const stats=V.progress(state(),entries);
      const pending=readRound(entries,level,'quick');
      const resume=pending&&!pending.finished;
      const counts=level==='all'?'300 mục HSK 1 · 200 mục mới HSK 2':level==='1'?'300 mục HSK 1':'200 mục mới HSK 2 · 4 cách dùng mở rộng';
      render(`<a class="exam-back" href="#learn">← Học bài</a>
        <header class="exam-title"><h1 tabindex="-1">Ôn từ vựng HSK 1–2</h1>
        <p>${counts}${level==='all'?' · 4 cách dùng mở rộng':''}</p></header>
        ${tabs(level)}
        <section class="exam-start" aria-labelledby="exam-start-title">
          <div><h2 id="exam-start-title">Trắc nghiệm nhanh</h2>
          <p>${{forward:'Nhìn chữ Hán, chọn nghĩa tiếng Việt.',reverse:'Nhìn nghĩa tiếng Việt, chọn chữ Hán.',mixed:'Mỗi lượt có cả câu chọn nghĩa và câu chọn chữ Hán.'}[direction]}</p>
          ${quickSettings()}
          ${activityLink(level,'quick',resume?`Làm tiếp lượt đang dở · ${pending.index+1}/${pending.base} →`:`Bắt đầu ${size} câu →`,'exam-primary')}</div>
          <div class="exam-coverage">
            <label for="exam-coverage">Đã luyện <strong>${stats.seen.size}/${entries.length}</strong> mục</label>
            <progress id="exam-coverage" value="${stats.seen.size}" max="${entries.length}"></progress>
            <p>${stats.mistakes.size?`${stats.mistakes.size} mục đang cần sửa`:'Các lượt đầu ưu tiên từ chưa luyện.'}</p>
          </div>
        </section>
        <div class="exam-menu">
          ${activityLink(level,'contrast','<strong>Từ dễ lẫn <span aria-hidden="true">→</span></strong><small>在／再, 会／能／可以 và những nhóm hay nhầm</small>','exam-menu-link')}
          ${activityLink(level,'repair',`<strong>Làm lại từ sai <span aria-hidden="true">→</span></strong><small>${stats.mistakes.size?stats.mistakes.size+' mục cần sửa':'Xem lại những mục bị sai trong lượt luyện'}</small>`,'exam-menu-link')}
          <a href="${url(level,'words')}"><strong>Tra toàn bộ từ <span aria-hidden="true">→</span></strong><small>Tìm theo chữ, pinyin, nghĩa hoặc chủ đề</small></a>
        </div>${activityLink(level,'round','Luyện tổng hợp · 12 câu nghe, đọc và gõ chữ')}${source()}`,true);
      bindSettings(level,true);
    }

    function wordLine(w){
      return `<span class="exam-form" lang="zh-CN">${esc(w.han)}</span> <span class="exam-py">${esc(w.py)}</span>`;
    }

    function audio(text,label='Nghe câu'){
      return `<button type="button" class="exam-secondary" data-exam-say="${esc(text)}">${label}</button>`;
    }

    function example(w,frame,controls=true){
      return `<div class="exam-example"><p class="exam-han" lang="zh-CN" data-study-text>${marked(w,frame)}</p>
        <p>${esc(frame.vn)}</p>${controls?audio(V.full(w,frame)):''}</div>`;
    }

    function marked(w,frame){
      const [before,after]=frame.han.split('＿');
      return esc(before)+'<strong>'+esc(w.han)+'</strong>'+esc(after);
    }

    function related(w,pickedId=''){
      const groups=V.confusions.get(w.id)||[];
      return groups.find(g=>pickedId&&g.ids.includes(pickedId))||groups[0];
    }

    function guide(w,pickedId){
      const group=related(w,pickedId);
      return group?`<p class="exam-why"><strong>Phân biệt trong ngữ cảnh</strong> ${esc(group.note)}</p>`:'';
    }

    function wordExtras(w){
      return `<div class="exam-word-extra">
        <details data-exam-characters="${esc(w.id)}"><summary>Xem âm Hán–Việt từng chữ</summary>
        <div data-exam-char-results></div></details>
        ${known.has(w.han)?`<button type="button" class="exam-secondary" data-detail="${esc(w.han)}">Mở thẻ đã học</button>`:''}</div>`;
    }

    function catalogue(level){
      const entries=V.scope(level);
      const stats=V.progress(state(),entries);
      render(`${back(level)}<header class="exam-title"><h1 tabindex="-1">Tra từ HSK 1–2</h1>
        <p>Chạm một mục để xem hai câu và nghe cách dùng.</p></header>${tabs(level,'words')}
        <div class="exam-filters">
          <label>Tìm từ<input type="search" id="exam-search" placeholder="Chữ Hán, pinyin hoặc nghĩa"></label>
          <label>Chủ đề<select id="exam-theme"><option value="">Tất cả chủ đề</option>
          ${Object.entries(V.themes).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label>
        </div>
        <p id="exam-word-count" role="status"></p>
        <div id="exam-words" class="exam-list"></div>
        <div class="exam-pages">
          <button class="exam-secondary" id="exam-prev-page" type="button">← Trang trước</button>
          <span id="exam-page"></span>
          <button class="exam-secondary" id="exam-next-page" type="button">Trang sau →</button>
        </div>${source()}`,true);
      const q=root.querySelector('#exam-search');
      const topic=root.querySelector('#exam-theme');
      const list=root.querySelector('#exam-words');
      const prev=root.querySelector('#exam-prev-page');
      const next=root.querySelector('#exam-next-page');
      let page=0;
      function show(){
        const query=q.value.trim();
        const results=entries.filter(w=>(!topic.value||w.theme===topic.value)&&V.match(w,query));
        if(query)results.sort((a,b)=>Number(b.han===query)-Number(a.han===query));
        const pages=Math.ceil(results.length/pageSize);
        list.innerHTML=results.slice(page*pageSize,(page+1)*pageSize).map(w=>`
          <details class="exam-word">
            <summary><span>${wordLine(w)}<span class="exam-word-meaning">${esc(w.meaning)}</span></span>
              <small>${w.extension?'Cách dùng cấp 2':'HSK '+w.level}${stats.mistakes.has(w.id)?' · Cần sửa':''}</small>
            </summary>
            <div class="exam-word-body">${w.traditional.length?`<p>Phồn thể <span lang="zh-Hant">${esc(w.traditional.join(' / '))}</span></p>`:''}
              ${example(w,w.frames[0])}${example(w,w.frames[1])}${guide(w)}${wordExtras(w)}</div>
          </details>`).join('');
        root.querySelector('#exam-word-count').textContent=results.length?results.length+' mục':'Không tìm thấy mục phù hợp.';
        root.querySelector('#exam-page').textContent=pages?`Trang ${page+1}/${pages}`:'';
        prev.disabled=page===0;
        next.disabled=page+1>=pages;
        attachWordExtras(list);
      }
      q.addEventListener('input',()=>{page=0;show();});
      topic.addEventListener('change',()=>{page=0;show();});
      prev.addEventListener('click',()=>{page--;show();q.scrollIntoView({block:'nearest'});});
      next.addEventListener('click',()=>{page++;show();q.scrollIntoView({block:'nearest'});});
      show();
    }

    function attachWordExtras(area){
      for(const element of area.querySelectorAll('[data-exam-characters]')){
        element.addEventListener('toggle',async()=>{
          const target=element.querySelector('[data-exam-char-results]');
          if(!element.open||target.dataset.loaded)return;
          const w=V.byId.get(element.dataset.examCharacters);
          const service=window.HAN_STUDY_HAN_VIET;
          target.textContent='Đang tra âm Hán–Việt…';
          try{
            await service.load();
            if(!element.isConnected)return;
            const chars=service.characters(w.han,w.py,w.traditional[0]);
            target.innerHTML=chars.length?`<ul>${chars.map(c=>`<li><b lang="zh-CN">${esc(c.han)}</b>
              ${c.hv?esc(c.hv):'<span class="exam-muted">Chưa xác định âm Hán–Việt</span>'}</li>`).join('')}</ul>`
              :'Chưa có âm Hán–Việt phù hợp trong kho.';
            target.dataset.loaded='1';
          }catch{
            target.textContent='Chưa tải được kho Hán–Việt. Đóng mục này rồi mở lại để thử.';
          }
        });
      }
    }

    function saveRound(round,level){
      K.saveDraft(state(),slot(level,round.mode),V.serialize(round),[],false);
      host.save();
    }

    function start(level,mode,newRound=false,practice=null){
      const entries=V.scope(level);
      const previous=newRound?null:readRound(entries,level,mode);
      if(previous&&!previous.finished){
        activeRound={round:previous,entries,level};
        showQuestion();
        return;
      }
      if(previous?.finished&&mode!=='quick'){
        activeRound={round:previous,entries,level};
        finished();
        return;
      }
      const items=practice||V.plan(entries,mode,V.progress(state(),entries),Date.now(),size,direction);
      if(!items.length){
        render(`${back(level)}<header class="exam-title"><h1 tabindex="-1">Chưa có từ cần sửa</h1>
          <p>Mục này sẽ hiện những từ bạn trả lời sai khi làm bài.</p></header>
          ${activityLink(level,'round','Luyện tổng hợp →','exam-primary')}`,true);
        return;
      }
      const round={mode,items,base:items.length,seed:Date.now(),index:0,answers:[],finished:false};
      activeRound={round,entries,level};
      saveRound(round,level);
      showQuestion();
    }

    function questionCue(q,answer){
      const typed=q.kind==='han'||q.kind==='pinyin';
      if(q.kind==='listen'&&!answer){
        return `<div class="exam-cue exam-listen">
          <button type="button" class="exam-primary" id="exam-listen">▶ Nghe câu</button>
          <button type="button" class="exam-secondary" id="exam-fallback">Chuyển sang đọc</button>
          <p id="exam-listen-status" role="status">Nghe hết câu trước khi chọn.</p></div>`;
      }
      const blank=esc(q.frame.han).replace('＿','<span class="exam-blank" aria-label="chỗ trống">___</span>');
      const showWord=answer||q.kind==='meaning'||q.kind==='pinyin';
      return `<div class="exam-cue"><p class="exam-han" lang="zh-CN">${showWord?marked(q.word,q.frame):blank}</p>
        ${q.kind==='han'?'<p class="exam-py">'+esc(q.word.py)+'</p>':''}
        ${q.kind==='cloze'||q.kind==='han'?'<p class="exam-vn">'+esc(q.frame.vn)+'</p>':''}
        ${typed&&!answer?`<p class="exam-muted">${q.kind==='pinyin'?'Dùng dấu thanh hoặc số, ví dụ nǐ hǎo hay ni3 hao3.':`Điền ${Array.from(q.word.han).length} chữ theo pinyin và câu.`}</p>`:''}
      </div>`;
    }

    function feedback(q,answer){
      const w=q.word;
      const picked=q.choices.length&&V.byId.get(answer.input);
      const wrong=q.kind==='pinyin'&&answer.reason==='tone'?'Đúng âm, cần sửa thanh điệu.':
        q.kind==='pinyin'?'Xem lại âm tiết và thanh điệu của từ.':
        picked&&picked.id!==w.id?`Bạn chọn ${picked.han} · ${picked.meaning}.`:
        q.kind==='han'?`Bạn gõ ${answer.input}. Từ trong câu này theo pinyin đã cho.`:'';
      return `<section class="exam-feedback ${answer.ok?'is-right':'is-wrong'}" aria-labelledby="exam-feedback-title">
        <h2 id="exam-feedback-title" tabindex="-1">${answer.ok?'Đúng rồi':'Xem lại từ này'}</h2>
        ${!answer.ok&&wrong?`<p>${esc(wrong)}</p>`:''}
        <p class="exam-result-word">${wordLine(w)}<span>${esc(q.frame.meaning)}</span></p>
        ${example(w,q.frame)}
        ${guide(w,picked?.id)}
        ${!answer.ok&&!q.retry?'<p class="exam-muted">Từ này sẽ trở lại cuối lượt trong câu khác.</p>':''}
        ${!answer.ok&&q.retry?'<p class="exam-muted">Đã giữ từ này trong phần Làm lại từ sai.</p>':''}
        ${wordExtras(w)}
      </section>`;
    }

    function quickQuestion(current,q,answer,justAnswered){
      const {level,round}=current;
      const index=round.index;
      const end=index+1===round.base;
      const reverse=q.kind==='reverse';
      const auto=justAnswered&&answer?.ok&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const choices=q.choices.map((c,i)=>{
        const right=answer&&c.value===q.id;
        const wrong=answer&&!answer.ok&&c.value===answer.input;
        return `<button type="button" data-exam-option="${esc(c.value)}" class="${right?'is-right':wrong?'is-wrong':''}" ${answer?'disabled':''}>
          <b>${right?'✓':wrong?'✕':'ABCD'[i]}</b><span${reverse?' lang="zh-CN"':''}>${esc(c.label)}</span></button>`;
      }).join('');
      render(`<section class="exam-quick">
        <div class="quick-top">${back(level)}<span>${round.items[index].retry?'Ôn từ sai':level==='all'?'HSK 1–2':'HSK '+level} · ${index+1}/${round.base}</span></div>
        ${round.items[index].retry?'':quickSettings()}
        <progress class="exam-round-progress" value="${index+Number(!!answer)}" max="${round.base}" aria-label="Tiến độ"></progress>
        <h1 tabindex="-1">${reverse?'Chọn chữ Hán đúng':'Chọn nghĩa đúng'}</h1>
        ${reverse?`<div class="quick-vn">${esc(q.prompt)}</div>
        <p class="quick-hint">${esc(q.hint)}</p>`:`
        <div class="quick-word" lang="zh-CN">${esc(q.word.han)}</div>
        <p class="exam-han" lang="zh-CN">${marked(q.word,q.frame)}</p>`}
        <div class="exam-choices ${reverse?'quick-hanzi':'exam-meanings'}">${choices}</div>
        ${answer?`<div role="status" class="quick-note"><strong>${answer.ok?'Đúng rồi':'Đáp án đúng'}</strong> · ${reverse?`<span lang="zh-CN">${esc(q.word.han)}</span> `:''}${esc(q.word.py)} · ${esc(reverse?q.prompt:q.frame.meaning)}</div>
          ${auto?'':`<button class="exam-primary" id="exam-next" type="button">${end?'Xem kết quả':'Câu tiếp'} →</button>`}
          ${!answer.ok?(reverse?`<p class="exam-han" lang="zh-CN">${marked(q.word,q.frame)}</p>`:`<p class="exam-muted">${esc(q.frame.vn)}</p>`):''}`:''}
      </section>`,!answer);
      bindSettings(level);
      function advance(){
        if(activeRound!==current||round.index!==index||round.finished)return;
        if(end)round.finished=true;
        else round.index++;
        saveRound(round,level);
        if(end)finished();
        else showQuestion();
      }
      if(answer){
        if(auto)window.setTimeout(advance,900);
        else{
          const next=root.querySelector('#exam-next');
          next.addEventListener('click',advance);
          next.focus({preventScroll:true});
          next.scrollIntoView?.({block:'nearest',behavior:'instant'});
        }
        return;
      }
      root.querySelectorAll('[data-exam-option]').forEach(button=>button.addEventListener('click',()=>{
        if(current!==activeRound||round.index!==index||round.answers[index])return;
        const input=button.dataset.examOption;
        const result=V.grade(q,input);
        round.answers.push({input,...result});
        const item=round.items[index];
        K.record(state(),V.event(item,result.ok,input,!!item.retry));
        saveRound(round,level);
        showQuestion(true);
      }));
    }

    function showQuestion(showFeedback=false){
      const current=activeRound;
      const {round,entries,level}=current;
      const item=round.items[round.index];
      const q=V.question(item,entries,round.seed+round.index*91);
      const answer=round.answers[round.index];
      if(round.mode==='quick')return quickQuestion(current,q,answer,showFeedback);
      const choices=q.choices.map(choice=>{
        const correct=answer&&choice.value===q.id;
        const incorrect=answer&&!answer.ok&&choice.value===answer.input;
        return `<button type="button" data-exam-option="${esc(choice.value)}" ${correct?'class="is-right"':incorrect?'class="is-wrong"':''}
          ${answer||q.kind==='listen'?'disabled':''} ${q.kind!=='meaning'?'lang="zh-CN"':''}>${esc(choice.label)}</button>`;
      }).join('');
      const retryNumber=round.index-round.base+1;
      render(`${back(level)}<header class="exam-question-heading">
        <p>${activities[round.mode]} · ${levelNames[level]}</p>
        <h1 tabindex="-1">${prompts[q.kind]}</h1>
        <span>${item.retry?`Làm lại ${retryNumber}/${round.items.length-round.base}`:`Câu ${round.index+1}/${round.base}`}</span></header>
        <progress class="exam-round-progress" value="${round.index+Number(Boolean(answer))}" max="${round.items.length}" aria-label="Tiến độ lượt ôn"></progress>
        ${questionCue(q,answer)}
        ${choices?`<div class="exam-choices ${q.kind==='meaning'?'exam-meanings':''}">${choices}</div>`:''}
        ${!choices&&!answer?`<form id="exam-form" class="exam-input-form"><label for="exam-input">${q.kind==='han'?'Đáp án bằng chữ Hán':'Đáp án bằng pinyin'}</label>
          <input id="exam-input" required autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60">
          <button type="submit" class="exam-primary">Kiểm tra</button></form>`:''}
        ${answer?feedback(q,answer)+`<div class="exam-next"><button id="exam-next" type="button" class="exam-primary">${round.index+1===round.items.length?'Xem kết quả':'Câu tiếp'} →</button></div>`:''}`,!showFeedback);
      if(answer){
        attachWordExtras(root);
        if(showFeedback)root.querySelector('#exam-feedback-title')?.focus();
        root.querySelector('#exam-next').addEventListener('click',()=>{
          if(round.index+1===round.items.length){
            round.finished=true;
            saveRound(round,level);
            finished();
          }else{
            round.index++;
            saveRound(round,level);
            showQuestion();
          }
        });
        return;
      }
      let listened=q.kind!=='listen';
      function submit(value){
        if(activeRound!==current||round.answers[round.index]||!listened)return;
        const input=String(value).trim().slice(0,60);
        const result=V.grade(q,input);
        if(result.reason==='empty')return;
        round.answers.push({input,ok:result.ok,reason:result.reason});
        K.record(state(),V.event(item,result.ok,input,item.retry===true));
        if(!result.ok&&!item.retry)round.items.push(V.retry(item));
        saveRound(round,level);
        showQuestion(true);
      }
      const choicesEls=[...root.querySelectorAll('[data-exam-option]')];
      choicesEls.forEach(button=>button.addEventListener('click',()=>submit(button.dataset.examOption)));
      const form=root.querySelector('#exam-form');
      if(form){
        const input=root.querySelector('#exam-input');
        let composing=false;
        input.addEventListener('compositionstart',()=>{composing=true;});
        input.addEventListener('compositionend',()=>{composing=false;});
        input.addEventListener('keydown',event=>{
          if(event.key==='Enter'&&(composing||event.isComposing||event.keyCode===229))event.preventDefault();
        });
        form.addEventListener('submit',event=>{event.preventDefault();if(!composing)submit(input.value);});
      }
      if(q.kind==='listen'){
        const listen=root.querySelector('#exam-listen');
        const status=root.querySelector('#exam-listen-status');
        listen.addEventListener('click',()=>{
          status.textContent='Đang phát câu…';
          speak(q.sentence,false,ok=>{
            if(!status.isConnected)return;
            listened ||= ok;
            status.textContent=ok?'Đã nghe xong. Chọn từ bạn vừa nghe.':'Chưa phát được câu. Bạn có thể chuyển sang đọc.';
            choicesEls.forEach(button=>{button.disabled=!listened;});
          });
        });
        root.querySelector('#exam-fallback').addEventListener('click',()=>{
          item.kind='cloze';
          saveRound(round,level);
          showQuestion();
        });
      }
    }

    function finished(){
      const {round,entries,level}=activeRound;
      const correct=round.answers.slice(0,round.base).filter(a=>a.ok).length;
      if(round.mode==='quick'){
        const wrong=round.items.filter((p,i)=>!round.answers[i].ok);
        render(`<section class="exam-quick">${back(level)}
          <header class="exam-title"><h1 tabindex="-1">Đúng ${correct}/${round.base} câu</h1></header>
          ${wrong.length?`<button class="exam-primary" id="quick-retry" type="button">Ôn lại ${wrong.length} từ sai →</button>`:''}
          ${quickSettings()}
          <button class="${wrong.length?'exam-secondary':'exam-primary'}" type="button" id="exam-again">Làm thêm ${size} câu →</button>
          ${wrong.map(p=>{
            const w=V.byId.get(p.id);
            return `<p class="quick-missed">${wordLine(w)} · ${esc(w.frames[p.frame].meaning)}</p>`;
          }).join('')}</section>`,true);
        bindSettings(level);
        root.querySelector('#exam-again').addEventListener('click',()=>start(level,'quick',true));
        root.querySelector('#quick-retry')?.addEventListener('click',()=>start(level,'quick',true,
          wrong.map(p=>({...p,frame:1-p.frame,retry:true}))));
        return;
      }
      const revised=round.answers.slice(round.base).filter(a=>a.ok).length;
      const retried=round.items.length-round.base;
      const after=V.progress(state(),entries);
      render(`${back(level)}<header class="exam-title"><h1 tabindex="-1">Đã xong lượt ôn</h1></header>
        <div class="exam-results"><section><strong>${correct}/${round.base}</strong><span>câu đúng ở lần đầu</span></section>
          ${retried?`<section><strong>${revised}/${retried}</strong><span>từ đã sửa trong câu khác</span></section>`:''}
          <section><strong>${after.seen.size}/${entries.length}</strong><span>mục đã luyện trong phạm vi này</span></section></div>
        ${after.mistakes.size?`<p>${after.mistakes.size} mục còn trong lượt Làm lại từ sai.</p>`:''}
        <div class="exam-next">
          <button type="button" id="exam-again" class="exam-primary">Luyện thêm một lượt →</button>
          ${after.mistakes.size&&round.mode!=='repair'?activityLink(level,'repair','Làm lại từ sai'):''}</div>`,true);
      root.querySelector('#exam-again').addEventListener('click',()=>start(level,round.mode,true));
    }

    root.addEventListener('click',event=>{
      const button=event.target.closest('[data-exam-say]');
      if(button)speak(button.dataset.examSay);
      const link=event.target.closest('[data-exam-activity]');
      if(link){
        const {examLevel:level,examActivity:mode}=link.dataset;
        const draft=readRound(V.scope(level),level,mode);
        if(draft?.finished){
          K.saveDraft(state(),slot(level,mode),'',[],false);
          host.save();
        }
      }
    });

    function route(parts){
      activeRound=null;
      const [level='all',view='',requested]=parts;
      if(view==='quick'&&Object.hasOwn(V.directions,requested))setDirection(requested);
      const selected=Object.hasOwn(levelNames,level)?level:'all';
      if(view==='words')catalogue(selected);
      else if(V.modes.includes(view))start(selected,view);
      else dashboard(selected);
    }
    return {route,cancel(){activeRound=null;}};
  };
})();
