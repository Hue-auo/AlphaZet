/* Interactive parts shared by the website and the development report. Everything runs in this page; nothing is sent. */
const AP=(()=>{
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n==='class'?e.className=v:n.startsWith('on')?e[n]=v:n==='style'?e.style.cssText=v:e.setAttribute(n,v);e.append(...k.filter(x=>x!=null));return e};
const med=v=>{const s=[...v].sort((a,b)=>a-b),n=s.length;return n%2?s[n>>1]:(s[n/2-1]+s[n/2])/2};
const nice=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:0});
/* Nothing moves for readers who asked for less motion, and never on paper. */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches||/print/.test(location.hash)||!('IntersectionObserver' in window);
/* Calls fn(true/false) when e comes into view or leaves it: a little inside the window, not at its very edge. */
const watch=(e,fn)=>new IntersectionObserver(x=>fn(x[x.length-1].isIntersecting),{rootMargin:'0px 0px -22% 0px'}).observe(e);
/* Once, when e arrives (edge = how far inside the window) or has already been scrolled past. */
const seen=(e,fn,edge=22)=>{if(still)return fn();const o=new IntersectionObserver(x=>{const y=x[x.length-1];if(y.isIntersecting||y.boundingClientRect.bottom<0){o.disconnect();fn()}},{rootMargin:`0px 0px -${edge}% 0px`});o.observe(e)};
/* One measure: every run is a dot, the line is the median. Always starts at zero. */
function strip(m){
 const box=h('div',{class:'strip'}),top=(m.max||Math.max(...m.rows.flatMap(r=>r.v))*1.06),d=m.digits||0,tip=h('div',{class:'tip',hidden:''});
 for(const r of m.rows){const t=h('div',{class:'track'}),M=med(r.v),used=[];
  /* Equal or nearly equal runs are stacked, so that ten runs are ten visible dots. */
  r.v.forEach((v,i)=>{const near=used.filter(u=>Math.abs(u-v)/top<.012).length;used.push(v);const b=h('button',{class:'dot',style:`--i:${i};left:${v/top*100}%;transform:translateY(${(near%2?1:-1)*Math.ceil(near/2)*4.5}px)`,'aria-label':`${r.n}, run ${i+1}: ${nice(v,d)} ${m.unit}`});
   b.onpointerenter=b.onfocus=()=>{const q=b.getBoundingClientRect(),o=box.getBoundingClientRect();tip.textContent=`${r.n} · run ${i+1} · ${nice(v,d)} ${m.unit}`;tip.hidden=false;const w=tip.offsetWidth/2;tip.style.left=Math.max(w,Math.min(o.width-w,q.x+q.width/2-o.x))+'px';tip.style.top=q.y-o.y-2+'px'};b.onpointerleave=b.onblur=()=>tip.hidden=true;t.append(b)});
  t.append(h('i',{class:'med',style:`left:${M/top*100}%`}));
  box.append(h('div',{class:'row',style:`--c:${r.c}`},h('b',{},r.n),t,h('span',{class:'v'},nice(M,Number.isInteger(M)?d:Math.max(d,1)),h('small',{},' '+m.unit))))}
 box.append(h('div',{class:'axis'},h('span',{},'0'),h('span',{},nice(top/2,d)),h('span',{},nice(top,d)+' '+m.unit)),tip);return box}
function runs(m){const n=Math.max(...m.rows.map(r=>r.v.length)),t=h('table',{class:'runs'}),d=m.digits||0;t.append(h('tr',{},h('th',{},'Run'),...m.rows.map(r=>h('th',{},r.n))));
 for(let i=0;i<n;i++)t.append(h('tr',{},h('td',{},`Run ${i+1}`),...m.rows.map(r=>h('td',{},r.v[i]==null?'—':nice(r.v[i],d)))));
 t.append(h('tr',{},h('td',{},h('b',{},'Median')),...m.rows.map(r=>h('td',{},h('b',{},nice(med(r.v),Number.isInteger(med(r.v))?d:Math.max(d,1)))))));return h('div',{class:'scroll'},t)}
/* A set of measures with a switch above. */
function measures(root,list){root.classList.add('ap');if(!still){root.classList.add('wait');seen(root,()=>root.classList.replace('wait','go'))}let cur=0,open=false;const show=()=>{const m=list[cur];root.textContent='';
  if(list.length>1)root.append(h('div',{class:'seg'},...list.map((x,i)=>h('button',{'aria-pressed':i===cur,onclick:()=>{cur=i;show();root.querySelectorAll('.seg button')[i].focus()}},x.name))));
  root.append(h('div',{class:'card'},h('p',{class:'what'},h('b',{},m.title||m.name),h('em',{},m.better==='high'?'higher is better ↑':'lower is better ↓')),strip(m),h('p',{class:'note'},m.note||''),h('button',{class:'link','aria-expanded':open,onclick:()=>{open=!open;show()}},open?'Hide the data':`Show all ${m.rows[0].v.length} runs`),open?runs(m):null))};show()}
