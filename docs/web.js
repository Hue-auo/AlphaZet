/* The pages of the website. Texts stand here in both languages: T(English, Chinese). */
const $=s=>document.querySelector(s),{h,still,seen}=AP,zh=document.documentElement.lang.startsWith('zh'),T=(e,z)=>zh?z:e,on=(s,f)=>{const e=$(s);if(e)f(e)};
/* A row of tabs that arrow keys can walk through. */
function tabs(list,items,label,pick){const B=items.map((x,i)=>{const b=h('button',{role:'tab',type:'button',onclick:()=>go(i)},...[label(x,i)].flat());b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+items.length)%items.length;go(n);B[n].focus()}};return b});
 const go=i=>{B.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});pick(items[i],i)};list.replaceChildren(...B);go(0);return go}
/* Fallback order: press a button and the next one goes on with the same work. */
on('#route',root=>{const L=[['Claude Code',T('Subscription','訂閱')],['Codex',T('Subscription','訂閱')],['OpenRouter',T('API key','API 金鑰')],['Qwen 3.5 9B',T('This PC','這台電腦')]];let out=0;
 const draw=()=>{root.className='route';root.replaceChildren(h('div',{class:'talk'},h('p',{class:'me'},T('Add tests for the parser and fix what fails.','為剖析器補上測試，並修正失敗的項目。')),...L.slice(0,out+1).map(([n],i)=>h('p',{class:'ai'+(i<out?' gone':'')},h('b',{},n),i<out?T('Quota used up. The work so far was passed on.','額度用完，已將目前進度交給下一個。'):i?T('Took over and is working.','已接手，處理中。'):T('Working.','處理中。')))),
  h('ol',{},...L.map(([n,k],i)=>h('li',{class:i<out?'gone':i===out?'now':''},h('i',{},i+1),h('span',{},h('b',{},n),h('small',{},k)),i===out&&i<L.length-1?h('button',{type:'button',class:'pill',onclick:()=>{out++;draw();root.querySelector('li.now button,.again')?.focus()}},T('Quota used up','額度用完')):h('em',{},i<out?T('Paused','暫停使用'):i===out?T('Working','處理中'):T('Ready','待命')))),
  out?h('button',{type:'button',class:'again',onclick:()=>{out=0;draw()}},T('Start again','重新開始')):null))};draw()});
/* The recorded run of a part. */
on('#real',root=>{const R=DATA.real[zh?'zh':'en'],body=h('div',{class:'rbody'}),list=h('div',{class:'steps',role:'tablist','aria-label':T('Steps','步驟')});root.className='guide';root.append(list,h('div',{class:'stage auto'},body));
 const S=[[T('Request','需求'),T('A few sentences in the chat.','在對話中說明需求。'),()=>h('p',{class:'say'},R.ask)],
  [T('Script','腳本'),T('The AI writes it with named dimensions.','AI 撰寫腳本，尺寸皆有名稱。'),()=>h('pre',{},R.script)],
  [T('Run','執行'),T('OpenSCAD reports whether the solid is closed.','OpenSCAD 回報實體是否封閉。'),()=>h('pre',{},R.log)],
  [T('Result','成品'),T('The measured size is compared with the request.','量測成品尺寸，與需求核對。'),()=>h('figure',{},h('img',{src:'img/part.webp',alt:T('Flange made by OpenSCAD','OpenSCAD 製作的法蘭座')}),h('figcaption',{},'part.stl · 60 × 60 × 26 mm'))]];
 tabs(list,S,(x,i)=>[h('b',{},`${i+1}  ${x[0]}`),h('span',{},x[1])],x=>body.replaceChildren(x[2]()))});
