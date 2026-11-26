(() => {
  'use strict';

  const han = /\p{Script=Han}/u;
  const onlyHanWords = /^[\p{Script=Han}\p{P}\s]+$/u;
  const scopeSelector = '[data-study-text]';
  const edge = /^[\p{P}\s]+|[\p{P}\s]+$/gu;
  const key = text => text.normalize('NFC').trim().replace(edge,'').replace(/\s+/gu,'');
  const hanChars = text => text.match(/\p{Script=Han}/gu) || [];
  const extras = [
    ['孩子们','háizimen','bọn trẻ','们 đánh dấu số nhiều khi nói về người. Cả cụm là chủ ngữ.'],
    ['放学','fàngxué','tan học','Cụm chỉ lúc kết thúc buổi học. Chủ ngữ là học sinh.'],
    ['孩子们放学','háizimen fàngxué','Bọn trẻ tan học.','孩子们 là chủ ngữ. 放学 là việc xảy ra và, khi có 就 theo sau, tạo mốc cho hành động kế tiếp.',true],
    ['回家','huí jiā','về nhà','回 chỉ trở về. 家 gọi đích đến.'],
    ['吃饭','chī fàn','ăn cơm, dùng bữa','吃 là ăn. 饭 trong cụm này chỉ bữa ăn nói chung.'],
    ['下班后','xiàbān hòu','sau khi tan làm','后 đứng sau 下班 để biến việc tan làm thành mốc thời gian.'],
    ['买菜','mǎi cài','đi chợ mua đồ ăn','菜 trong cụm này có thể gồm cả thực phẩm nấu bữa, tùy ngữ cảnh.'],
    ['孩子們放學','háizimen fàngxué','Bọn trẻ tan học.','孩子們 là chủ ngữ. 放學 gọi việc tan học.',true]
  ];
  const sentenceGlosses = new Map([
    ['孩子们放学就回家吃饭',[
      {han:'就',py:'jiù',meaning:'liền, ngay sau đó',note:'Nối lúc tan học với việc về nhà ngay sau đó.'}
    ]]
  ]);

  function createLookupIndex(words, lexicon, hanViet = window.HAN_STUDY_HAN_VIET) {
    const catalogue = new Map(words.map(word => [word.han,word]));
    const phrases = new Map();
    const sentences = new Map();
    const articleTerms = new Map();
    const articleNotes = new Map();
    const segmenter = Intl.Segmenter ? new Intl.Segmenter('zh',{granularity:'word'}) : null;

    function setPhrase(text,py,meaning,note = '',composed = false) {
      const id = key(text);
      if (!id || !han.test(id) || !meaning || phrases.has(id)) return;
      phrases.set(id,{han:text,py,meaning,note,composed,word:catalogue.get(id)});
    }

    function addSentence(text,py,vi,terms = []) {
      const id = key(text);
      if (!id || !vi || sentences.has(id)) return;
      const scoped = new Map();
      for (const term of [...terms,...(sentenceGlosses.get(id) || [])]) {
        const form = key(term.han);
        if (form && han.test(form) && (term.meaning || term.note) && !scoped.has(form)) {
          const word = catalogue.get(form) || term.links?.map(link => catalogue.get(link)).find(Boolean);
          scoped.set(form,{...term,word});
        }
      }
      sentences.set(id,{py,vi,scoped});
    }

    for (const row of extras) setPhrase(...row);
    for (const word of words) setPhrase(word.han,word.py,word.gloss || word.meaning);
    for (const term of window.HAN_READING_LAB.terms.values()) {
      // Senses with @ labels belong to individual sentences, not the general glossary.
      if (term.key === term.han) setPhrase(term.han,term.py,term.meaning,term.note);
    }
    for (const [text,[py,meaning]] of Object.entries(window.HAN_CLOZE_DATA.terms)) setPhrase(text,py,meaning);
    const traditional = new Map(Object.entries(window.HAN_STUDY_VARIANTS)
      .flatMap(([simple,forms]) => forms.map(form => [form,simple])));
    traditional.set('孩子們','孩子们');
    traditional.set('放學','放学');

    for (const reading of window.HAN_READING_LAB.readings) {
      for (const line of reading.lines) addSentence(line.han,line.py,line.vn,line.tokens);
    }
    for (const article of window.HAN_DEEP_READING_DATA.articles) {
      const authored = new Map();
      const notes = new Map();
      for (const [forms,py,meaning,note,breakdown] of article.studyGlossary || []) {
        for (const form of forms) authored.set(key(form),{han:form,py,meaning,note,breakdown,word:catalogue.get(key(form))});
      }
      for (const example of article.examples) {
        const segments = (example.segments || []).map(([text,note]) => ({han:text,note}));
        addSentence(example.han,example.py,example.vi,segments);
        for (const term of segments) {
          const id = key(term.han);
          const previous = notes.get(id);
          if (!notes.has(id)) notes.set(id,term);
          else if (previous?.note !== term.note) notes.set(id,null);
        }
      }
      if (authored.size) articleTerms.set(article.id,authored);
      articleNotes.set(article.id,notes);
    }
    for (const {answer,frames} of window.HAN_CLOZE_DATA.entries) {
      for (const frame of frames) addSentence(frame.line.replace('＿',answer),frame.py,frame.vi);
    }
    for (const word of words) {
      for (const study of word.usageStudies || []) {
        for (const [text,py,vi] of study.examples || []) addSentence(text,py,vi);
      }
    }

    const maxWord = Math.max(...[...phrases.keys(),...traditional.keys()].map(text => text.length));
    function entry(text,scoped) {
      const canonical = traditional.get(text) || text;
      const generic = phrases.get(text) || phrases.get(canonical) || lexicon?.get(text);
      const local = scoped?.get(text) || scoped?.get(canonical);
      return local ? {...generic,...local,py:local.py || generic?.py,meaning:local.meaning || generic?.meaning,
        word:local.word || generic?.word,hsk:local.meaning ? undefined : generic?.hsk}
        : generic;
    }

    function split(text,scoped) {
      const rows = [];
      const genericLength = Math.max(maxWord,lexicon?.maxLength || 0);
      const longest = scoped ? Math.max(genericLength,...[...scoped.keys()].map(word => word.length)) : genericLength;
      for (const [run] of text.matchAll(/\p{Script=Han}+/gu)) {
        const ends = new Map();
        if (segmenter) {
          for (const {segment,index} of segmenter.segment(run)) ends.set(index,index + segment.length);
        }
        for (let offset = 0; offset < run.length;) {
          let end = Math.min(run.length,offset + longest);
          while (end > offset && !scoped?.has(run.slice(offset,end))) end--;
          if (end === offset) {
            end = Math.min(run.length,offset + genericLength);
            // Keep the browser's word boundary when the glossary has no wider known expression.
            const naturalEnd = ends.get(offset) || offset + String.fromCodePoint(run.codePointAt(offset)).length;
            while (end >= naturalEnd) {
              const candidate = entry(run.slice(offset,end),scoped);
              if (candidate && !candidate.composed) break;
              end--;
            }
            if (end < naturalEnd) end = naturalEnd;
          }
          const part = run.slice(offset,end);
          rows.push({...entry(part,scoped),han:part});
          offset = end;
        }
      }
      return rows;
    }

    function charactersFor(text,term,scoped) {
      const displayed = hanChars(text);
      const indexed = hanViet?.characters(text,term?.py || '',term?.traditional) || [];
      const fromWord = term?.word?.hv?.trim().split(/\s+/u) || [];
      return displayed.map((han,index) => {
        const row = indexed[index];
        const [hv,meaning] = term?.breakdown?.characters?.[index] || [];
        const known = entry(han,scoped);
        const usualMeaning = row?.py && known?.py !== row.py ? '' : known?.meaning;
        return {
          han,
          hv:hv || (fromWord.length === displayed.length ? fromWord[index] : '')
            || row?.hv || known?.word?.hv || '',
          py:row?.py || known?.py || '',
          meaning:meaning || row?.meaning || usualMeaning || ''
        };
      });
    }

    function hanVietFor(characters) {
      if (characters.length === 1) return characters[0].hv;
      return characters.length && characters.every(part=>part.hv && !part.hv.includes('/'))
        ? characters.map(part=>part.hv).join(' ') : '';
    }

    return (text,context = {}) => {
      const selected = key(text);
      const full = key(context.text || '');
      const line = sentences.get(full);
      const sameLine = selected === full;
      const exact = sentences.get(selected);
      const authored = articleTerms.get(context.article);
      const sentenceTerms = line?.scoped || exact?.scoped;
      const scoped = authored && sentenceTerms
        ? new Map([...authored,...sentenceTerms].map(([term,item]) =>
            [term,{...authored.get(term),...item,note:authored.get(term)?.note || item.note}]))
        : authored || sentenceTerms;
      const term = entry(selected,scoped);
      const note = articleNotes.get(context.article)?.get(selected);
      const direct = term?.note || !note ? term : {...note,...term,note:note.note};
      const fullTranslation = (sameLine && context.vi) || exact?.vi || '';
      let parts = split(selected,scoped);
      let characters;
      const choices = direct?.breakdown;
      if (choices) {
        const han = hanChars(selected);
        characters = charactersFor(selected,direct,scoped);
        let offset = 0;
        parts = choices.chunks.map(length => {
          const form = han.slice(offset,offset+length).join('');
          const hv = hanVietFor(characters.slice(offset,offset+length));
          offset += length;
          return {...entry(form,scoped),han:form,hv};
        });
      } else {
        characters = [];
        parts = parts.map(part => {
          const breakdown = charactersFor(part.han,part,scoped);
          characters.push(...breakdown);
          return {...part,hv:hanVietFor(breakdown),
            meaning:part.meaning || (breakdown.length === 1 ? breakdown[0].meaning : '')};
        });
      }
      const singleUnit = parts.length === 1 && key(parts[0].han) === selected;
      const meaning = fullTranslation || direct?.meaning || (singleUnit ? parts[0].meaning : '');
      const hsk = fullTranslation ? undefined : direct?.hsk;
      const isSentence = Boolean(direct?.composed || (fullTranslation && (!singleUnit || /[。！？.!?]/u.test(text))));
      const py = (sameLine && context.py) || exact?.py || direct?.py
        || (onlyHanWords.test(selected) && parts.length && parts.every(part => part.py) ? parts.map(part => part.py).join(' ') : '');
      const showWholeReading = choices || (!isSentence && (direct?.meaning || singleUnit));
      const hv = showWholeReading ? hanVietFor(characters) : '';
      return {text,meaning,py,hv,direct,parts,characters,hsk,isSentence,authoredCharacters:Boolean(choices)};
    };
  }

  window.createHanLookupIndex = createLookupIndex;

  window.createHanStudyLookup = host => {
    const {root,esc} = host;
    const panel = document.createElement('aside');
    panel.className = 'study-lookup';
    panel.id = 'study-lookup';
    panel.hidden = true;
    panel.setAttribute('aria-label','Tra nhanh tiếng Trung');
    panel.setAttribute('translate','no');
    root.after(panel);

    let active = null;
    let lookup;
    let scheduled = false;
    const lexicon = window.HAN_HSK_LEXICON;
    const hanViet = window.HAN_STUDY_HAN_VIET;
    const scopeOf = node => (node?.nodeType === 1 ? node : node?.parentElement)?.closest(scopeSelector);
    const desktop = window.matchMedia('(min-width: 761px) and (pointer: fine)');
    const status = text => { panel.querySelector('[role="status"]').textContent = text; };

    function close(clearSelection = false,restoreFocus = false) {
      if (!active) return;
      const previous = active;
      active = null;
      previous.translation?.abort();
      panel.hidden = true;
      if (clearSelection && scopeOf(document.getSelection()?.anchorNode) === previous.scope) {
        document.getSelection().removeAllRanges();
      }
      if (restoreFocus) previous.trigger?.focus();
    }

    function place() {
      if (!active) return;
      const anchor = active.range?.getBoundingClientRect() || active.scope.getBoundingClientRect();
      const panelWidth = panel.offsetWidth, panelHeight = panel.offsetHeight;
      const pad = 12;
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = document.documentElement.clientHeight;
      if (!desktop.matches) {
        panel.style.removeProperty('top');
        panel.style.removeProperty('left');
        panel.dataset.dock = anchor.bottom > viewportHeight - panelHeight - 84 && anchor.top > panelHeight + 30
          ? 'top' : 'bottom';
        return;
      }
      delete panel.dataset.dock;
      const top = anchor.bottom + pad + panelHeight <= viewportHeight
        ? anchor.bottom + pad : anchor.top - panelHeight - pad;
      panel.style.left = Math.max(pad,Math.min(anchor.left,viewportWidth - panelWidth - pad)) + 'px';
      panel.style.top = Math.max(pad,Math.min(top,viewportHeight - panelHeight - pad)) + 'px';
    }

    function briefMeaning(meaning) {
      return meaning?.split(' • ').slice(0,2).join(' · ') || '';
    }

    function readingsMarkup(part,showPinyin = true) {
      return (part.hv ? '<span class="study-hv">' + esc(part.hv) + '</span>' : '')
        + (showPinyin && part.py ? '<span class="study-py" lang="zh-Latn">' + esc(part.py) + '</span>' : '');
    }

    function rowsMarkup(parts,label,showPinyin = true) {
      return '<dl class="study-entries" aria-label="' + esc(label) + '">'
        + parts.map(part => {
          const name = '<span lang="zh-CN">' + esc(part.han) + '</span>';
          const title = part.word ? '<button type="button" class="study-unit-link" data-study-card="'
            + esc(part.word.han) + '" aria-label="Mở thẻ từ ' + esc(part.han) + '">' + name + '</button>' : name;
          const shortNote = !part.meaning && part.note?.length <= 82 ? part.note : '';
          const meaning = briefMeaning(part.meaning) || shortNote;
          return '<div class="study-entry"><dt>' + title + readingsMarkup(part,showPinyin) + '</dt><dd>'
            + (meaning ? '<span>' + esc(meaning) + '</span>' : '')
            + (part.note && !shortNote ? '<details class="study-word-note"><summary>Chú giải</summary><p>'
              + esc(part.note) + '</p></details>' : '') + '</dd></div>';
        }).join('') + '</dl>';
    }

    function renderResult(request,focus = false) {
      const {result} = request;
      const remembered = new Map([...panel.querySelectorAll('[data-study-fold]')].map(item=>[item.dataset.studyFold,item.open]));
      const fold = (id,label,html,open = false) => '<details class="study-fold" data-study-fold="' + id + '"'
        + ((remembered.get(id) ?? open) ? ' open' : '') + '><summary>' + label + '</summary>' + html + '</details>';
      const machineLink = 'https://translate.google.com/?sl=zh-CN&tl=vi&op=translate&text=' + encodeURIComponent(result.text);
      const google = '<a class="study-fallback" rel="noopener noreferrer" target="_blank" href="'
        + esc(machineLink) + '">Dịch bằng Google ↗</a>';
      const translate = window.Translator?.create
        ? '<button type="button" class="study-translate" data-study-action="translate">Dịch tại chỗ</button>' : '';
      const list = result.isSentence || result.parts.length > 1;
      const partList = list ? rowsMarkup(result.parts,'Nghĩa từng từ') : '';
      const mainMeaning = !list && result.meaning ? '<p class="study-meaning">' + esc(briefMeaning(result.meaning)) + '</p>' : '';
      const letters = result.characters.length > 1 && result.characters.some(row=>row.hv || row.meaning)
        ? fold('letters',result.authoredCharacters ? 'Từng chữ trong cụm' : 'Âm và nghĩa riêng của từng chữ',
          rowsMarkup(result.characters,'Nghĩa từng chữ',false),result.authoredCharacters || (!list && !result.meaning)) : '';
      const note = result.direct?.note ? fold('note','Cách dùng', '<p class="study-context">' + esc(result.direct.note) + '</p>') : '';
      const sentence = result.meaning && list
        ? fold('sentence',result.isSentence ? 'Dịch cả câu' : 'Nghĩa cả cụm',
          '<p class="study-translation-result">' + esc(result.meaning) + '</p>')
        : !result.meaning ? fold('sentence','Dịch cả đoạn',
          '<div class="study-translation-actions">' + translate + google + '</div>'
            + '<p class="study-translation-result" hidden></p>',
          !result.parts.some(part=>part.meaning)) : '';
      panel.innerHTML = '<div class="study-lookup-head"><div><h2 id="study-lookup-title" tabindex="-1" lang="zh-CN">'
        + esc(result.text) + '</h2>'
        + (result.hv || (!result.isSentence && result.py) ? '<p class="study-head-readings">' + (result.hv ? '<small>Hán–Việt</small>' : '')
          + readingsMarkup(result,!list) + '</p>' : '')
        + '</div><button type="button" class="study-dismiss" data-study-action="close" aria-label="Đóng tra nhanh">×</button></div>'
        + mainMeaning + partList + letters + note + sentence
        + (result.hsk && !list ? '<p class="study-context">HSK ' + esc(result.hsk)
          + ' · <a href="#dictionary/hsk-all">CVDICT</a></p>' : '')
        + '<div class="study-lookup-actions"><button type="button" data-study-action="listen">Nghe</button>'
        + '<button type="button" data-study-action="save">Lưu vào sổ</button>'
        + (result.direct?.word ? '<button type="button" class="text-btn" data-study-card="' + esc(result.direct.word.han) + '">Thẻ từ</button>' : '') + '</div>'
        + '<p class="study-lookup-status" role="status"></p>';
      panel.hidden = false;
      place();
      if (focus) panel.querySelector('h2').focus({preventScroll:true});
    }

    function show(text,scope,range = null,trigger = null) {
      const value = text.trim().replace(/\s+/gu,' ');
      if (!han.test(value)) return;
      if (active?.scope === scope && active.result.text === value && !trigger) {
        active.range = range;
        place();
        return;
      }
      active?.translation?.abort();
      lookup ||= createLookupIndex(host.words,lexicon);
      const context = {text:scope.textContent,vi:scope.dataset.studyVi,py:scope.dataset.studyPy,
        article:scope.closest('[data-reading-article]')?.dataset.readingArticle};
      const result = lookup(value,context);
      const source = location.origin + location.pathname + (scope.dataset.studySource || location.hash);
      const request = {scope,range,trigger,result,source};
      active = request;
      panel.replaceChildren();
      renderResult(request,Boolean(trigger));
      host.onOpen?.(scope);
      const loads = [];
      if (lexicon && !lexicon.loaded && (!result.meaning || result.parts.some(part=>!part.meaning))) loads.push(lexicon.load());
      if (hanViet && !hanViet.loaded && result.characters.some(part=>!part.hv || !part.meaning)) loads.push(hanViet.load());
      if (loads.length) {
        status('Đang tra thêm…');
        Promise.allSettled(loads).then(outcomes => {
          if (active !== request || request.translation || request.result.machine) return;
          if (outcomes.every(outcome=>outcome.status === 'rejected')) {
            status('Kho tra mở rộng chưa tải được.');
            return;
          }
          request.result = lookup(value,context);
          renderResult(request,panel.contains(document.activeElement));
        });
      }
    }

    async function translateHere(request,button) {
      const controller = new AbortController();
      request.translation = controller;
      button.disabled = true;
      status('Đang mở trình dịch trên thiết bị…');
      let translator;
      try {
        translator = await window.Translator.create({sourceLanguage:'zh',targetLanguage:'vi',signal:controller.signal,
          monitor(download) {
            download.addEventListener('downloadprogress',event => {
              if (active === request) status('Đang tải dữ liệu dịch · ' + Math.round(event.loaded * 100) + '%');
            });
          }});
        const meaning = (await translator.translate(request.result.text,{signal:controller.signal})).trim();
        if (!meaning || meaning === request.result.text) throw new Error('No Vietnamese translation returned');
        if (active !== request) return;
        Object.assign(request.result,{meaning,machine:true});
        const output = panel.querySelector('.study-translation-result');
        output.textContent = meaning;
        output.hidden = false;
        status('Bản dịch tự động trên thiết bị.');
      } catch {
        if (active === request) status('Thiết bị chưa dịch được đoạn này. Chọn Dịch bằng Google ở trên.');
      } finally {
        translator?.destroy();
        request.translation = null;
        button.disabled = false;
        if (active === request) place();
      }
    }

    function inspect() {
      const selection = document.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount !== 1) {
        if (active?.range && !active.keepOnCollapse) close();
        return;
      }
      const range = selection.getRangeAt(0);
      const scope = scopeOf(range.startContainer);
      if (!scope || !root.contains(scope) || scope !== scopeOf(range.endContainer)) return;
      const blank = scope.querySelector('.cloze-slot:not([data-state])');
      if (blank && range.intersectsNode(blank)) return;
      show(selection.toString(),scope,range.cloneRange());
    }

    function queueInspect() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => { scheduled = false; inspect(); });
    }

    function saveSelection({result,source}) {
      const knowledge = host.knowledge();
      const long = result.text.length > 120;
      const title = long ? result.text.slice(0,117).replace(/[\uD800-\uDBFF]$/u,'') + '…' : result.text;
      if (knowledge.journal.some(note => !note.archivedAt && note.title === title && note.source === source)) {
        status('Đoạn này đã có trong Sổ kiến thức.');
        return;
      }
      const rows = result.authoredCharacters ? [...result.parts,...result.characters] : result.parts;
      const entries = rows.filter(part => part.meaning).map(part => [part.han,part.hv,part.meaning].filter(Boolean).join(' · '));
      const credit = result.machine ? 'Bản dịch tự động trên thiết bị' : result.hsk ? 'Nghĩa từ điển CVDICT' : '';
      const note = [long ? result.text : '',result.hv ? 'Hán–Việt · ' + result.hv : '',result.py,result.meaning,credit,
        result.direct?.note,...entries].filter(Boolean).join('\n');
      const linked = [...new Set([result.direct,...result.parts].map(part => part?.word?.id).filter(Boolean))];
      try {
        window.HAN_KNOWLEDGE.addNote(knowledge,{title,type:'word',note,source,linked});
        const saved = host.save();
        status(saved ? 'Đã lưu. ' : 'Đã ghi trong phiên này. ');
        const link = document.createElement('a');
        link.href = '#notebook';
        link.textContent = 'Mở Sổ kiến thức';
        panel.querySelector('[role="status"]').append(link);
      } catch (error) { status(error.message); }
      place();
    }

    panel.addEventListener('mousedown',event => {
      if (event.target.closest('button, a, summary')) event.preventDefault();
    });
    panel.addEventListener('click',event => {
      const control = event.target.closest('button');
      if (!control || !active) return;
      const action = control.dataset.studyAction;
      if (action === 'close') close(true,true);
      if (action === 'translate') translateHere(active,control);
      if (action === 'listen') {
        const request = active;
        host.speak(active.result.text,false,ok => {
          if (!ok && active === request) status('Chưa phát được. Hãy kiểm tra giọng Quan thoại trên thiết bị.');
        });
      }
      if (action === 'save') saveSelection(active);
      if (control.dataset.studyCard) {
        close(true);
        host.detail(control.dataset.studyCard);
      }
    });

    document.addEventListener('selectionchange',queueInspect);
    document.addEventListener('pointerup',queueInspect,{passive:true});
    document.addEventListener('pointerdown',event => {
      if (!active) return;
      active.keepOnCollapse = panel.contains(event.target);
      if (!active.keepOnCollapse && !active.scope.contains(event.target)) close(true);
    },{passive:true});
    root.addEventListener('click',event => {
      const trigger = event.target.closest('[data-study-open]');
      const scope = trigger && document.getElementById(trigger.dataset.studyOpen);
      if (scope && root.contains(scope)) show(scope.textContent,scope,null,trigger);
    });
    document.addEventListener('keydown',event => {
      if (event.key === 'Escape' && active) close(true,true);
    });
    new MutationObserver(() => { if (active && !root.contains(active.scope)) close(); })
      .observe(root,{childList:true,subtree:true});
    window.addEventListener('resize',place,{passive:true});
    window.addEventListener('scroll',place,{passive:true});
    panel.addEventListener('toggle',place,true);
    return {close,showing:() => !panel.hidden};
  };
})();