/* A recorded run of a workflow, played again. */
function workflow(root,W){root.classList.add('ap');
 const total=W.total_ms,who={claude:'Claude',antigravity:'Antigravity','qwen4-local':'Local Qwen4 35B'},model=c=>({haiku:'Haiku',sonnet:'Sonnet','gemini-helium-low':'Helium'}[c.model]||'')+(c.effort&&c.model?' · Low':'');
 const sec=ms=>(ms/1000).toFixed(1)+' s',ids=[...new Set(W.calls.map(c=>c.node))],N=ids.map(id=>({id,calls:W.calls.filter(c=>c.node===id)}));
 if(W.checks&&W.checks.length)N.push({id:'CHECK',check:true,calls:W.checks.map(c=>({from_ms:c.at_ms,to_ms:c.at_ms+Math.max(c.took_ms,1),ok:c.ok,prompt:'Run the Python written by the algorithm step: once when it is handed in, and again before it is passed on. The flow continues only if every assert passes; otherwise the error goes back to the same step.',output:c.ok?`Ran successfully in ${c.took_ms} ms.`:c.error}))});
 const NAME={PLAN:'Plan',ALGO:'Algorithms',UI:'Interface',CHECK:'Run check',FINAL:'Review and merge'},ST=[['1  Plan',['PLAN']],['2  Build in parallel',['ALGO','UI','CHECK']],['3  Review and merge',['FINAL']]];
 let at=still?total:0,sel=still?'FINAL':'PLAN',tab='output',play=0,vis=true,raf=0,follow=!still;const cards={},bars=[];
 const wf=h('div',{class:'wf'},...ST.map(([t,l])=>h('div',{class:'phase'},h('span',{},t),...l.filter(id=>N.some(n=>n.id===id)).map(id=>{const n=N.find(n=>n.id===id),c=n.calls[0];return cards[id]=h('button',{class:'node',onclick:()=>{sel=id;follow=false;draw()}},h('b',{},NAME[id]||id),h('i',{},n.check?'Runs the Python code':`${who[c.provider]||c.provider}${model(c)?' '+model(c):''}`),h('em',{}))}))));
 const slider=h('input',{type:'range',min:0,max:total,step:10,'aria-label':'Replay time'}),btn=h('button',{},'Replay'),clock=h('span',{}),lanes=h('div',{class:'lanes',style:`--h:${N.length*19}px`}),now=h('i',{class:'now'}),say=h('div',{class:'say'});
 N.sort((a,b)=>['PLAN','ALGO','UI','CHECK','FINAL'].indexOf(a.id)-['PLAN','ALGO','UI','CHECK','FINAL'].indexOf(b.id));N.forEach((n,i)=>lanes.append(h('span',{style:`top:${i*19-5}px`},NAME[n.id])));N.forEach((n,i)=>n.calls.forEach(c=>{const e=h('i',{class:'lane',title:`${NAME[n.id]} ${sec(c.to_ms-c.from_ms)}`,style:`top:${i*19+2}px;left:${c.from_ms/total*100}%`});bars.push([e,c]);lanes.append(e)}));lanes.append(now);
 const SPAN=Math.min(26000,Math.max(12000,total/5));let last=0;
 const loop=()=>{cancelAnimationFrame(raf);if(play&&vis){last=performance.now();raf=requestAnimationFrame(tick)}};
 const tick=t=>{at=Math.min(total,at+Math.max(0,t-last)*total/SPAN);last=t;if(at>=total)stop();draw(true);if(play&&vis)raf=requestAnimationFrame(tick)};
 const stop=()=>{play=0;btn.textContent='Replay'},start=()=>{if(at>=total)at=0;play=1;follow=true;tab='output';btn.textContent='Pause';loop()};
 btn.onclick=()=>play?stop():start();slider.oninput=()=>{stop();at=+slider.value;draw()};
 function draw(quick){
  if(play&&follow){const r=N.find(n=>!n.check&&n.calls.some(c=>at>=c.from_ms&&at<c.to_ms));if(r)sel=r.id}
  for(const n of N){const e=cards[n.id],on=n.calls.find(c=>at>=c.from_ms&&at<c.to_ms),d=n.calls.filter(c=>at>=c.to_ms),end=d.length===n.calls.length;if(!e)continue;const k='node'+(on?' run':end?' done':d.length?' part':'');if(e.className!==k)e.className=k;e.setAttribute('aria-pressed',n.id===sel);const T=n.calls.reduce((s,c)=>s+c.to_ms-c.from_ms,0);e.lastChild.textContent=on?`Working ${sec(at-on.from_ms)}`:end?`Done  ${n.check?n.calls.length+' checks':sec(T)}`:d.length?`Passed ${d.length}×`:'Waiting'}
  for(const[e,c]of bars){const w=Math.min(at,c.to_ms)-c.from_ms;e.style.opacity=w>0?1:0;e.style.width=w>0?`max(3px,${w/total*100}%)`:0}
  slider.value=at;now.style.left=at/total*100+'%';clock.textContent=`${sec(at)} / ${sec(total)}`;
  const n=N.find(n=>n.id===sel)||N[0],key=sel+tab;
  if(!quick||say.dataset.s!==key){say.dataset.s=key;say.replaceChildren(h('div',{class:'seg'},...[['output','answer'],['prompt','instructions']].map(([k,l])=>h('button',{'aria-pressed':k===tab,onclick:()=>{tab=k;follow=false;draw()}},`${NAME[n.id]}: ${l}`))),h('pre',{tabindex:0}))}
  /* While a step works, its answer grows with the time it really took; only the end of it is shown. */
  const pre=say.lastChild,out=[];let grow=false;
  n.calls.forEach((c,i)=>{if(at<c.from_ms)return;const t=c[tab]||'',part=tab==='output'&&at<c.to_ms;grow=grow||part;out.push((n.calls.length>1?`── Run ${i+1} (${sec(c.to_ms-c.from_ms)}) ──\n`:'')+(part?t.slice(0,Math.ceil(t.length*(at-c.from_ms)/(c.to_ms-c.from_ms))).slice(-1400)+'▍':t))});
  const was=pre.dataset.n;pre.dataset.n=grow?'grow':String(out.length);if(grow||was!==pre.dataset.n){pre.textContent=out.join('\n\n')||'This step has not started yet.';pre.scrollTop=grow?1e6:0}}
 const f=h('a',{class:'made',href:W.madeUrl||URL.createObjectURL(new Blob([W.made],{type:'text/html;charset=utf-8'})),target:'_blank',rel:'noopener'},'Open the finished page ↗');
 root.append(h('div',{class:'card'},wf,h('div',{class:'bar'},btn,slider,clock),lanes,say),h('p',{class:'note'},'Select a step to read what it received and answered. The run was in Chinese. The result is a working page about sorting, unedited; it opens in a new tab.'),f);draw();
 /* Plays when the reader gets here, waits while it is out of view. */
 if(!still){let first=true;watch(root.firstChild,v=>{vis=v;if(v&&first){first=false;start()}else loop()})}}