/* Directory of connected programs. */
on('#dir',root=>{let field='',q='';const F=CAT.filter(p=>p.tools.length),name=p=>zh?p.zh:p.en,input=h('input',{type:'search',placeholder:T('Search, for example KiCad','搜尋，例如 KiCad'),'aria-label':T('Search programs','搜尋軟體'),oninput:()=>{q=input.value.trim().toLowerCase();draw()}}),chips=h('div',{class:'chips'}),only=h('label',{},h('input',{type:'checkbox',onchange:e=>{only.on=e.target.checked;draw()}}),T(' Run by us',' 僅顯示實際執行過')),list=h('div',{class:'plist'}),n=h('p',{class:'cap','aria-live':'polite'});root.className='dir';root.append(h('div',{class:'find'},input,only),chips,list,n);
 const draw=()=>{chips.replaceChildren(...[['',T('All','全部')],...F.map(p=>[p.id,name(p)])].map(([id,t])=>h('button',{type:'button','aria-pressed':field===id,onclick:()=>{field=id;draw()}},t)));
  const X=F.filter(p=>!field||p.id===field).flatMap(p=>p.tools.map(t=>({...t,f:name(p)}))).filter(t=>(!q||t.n.toLowerCase().includes(q))&&(!only.on||t.ok)).sort((a,b)=>!!b.ok-!!a.ok||a.n.localeCompare(b.n));
  list.replaceChildren(...X.map(t=>h('div',{class:t.ok?'ok':''},h('b',{},t.n),h('span',{},t.f),t.ok?h('em',{},T('Run by us','實際執行過')):null)));n.textContent=X.length?T(`${X.length} programs`,`${X.length} 套軟體`):T('Not in the list yet. A pack can add it.','目前沒有收錄，可用套件加入。')};draw()});
/* What a result can become. The requests are the ones in the packs. */
on('#next-demo',root=>{const K=[['picture',T('A picture','圖片')],['model',T('A 3D model','3D 模型')],['layers',T('A layered PSD','分層 PSD')]],FILE={picture:'picture.png',model:'part.glb',layers:'character.psd'},list=h('div',{class:'seg4',role:'tablist','aria-label':T('What you have','您手上的檔案')}),cards=h('div',{class:'ncards'}),say=h('div',{class:'nsay'});root.append(list,cards,say);
 tabs(list,K,x=>x[1],([k])=>{const N=NEXT.filter(n=>n.from.includes(k));const show=i=>{[...cards.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));say.replaceChildren(h('small',{},T('Prepared request','準備好的內容')),h('p',{},(zh?N[i].ask_zh:N[i].ask_en).replace('{file}',FILE[k]).trim().replace(/[，,]$/,'…')))};cards.replaceChildren(...N.map((n,i)=>h('button',{type:'button',onclick:()=>show(i)},zh?n.zh:n.en)));show(0)})});
