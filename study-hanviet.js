(() => {
  'use strict';

  const hanChars = text => text.match(/\p{Script=Han}/gu) || [];
  const cleanPinyin = text => text.toLowerCase().normalize('NFC').replace(/[\s'’·,.，。-]/gu,'');
  const unique = items => [...new Set(items.filter(Boolean))];
  let data, pending;

  function load() {
    pending ||= fetch('./study-hanviet.json?v=40').then(response => {
      if (!response.ok) throw new Error('Hán–Việt index unavailable');
      return response.json();
    }).then(index => {
      if (!index.entries || !index.variants) throw new Error('Invalid Hán–Việt index');
      data = index;
    }).catch(error => {
      pending = null;
      throw error;
    });
    return pending;
  }

  function groupedReadings(char,traditional) {
    const forms = traditional && traditional !== char
      ? [traditional] : unique([char,...(data.variants[char] || [])]);
    const readings = new Map();
    for (const form of forms) {
      for (const [py,hv,meaning] of data.entries[form] || []) {
        if (!readings.has(py)) readings.set(py,{py,hv:[],meanings:[]});
        const group = readings.get(py);
        if (hv) group.hv.push(...hv.split(' / '));
        if (meaning) group.meanings.push(meaning);
      }
    }
    return [...readings.values()];
  }

  function align(readings,pronunciation) {
    let paths = new Map([[0,[]]]);
    for (const records of readings) {
      const next = new Map();
      for (const [offset,path] of paths) {
        for (const entry of records) {
          if (entry.py && pronunciation.startsWith(entry.py,offset)) {
            next.set(offset + entry.py.length,[...path,entry]);
          }
        }
      }
      if (!next.size) return undefined;
      paths = next;
    }
    return paths.get(pronunciation.length);
  }

  function characters(text,pinyin='',traditional='') {
    if (!data) return [];
    const displayed = hanChars(text);
    const original = hanChars(traditional);
    const readings = displayed.map((char,i)=>groupedReadings(char,
      original.length === displayed.length ? original[i] : undefined));
    const aligned = pinyin.split('/').filter(Boolean).map(value=>align(readings,cleanPinyin(value))).filter(Boolean);
    return displayed.map((han,i) => {
      const options = aligned.length ? aligned.map(path=>path[i]) : readings[i];
      const specific = options.flatMap(value=>value.hv);
      const hv = unique(specific.length ? specific : readings[i].filter(value=>!value.py).flatMap(value=>value.hv));
      const py = unique(options.map(value=>value.py));
      const meanings = unique(options.flatMap(value=>value.meanings));
      return {han,hv:hv.join(' / '),py:py.length === 1 ? py[0] : '',
        meaning:py.length <= 1 ? meanings[0] || '' : ''};
    });
  }

  window.HAN_STUDY_HAN_VIET = {load,characters,get loaded(){return Boolean(data);}};
})();
