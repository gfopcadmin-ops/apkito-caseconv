(function(){
  const L = CFG.labels || {};
  const m = boot();
  const modes = [['upper',L.upper||'ABC'],['lower',L.lower||'abc'],['title',L.title||'Title'],['sentence',L.sentence||'Sentence'],['camel',L.camel||'camelCase'],['pascal',L.pascal||'PascalCase'],['snake',L.snake||'snake_case'],['kebab',L.kebab||'kebab-case']];
  m.innerHTML = `<div class="card">
    <div class="field"><label>${esc(L.input||'')}</label><textarea id="in" placeholder="${esc(L.ph||'')}" style="min-height:100px"></textarea></div>
    <div class="grid2">${modes.map((x,i)=>`<button class="chip ${i===2?'on':''}" data-v="${x[0]}">${esc(x[1])}</button>`).join('')}</div>
  </div>
  <div class="card">
    <div class="field"><label>${esc(L.output||'')}</label><textarea id="out" style="min-height:100px" readonly></textarea></div>
    <div class="row"><button class="btn ghost" id="cp">${esc(T('copy'))}</button><button class="btn grad" id="clr">${esc(T('reset'))}</button></div>
  </div>`;
  const words = s => s.trim() ? s.trim().split(/\s+/) : [];
  const cap = w => w ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  function convert(mode){
    const s = $('#in').value;
    let r = s;
    if(mode === 'upper') r = s.toUpperCase();
    else if(mode === 'lower') r = s.toLowerCase();
    else if(mode === 'title') r = s.toLowerCase().replace(/(^|[\s\-–—/(]+)(\p{L})/gu, (m,a,b)=>a+b.toUpperCase());
    else if(mode === 'sentence') r = s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (m,a,b)=>a+b.toUpperCase());
    else if(mode === 'camel') { const w = s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/); r = w.map((x,i)=> i ? cap(x) : x).join(''); }
    else if(mode === 'pascal') { const w = s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/); r = w.map(cap).join(''); }
    else if(mode === 'snake') r = s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'_').replace(/^_+|_+$/g,'');
    else if(mode === 'kebab') r = s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'');
    $('#out').value = r;
  }
  let cur = 'title';
  $$('.chip').forEach(b => b.onclick = function(){ $$('.chip').forEach(x=>x.classList.remove('on')); b.classList.add('on'); cur = b.dataset.v; convert(cur); });
  $('#in').addEventListener('input', ()=>convert(cur));
  $('#clr').onclick = () => { $('#in').value=''; $('#out').value=''; };
  $('#cp').onclick = () => { if($('#out').value) copyText($('#out').value); };
  if(isDemo() && CFG.demoText){ $('#in').value = CFG.demoText; convert(cur); }
})();
