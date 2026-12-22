(() => {
  'use strict';

  const E=window.HAN_ENGINE;
  const themes={
    people:'Gia đình và giao tiếp',
    time:'Thời gian, số và lượng từ',
    study:'Học tập và công việc',
    places:'Đi lại và vị trí',
    food:'Ăn uống',
    shop:'Mua sắm và đồ dùng',
    daily:'Sinh hoạt và sức khỏe',
    nature:'Miêu tả và nhận xét',
    weather:'Thời tiết',
    patterns:'Từ nối và cách đặt câu'
  };
  const modes=['quick','round','repair','contrast'];
  const kinds=['quick','reverse','cloze','meaning','han','pinyin','listen'];
  const roundKinds=['cloze','meaning','cloze','han','cloze','cloze','meaning','cloze','pinyin','cloze','han','listen'];
  const contrastOrder=new Map([
    '272','270','116','117','30','332','333','324','389','451','373','370','49','111',
    '82','102','145','382','351','347','490','108','67','253','41','352','406','488','489'
  ].map((id,i)=>[id,i]));
  const contrastChoices={
    '270:0':['272','473','67'],
    '270:1':['272','286','473'],
    '272:0':['270','389','286'],
    '272:1':['270','389','473'],
    '82:0':['382','233','455'],
    '82:1':['382','455','171'],
    '102:0':['382','67','233'],
    '102:1':['288','120','171'],
    '145:0':['382','67','455'],
    '145:1':['382','67','171'],
    '382:0':['82','286','253'],
    '382:1':['102','145','171'],
    '347:0':['351','451','370'],
    '347:1':['351','490','108'],
    '351:0':['490','270','286'],
    '351:1':['490','270','286'],
    '352:0':['331','475','439']
  };
  const contextualMeanings={
    '1':['rất thích','yêu'],
    '12':['bệnh','trận ốm'],
    '15':['đừng','không lấy'],
    '16':['món ăn','rau'],
    '42':['đọc','học'],
    '43':['đọc sách','đi học'],
    '44':['đúng','đối với'],
    '46-extra':['hơn (sau số)','bao nhiêu mức độ'],
    '55':['phút trên đồng hồ','điểm'],
    '62':['công việc','làm việc'],
    '67':['vẫn','còn thêm'],
    '76':['ngày theo lịch','số thứ tự'],
    '78':['cùng với','và'],
    '91':['tên là','gọi'],
    '97':['mở','bật'],
    '104':['lượng từ đếm người trong gia đình','ngụm'],
    '105':['tệ','miếng'],
    '108':['báo tình hình đã đổi','báo việc đã thực hiện'],
    '121':['không sao','không vướng việc'],
    '122':['không có','chưa từng'],
    '175':['ở trên','lên'],
    '180':['ít','thiếu'],
    '220':['câu hỏi','vấn đề'],
    '226':['xuống','dưới'],
    '233':['muốn','nghĩ'],
    '252':['muốn lấy','sẽ'],
    '263':['có, sở hữu','có, hiện diện'],
    '266':['một số','hơi'],
    '270':['lại, một lần nữa','rồi làm tiếp'],
    '272':['ở','đang'],
    '273':['sớm','chào buổi sáng'],
    '278':['tìm','thối tiền'],
    '298':['đi bằng xe','ngồi'],
    '304':['lớp học','ca làm'],
    '307':['túi','gói, bọc lại'],
    '327':['chơi bóng','gọi điện (trong 打电话)'],
    '345':['cùng với','đi theo'],
    '347':['qua (đường)','đón (sinh nhật)'],
    '352':['hay (hỏi chọn)','vẫn nên (gợi ý)'],
    '359':['vẽ','bức tranh'],
    '360':['hỏng','xấu'],
    '376':['liền, ngay sau đó','chỉ cần … là'],
    '384':['nhanh','sắp'],
    '389':['cách một nơi','cách một thời điểm'],
    '391':['tòa nhà','tầng'],
    '421':['quả bóng','bóng, môn chơi bóng'],
    '422':['bảo ai làm','cho phép'],
    '437':['tặng','đưa đi, tiễn'],
    '448':['làm xong','hết'],
    '474':['nghĩa của chữ','ý của người nói'],
    '485':['vận động','môn thể thao'],
    '495':['đi khỏi','đi bộ']
  };
  const key=id=>'exam-vocab:'+id;
  const rows=window.HAN_EXAM_VOCAB_ROWS.map(([id,han,py,traditional,theme,meaning,han1,vn1,han2,vn2])=>{
    const extension=id.endsWith('-extra');
    return {
      id,han,py,traditional:traditional.split('/').filter(Boolean),theme,meaning,extension,
      level:extension||Number(id)>300?2:1,
      frames:[{han:han1,vn:vn1},{han:han2,vn:vn2}].map((f,i)=>({
        ...f,meaning:contextualMeanings[id]?.[i]||meaning
      }))
    };
  });
  const byId=new Map(rows.map(w=>[w.id,w]));
  const confusions=new Map();
  for(const [ids,note,canTest] of window.HAN_EXAM_CONFUSIONS){
    for(const id of ids){
      const notes=confusions.get(id)||[];
      notes.push({ids,note,canTest:canTest===true});
      confusions.set(id,notes);
    }
  }

  const scope=level=>level==='1'||level==='2'?rows.filter(w=>w.level===Number(level)):rows;
  const fold=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').trim();
  const match=(w,query)=>{
    const text=fold(query);
    const sounds=fold(w.py).replace(/[\s’'\-]/g,'');
    const typed=fold(E.numberedToMarked(query)).replace(/[\s’'\-]/g,'');
    return !text||w.han.includes(query)||w.traditional.some(s=>s.includes(query))
      ||fold(w.meaning).includes(text)||typed&&sounds.includes(typed);
  };
  const full=(word,frame)=>frame.han.replace('＿',word.han);

  function progress(knowledge,entries){
    const seen=new Set();
    const mistakes=new Map();
    const latest=new Map();
    const keys=new Map(entries.map(w=>[key(w.id),w.id]));
    for(const event of knowledge.events||[]){
      if(event.kind!=='attempt'||typeof event.context!=='string'||!event.context.startsWith('exam-vocab:'))continue;
      const id=keys.get(event.targets?.[0]);
      if(!id||event.at<(latest.get(id)?.at||0))continue;
      const [ ,kind,frame]=event.context.split(':');
      latest.set(id,{at:event.at,ok:event.ok,kind,frame:Number(frame)});
    }
    for(const w of entries){
      const facets=Object.values(knowledge.nodes?.[key(w.id)]?.facets||{});
      const last=latest.get(w.id);
      if(last||facets.some(f=>f.last>0))seen.add(w.id);
      if(last&&!last.ok)mistakes.set(w.id,last);
    }
    return {seen,mistakes,latest};
  }

  function mixLevels(entries){
    const first=entries.filter(w=>w.level===1), second=entries.filter(w=>w.level===2);
    const order=[];
    let a=0,b=0;
    while(a<first.length||b<second.length){
      if(a<first.length&&(b>=second.length||order.length%5<3))order.push(first[a++]);
      else order.push(second[b++]);
    }
    return order;
  }

  const sizes=[5,10,20,50];
  const directions={forward:'Hán → Việt',reverse:'Việt → Hán',mixed:'Trộn cả hai'};
  function plan(entries,mode,state,seed=Date.now(),size=5,direction='forward'){
    const pending=entries.filter(w=>state.mistakes.has(w.id))
      .sort((a,b)=>state.mistakes.get(a.id).at-state.mistakes.get(b.id).at);
    const repeat=w=>{
      const previous=state.mistakes.get(w.id);
      return {id:w.id,kind:'cloze',frame:previous?.frame===0?1:0};
    };
    if(mode==='repair')return pending.slice(0,12).map(repeat);
    if(mode==='quick'){
      if(!sizes.includes(size))size=5;
      const pool=shuffle(entries,seed);
      const fresh=mixLevels(pool.filter(w=>!state.seen.has(w.id)));
      const review=pool.filter(w=>state.seen.has(w.id)&&!state.mistakes.has(w.id))
        .sort((a,b)=>(state.latest.get(a.id)?.at||0)-(state.latest.get(b.id)?.at||0));
      const mistakes=size/5;
      const selected=[...pending.slice(0,mistakes),...fresh,...pending.slice(mistakes),...review].slice(0,size);
      // Each pair contains both directions in a randomly chosen order.
      // Keep the kind on each item for interrupted rounds and mistake review.
      let reverse=direction==='reverse';
      return shuffle(selected,seed+771).map((w,i)=>{
        if(direction==='mixed'){
          reverse=i%2?!reverse:((Math.imul((seed+i)>>>0,2654435761)>>>16)%2===1);
        }
        return {id:w.id,kind:reverse?'reverse':'quick',frame:state.latest.get(w.id)?.frame===0?1:0};
      });
    }
    const selected=mode==='contrast'?entries.filter(w=>confusions.has(w.id)):entries;
    const repairs=mode==='contrast'?[]:pending.slice(0,3);
    const reserved=new Set(repairs.map(w=>w.id));
    const sorted=selected.filter(w=>!reserved.has(w.id)).sort((a,b)=>{
      const coverage=Number(state.seen.has(a.id))-Number(state.seen.has(b.id));
      const recent=(state.latest.get(a.id)?.at||0)-(state.latest.get(b.id)?.at||0);
      const priority=mode==='contrast'?(contrastOrder.get(a.id)??999)-(contrastOrder.get(b.id)??999):0;
      return coverage||recent||priority||Number(confusions.has(b.id))-Number(confusions.has(a.id));
    });
    // Fresh terms keep priority even when one of the two bands already has a review history.
    const order=mode==='contrast'?sorted:[
      ...mixLevels(sorted.filter(w=>!state.seen.has(w.id))),
      ...mixLevels(sorted.filter(w=>state.seen.has(w.id)))
    ];
    const result=order.slice(0,12-repairs.length).map((w,i)=>({
      id:w.id,
      kind:mode==='contrast'?'cloze':roundKinds[i],
      frame:state.latest.get(w.id)?.frame===0?1:0
    }));
    return [...result,...repairs.map(repeat)];
  }

  function shuffle(items,seed){
    const result=[...items];
    let value=seed>>>0;
    for(let i=result.length-1;i>0;i--){
      value=(Math.imul(value,1664525)+1013904223)>>>0;
      const j=value%(i+1);
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }

  const retry=p=>({id:p.id,kind:'cloze',frame:p.frame===0?1:0,retry:true});
  const soundKeys=w=>w.py.split('/').map(p=>E.pyKey(p));

  // Avoid asking learners to distinguish overlapping Vietnamese translations.
  const overlaps=[
    '1 225','4 301','13 122','15 311','20 22 346','29 106 167','34 189','39 174','42 43 99 179 247 249',
    '47 85','50 125','51 339','54 79 206 285 71-extra','57 385','67 352','68 235 461','69 290','73 158',
    '75 480','76 172 207','78 345','80 356','82 102 145 382','88 101','97 329','104 60 404 454',
    '105 268','110 390','120 121','133 134','137 139 140','146 150 156','163 419','175 426','178 275',
    '185 186 431','187 432','194 195','196 197','212 213 447','220 442','226 459','230 267','233 252 455',
    '239 256 258 264 265 266','243 492','244 245','257 471','272 286 491 294','280 282 283',
    '305 306','330 331','373 413','380 381','384 386','414 415','477 478','481 482','495 496','499 500'
  ].map(ids=>new Set(ids.split(' ')));
  // A Vietnamese clue must not include a spelling or pronunciation hint.
  const reverseGloss={
    '206':'quá, rất','244':'Chủ nhật','245':'Chủ nhật','287':'lượng từ đếm một số con vật',
    '332':'trợ từ nối cách thức với hành động','333':'trợ từ dẫn lời nhận xét sau động từ',
    '351':'đã từng','367':'dạy','490':'trợ từ chỉ trạng thái đang tiếp diễn'
  };
  function reversePrompt(word,frame){
    const prompt=reverseGloss[word.id]||frame.meaning.replace(/\s*\([^()]*\p{Script=Han}[^()]*\)/gu,'');
    const hint=frame.vn.replace('“学校”','Trong tiếng Trung, “trường học”');
    return {prompt,hint};
  }
  // Check the Chinese forms as well as the IDs: a distractor can be a
  // valid translation through another sense of the same written word.
  const reversePeers=[
    ...overlaps.map(group=>Array.from(group,id=>byId.get(id).han)),
    ...['给 让 送 帮 帮忙','打 打电话 电话','点 小时 时间','分 分钟','二 两','年 岁','班 课 教室',
      '学 学习 读书 上学 上课','上班 工作','孩子 儿子 女儿 小孩儿','名字 姓名','生病 病','字 汉字',
      '小朋友 小孩儿 孩子 男孩儿 女孩儿','女儿 女孩儿','儿子 男孩儿','家 家人','东西 事 事情',
      '几 些 一些 有些','半 一半','上 上来 上去','下 下来 下去','回 回去 回来','去 走','出 出去 出来 出门',
      '进 进去 进来','来 过来 到','快 快要 要','也 还','想 觉得','吃 饭','说 说话 告诉',
      '爱 爱好 喜欢','有意思 好玩儿 好听','休息 睡觉 睡','时候 时间 时 点','车 车站','没关系 没事 不客气',
      '人 位 名 个','的 地 得','非常 好 太 很 真 那么 这么','对 不错 好','才 就 只','一会儿 一下 一点儿',
      '不要 不 别','好看 漂亮 好','那 那个 那些 那边 那里 那儿','这 这个 这些 这边 这里 这儿',
      '哪 哪个 哪些 哪里 哪儿','那样 那么 这样 这么','大 高','开 打开 开始','多 几 多少','问 请问',
      '学校 大学 小学 中学 高中','以后 后 后面','跟 和 一起','等 一会儿','比 离','到 在','了 已经 过',
      '看 读 看见','站 车站','会 能 可以 可能 要','题 问题 事','午饭 饭 晚饭 早饭','茶 红茶 绿茶 奶茶',
      '玩 玩儿 好玩儿','票 门票 机票','疼 病','几 一些 些','想 要 可能','在 住','走 走路 去',
      '门 门口','听 听见','不 没有 没事','元 钱 块','外 外面 外边 外国'].map(line=>line.split(' '))
  ].map(forms=>new Set(forms));
  function makeChoices(word,frame,frameIndex,kind,entries,seed){
    const answerLabel=w=>kind==='meaning'||kind==='quick'?(w.id===word.id?frame.meaning:w.meaning):w.han;
    const candidates=shuffle(entries,seed);
    const related=confusions.get(word.id)||[];
    const clearPeers=new Set(related.filter(g=>g.canTest).flatMap(g=>g.ids));
    const excluded=new Set(related.filter(g=>!g.canTest).flatMap(g=>g.ids));
    const directPeers=new Set(kind==='cloze'?contrastChoices[word.id+':'+frameIndex]||[]:[]);
    const chosen=[word];
    const labels=new Set([answerLabel(word)]);
    const sounds=new Set(soundKeys(word));
    const ordered=[
      ...candidates.filter(w=>directPeers.has(w.id)),
      ...candidates.filter(w=>clearPeers.has(w.id)),
      ...candidates.filter(w=>w.theme===word.theme),
      ...candidates
    ];
    for(const candidate of ordered){
      const label=answerLabel(candidate);
      if(labels.has(label)||candidate.han===word.han)continue;
      if(kind==='quick'&&chosen.some(w=>w.han===candidate.han||
        overlaps.some(group=>group.has(w.id)&&group.has(candidate.id))))continue;
      if(kind==='reverse'&&chosen.some(w=>w.meaning===candidate.meaning||
        reversePeers.some(group=>group.has(w.han)&&group.has(candidate.han))))continue;
      if(kind==='listen'&&soundKeys(candidate).some(sound=>sounds.has(sound)))continue;
      if(kind==='cloze'&&!clearPeers.has(candidate.id)&&!directPeers.has(candidate.id)&&excluded.has(candidate.id))continue;
      if(kind==='cloze'&&(candidate.han.includes(word.han)||word.han.includes(candidate.han)))continue;
      chosen.push(candidate);
      labels.add(label);
      soundKeys(candidate).forEach(sound=>sounds.add(sound));
      if(chosen.length===4)break;
    }
    return shuffle(chosen,seed+21963).map(w=>({value:w.id,label:answerLabel(w)}));
  }

  function question(item,entries,seed){
    const word=byId.get(item.id);
    const frame=word.frames[item.frame];
    return {
      ...item,word,frame,sentence:full(word,frame),
      ...(item.kind==='reverse'?reversePrompt(word,frame):{}),
      choices:item.kind==='han'||item.kind==='pinyin'?[]:makeChoices(word,frame,item.frame,item.kind,entries,seed)
    };
  }

  function grade(q,input){
    if(!input.trim())return {ok:false,reason:'empty'};
    if(q.kind==='pinyin')return E.readingAnswer(input,q.word.py);
    if(q.kind==='han'){
      const han=E.hanKey(input);
      const ok=[q.word.han,...q.word.traditional].includes(han);
      return {ok,reason:ok?'exact':'form'};
    }
    const ok=input===q.id;
    return {ok,reason:ok?'exact':'choice'};
  }

  function event(item,ok,input,helped){
    const facet={quick:'meaning',reverse:'form',cloze:'meaning',meaning:'meaning',han:'form',pinyin:'sound',listen:'listening'}[item.kind];
    return {
      kind:'attempt',facet,mode:item.kind==='listen'?'listen':'mixed',
      item:key(item.id)+':'+item.kind+':'+item.frame,targets:[key(item.id)],
      context:'exam-vocab:'+item.kind+':'+item.frame,ok,input,helped
    };
  }

  // Knowledge drafts are capped at 5,000 characters. Save only choice IDs
  // for long quizzes and reconstruct the grades on resume.
  function serialize(round){
    if(round.mode!=='quick'||round.base<=5)return JSON.stringify(round);
    const {answers,...rest}=round;
    return JSON.stringify({...rest,picks:answers.map(a=>a.input)});
  }

  function restore(text,entries,mode){
    if(!text)return null;
    try{
      const round=JSON.parse(text);
      const hasId=new Set(entries.map(w=>w.id));
      if(mode==='quick'&&Array.isArray(round.picks)){
        if(round.picks.length>50||round.picks.some(id=>!hasId.has(id)))return null;
        round.answers=round.picks.map((input,i)=>({input,...grade(round.items[i],input)}));
        delete round.picks;
      }
      if(round.mode!==mode||!Number.isSafeInteger(round.seed)||!Array.isArray(round.items)
        ||round.items.length<1||round.items.length>(mode==='quick'?50:24)||!Number.isInteger(round.base)
        ||round.base<1||round.base>(mode==='quick'?50:12)||round.base>round.items.length
        ||!Number.isInteger(round.index)||round.index<0||round.index>=round.items.length
        ||!Array.isArray(round.answers)||round.answers.length<round.index||round.answers.length>round.index+1)return null;
      if(!round.items.every(p=>hasId.has(p?.id)&&kinds.includes(p.kind)&&(p.frame===0||p.frame===1)))return null;
      if(mode==='quick'&&(round.base!==round.items.length||round.items.some(p=>!['quick','reverse'].includes(p.kind))))return null;
      if(!round.answers.every(a=>typeof a?.input==='string'&&typeof a.ok==='boolean'&&typeof a.reason==='string'))return null;
      return round;
    }catch{
      return null;
    }
  }

  window.HAN_EXAM_VOCAB={themes,modes,sizes,directions,byId,confusions,key,scope,match,full,progress,plan,retry,question,grade,event,serialize,restore};
})();