/* Which project notes a question finds. Same method as the program (BM25 word search); Chinese is matched in pairs of characters. */
function memory(root,M){root.classList.add('ap');
 const words=s=>{s=s.toLowerCase();const o=s.match(/[a-z0-9_.-]{2,}/g)||[];for(const p of s.match(/[\u4e00-\u9fff]+/g)||[])for(let i=0;i+1<p.length||(i===0&&p.length===1);i++)o.push(p.slice(i,i+2));return o.map(w=>w.replace(/^[.-]+|[.-]+$/g,'')).filter(w=>w&&!STOP.has(w))},STOP=new Set('the and to of in is it do does how what why when where which with for my on an be can not this that are was use from its by after'.split(' '));
 const D=M.notes.map(([a,b])=>({a,b,w:words(a+' '+b)})),avg=D.reduce((s,d)=>s+d.w.length,0)/D.length,df={};D.forEach(d=>new Set(d.w).forEach(w=>df[w]=(df[w]||0)+1));
 const find=q=>{const Q=[...new Set(words(q))];return D.map(d=>{let s=0;const hit=[];for(const w of Q){const f=d.w.filter(x=>x===w).length;if(!f)continue;hit.push(w);s+=Math.log(1+(D.length-df[w]+.5)/(df[w]+.5))*f*2.2/(f+1.2*(.25+.75*d.w.length/avg))}return{d,s,hit}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,4)};
 const mark=(t,hit)=>{const o=h('span'),l=t.toLowerCase(),on=new Uint8Array(t.length);for(const w of hit)for(let i=l.indexOf(w);i>=0;i=l.indexOf(w,i+1))on.fill(1,i,i+w.length);for(let i=0;i<t.length;){let j=i;while(j<t.length&&on[j]===on[i])j++;o.append(on[i]?h('mark',{},t.slice(i,j)):t.slice(i,j));i=j}return[...o.childNodes]};
 const out=h('div',{'aria-live':'polite'}),ask=h('input',{class:'ask',placeholder:'Type a question, such as: why does the terminal use memory','aria-label':'Ask the project memory'});
 const go=()=>{const r=find(ask.value);out.replaceChildren(...(r.length?r.map(x=>h('div',{class:'hit'},h('div',{},h('b',{},...mark(x.d.a,x.hit)),h('span',{},...mark(x.d.b,x.hit))),h('div',{class:'m',title:`Relevance ${x.s.toFixed(1)}`,style:`--w:${x.s/r[0].s*100}%`}))):[h('p',{class:'note'},ask.value.trim()?'No related note. Nothing is added for the AI in this case.':'Pick a question above, or type your own.')]))};
 let typed=0;ask.onfocus=()=>{clearTimeout(typed)};ask.oninput=go;root.append(h('div',{class:'card'},ask,h('div',{class:'chips'},...M.ask.slice(0,6).map(q=>h('button',{onclick:()=>{clearTimeout(typed);ask.value=q;go()}},q))),out));if(still){ask.value=M.ask[0];return go()}
 go();seen(root,()=>{const q=[...M.ask[0]];const next=()=>{if(!q.length)return;ask.value+=q.shift();go();typed=setTimeout(next,110)};next()})}
return{measures,workflow,memory,med,h,still,seen,watch}})();