/* Packs with a demo, then all of them. */
on('.pack',root=>{const P=[['media',T('Media','影音'),T('Pictures, videos, music and speech from one sentence.','用一句話生成圖片、影片、音樂與語音。'),[T('Models on your PC, or cloud services with your key','本機模型，或使用自己的雲端金鑰'),T('Repaint, enlarge, references and scenes','局部重繪、放大、參考素材與分鏡'),T('Results lead to a next step','成品可接續下一步')]],
 ['eng',T('Connected software','軟體串接'),T('The AI works with the programs you installed.','AI 操作您已安裝的專業軟體。'),[T('Eight fields, each its own pack','八個領域，各自安裝'),T('Errors go back to be corrected','錯誤自動交回修正'),T('Scripts, records and results stay in the project','腳本、紀錄與結果存放於專案')]],
 ['plus','Ai Plus',T('Arrange work as a diagram and understand a project.','以流程圖安排工作，並看懂整個專案。'),[T('Diagram and text stay in step','流程圖與文字同步'),T('Conditions, schedule and resuming','條件、排程與從中斷處繼續'),T('Code map in three levels','三層的程式碼地圖')]],
 ['local',T('Local models','本機模型'),T('Run models on your own PC, also offline.','在自己的電腦執行模型，可離線使用。'),[T('Search and download inside the program','在程式內搜尋並下載'),T('Recommended for your graphics card','依您的顯示卡推薦'),T('Removing the pack removes its models','移除套件時一併移除模型')]],
 ['ssh',T('Remote hosts','遠端主機'),T('Work on a server as if it were your own PC.','在伺服器上工作，操作如同本機。'),[T('Files, terminal and transfers','檔案、終端機與傳輸'),T('Processor, memory, disk and graphics card','處理器、記憶體、磁碟與顯示卡狀態'),T('Nothing to install on the host','主機不需安裝程式')]],
 ['cli','AI CLI',T('All command line AIs in one place.','在一處管理所有命令列 AI。'),[T('Version, sign-in and updates','版本、登入與更新'),T('Your own plans and accounts','使用您自己的方案與帳號')]]];
 const f=root.querySelector('iframe'),a=root.querySelector('.about');let near=false,cur=P[0];const load=()=>{f.src=`tour.html?demo=${cur[0]}&lang=${zh?'zh':'en'}`};
 tabs($('.seg4'),P,x=>x[1],x=>{cur=x;a.replaceChildren(h('h3',{},x[1]),h('p',{},x[2]),h('ul',{},...x[3].map(t=>h('li',{},t))));if(near)load()});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){near=true;o.disconnect();load()}},{rootMargin:'500px'}).observe(f)});
on('#packs',root=>{root.className='plist big';root.append(...CAT.map(p=>h('div',{},h('b',{},(zh?p.zh:p.en).replace(/^AlphaZet /,'')),h('span',{},zh?p.dzh:p.den),p.tools.length?h('em',{},T(`${p.tools.length} programs`,`${p.tools.length} 套軟體`)):null)))});
/* Recorded run and measurements. */
on('#ap-flow',e=>AP.workflow(e,DATA.flow));for(const k of['speed','code','mem'])on('#ap-'+k,e=>AP.measures(e,DATA[k]));
/* Write, run, read the error on its line, fix it, run again. */
on('#ide-demo',root=>{const k=(c,t)=>h('span',{class:c},t),V=T('count','數量'),MSG=T("main.c(3): error C2059: syntax error: ';'","main.c(3): error C2059: 語法錯誤: ';'"),RUN=T('▷ [Run] main.c','▷ [執行] main.c'),OK=T('── finished (exit code 0) ──','── 程式正常結束 (exit code 0) ──'),BAD=T('── failed (exit code 2) ──','── 程式發生錯誤 (exit code 2) ──'),SHOW=T('count: 3','數量：3');
 const CODE=[[k('k','#include '),k('s','<stdio.h>')],[k('t','int '),k('f','main'),'(',k('t','void'),') {'],['    ',k('t','int '),V+' = ',h('b',{class:'fix'}),';'],['    ',k('f','printf'),'(',k('s',T('"count: %d\\n"','"數量：%d\\n"')),', '+V+');'],['    ',k('k','return '),k('n','0'),';'],['}']];
 const run=h('button',{class:'run',type:'button','aria-label':T('Run the demo','執行示範'),onclick:()=>play()},'▷'),ed=h('div',{class:'ed'},...CODE.map((l,i)=>h('div',{class:'ln'},h('i',{},i+1),h('code',{},...l)))),out=h('div',{class:'out'}),tab=h('span',{},T('Problems','問題')),badge=h('em',{hidden:''},'1');tab.append(badge);
 root.append(h('div',{class:'ide',role:'group','aria-label':T('A C program is run, the error is marked on line 3 and corrected','執行 C 程式，錯誤標在第 3 行，修正後再執行')},h('div',{class:'tabs'},h('span',{class:'on'},'main.c'),run),ed,h('div',{class:'ptabs'},tab,h('span',{class:'on'},T('Terminal','終端機'))),out),h('p',{class:'act'},h('button',{class:'pill',type:'button',onclick:()=>play()},T('Watch again','再看一次'))));
 const L=[...ed.children],fix=root.querySelector('.fix'),bad=L[2];let id=0;const say=(t,c='')=>out.append(h('div',{class:c},t)),END=()=>{L.forEach(l=>l.classList.add('in'));fix.textContent='3';out.textContent='';say(RUN,'dim');say(SHOW,'ok');say(OK,'dim')};
 async function play(){const me=++id,wait=ms=>new Promise((ok,no)=>setTimeout(()=>me===id?ok():no(),ms));if(still)return END();
  try{L.forEach(l=>l.classList.remove('in'));bad.classList.remove('bad','edit');badge.hidden=true;fix.textContent='';out.textContent='';for(const l of L){await wait(260);l.classList.add('in')}
   await wait(700);run.classList.add('hit');await wait(260);run.classList.remove('hit');say(RUN,'dim');await wait(900);say(MSG,'err');bad.classList.add('bad');badge.hidden=false;await wait(350);say(BAD,'dim');
   await wait(1900);bad.classList.add('edit');await wait(800);fix.textContent='3';await wait(900);bad.classList.remove('edit');run.classList.add('hit');await wait(260);run.classList.remove('hit');
   out.textContent='';say(RUN,'dim');await wait(800);bad.classList.remove('bad');badge.hidden=true;say(SHOW,'ok');await wait(350);say(OK,'dim')}catch{}}
 still?END():seen(root,play)});
/* Going back to an earlier character while composing. */
on('.imebox',box=>{const d=$('.doc');let t=[];const F=[['我想寫',4,null],['我想寫城',4,null],['我想寫城市',5,null],['我想寫城市',4,null],['我想寫城市',3,null],['我想寫城市',3,['城市','程式','成事']],['我想寫程式',5,null],['我想寫程式',-1,null]];
 const draw=([s,c,p])=>{const parts=[];[...s].forEach((ch,i)=>{if(i===c)parts.push(h('u'));parts.push(c<0||i<3?ch:h('i',{class:p&&i>=3?'on':''},ch))});if(c>=s.length||c<0)parts.push(h('u'));if(p)parts.push(h('div',{class:'pick',style:'left:3em'},...p.map((x,i)=>h('span',{class:i===1?'on':''},`${i+1} ${x}`))));d.replaceChildren(...parts)};
 const play=()=>{t.forEach(clearTimeout);t=[];if(still)return draw(F[5]);let at=0;F.forEach((f,i)=>{t.push(setTimeout(()=>draw(f),at));at+=[500,500,900,500,700,1700,1100,0][i]})};
 $('.imetalk button').onclick=play;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){play();o.disconnect()}},{threshold:.6}).observe(box)});
/* A greeting for the first two weeks of the year. */
on('.newyear',e=>{const d=new Date();e.hidden=!(d.getFullYear()===2027&&d.getMonth()===0&&d.getDate()<15)});
/* Small screens: the menu. */
on('nav .menu',b=>{b.onclick=()=>{const o=$('nav').classList.toggle('open');b.setAttribute('aria-expanded',o)}});
/* Sections arrive as the reader gets to them. Without scripts everything is simply there. */
if(!still){document.documentElement.classList.add('moves');const show=e=>seen(e,()=>{e.classList.add('in');setTimeout(()=>e.classList.remove('rv','in'),2600)},6);
 for(const q of['.s h2','.s .lead','.cards>div','.six>div','.tell>li','.bento>div','.fit>div','.guide','.pack','.split .shot','.wide.shot','.proof>div','.imebox','.imetalk','details'])document.querySelectorAll(q).forEach(e=>{const i=q.includes('>')?[...e.parentNode.children].indexOf(e):0;e.classList.add('rv');e.style.setProperty('--d',Math.min(i,6)*80+'ms');show(e)})}
addEventListener('load',()=>setTimeout(()=>document.documentElement.classList.add('ready'),300));
