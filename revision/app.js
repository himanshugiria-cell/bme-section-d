const $=s=>document.querySelector(s), main=$('#main'), dlg=$('#dialog');
const storeKey='piet.bme.261me3-08.rev.v1', nums=['I','II','III','IV','V'];
const initial=()=>({done:[],saved:[],tests:{},answers:{},dark:false,grid:false,last:null});
let st=initial(),persist=true;
try{Object.assign(st,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{persist=false}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(st))}catch{persist=false}
 $('#storage').textContent=persist?'':'इस ब्राउज़र में प्रगति सेव नहीं हो पाई। पेज बंद करने पर डेटा मिट सकता है।'}
save();
const url=(u,s='notes',n='')=>'#unit/'+(u+1)+'/'+s+(n!==''?'/'+n:'');
function tried(i){return bank[i].filter((_,j)=>Object.hasOwn(st.answers,i+'.'+j)).length}
const unitName=u=>'Unit '+nums[u];
const lesson=(u,t)=>url(u,'notes',t+1);
const complete=(u,t)=>st.done.includes(u+'.'+t);
const count=u=>units[u].topics.filter((_,t)=>complete(u,t)).length;
const pc=(a,b)=>Math.round(100*a/b)||0;
const total=units.reduce((a,u)=>a+u.topics.length,0);
const qcount=bank.flat().length;
const pct=u=>pc(count(u),units[u].topics.length);
const meter=p=>'<div class="bar"><i style="width:'+p+'%"></i></div>';
const btn=(act,label,cls='btn primary',more='')=>'<button class="'+cls+'" data-action="'+act+'" '+more+'>'+label+'</button>';
const a=(href,label,cls='')=>'<a class="'+cls+'" href="'+href+'">'+label+'</a>';
const badge=(u)=>'<span class="artbox '+units[u].color+'">'+art(units[u].visual)+'</span>';
function nav(page){
 document.documentElement.classList.toggle('dark',st.dark);
 const links=[['home','Overview'],['map','Memory Maps'],['formula','Formulas'],['test','Self-Test']];
 $('#header').innerHTML='<div class="top"><a class="brand" href="#home"><img src="logo.svg" width="40" height="40" alt=""><strong>BME</strong><span>Section D</span></a><nav aria-label="मुख्य मेन्यू">'+links.map(([k,l])=>'<a href="#'+k+'" '+(k===page?'aria-current="page"':'')+'>'+icon(k,19)+l+'</a>').join('')+'</nav><div class="tools"><a aria-label="Saved topics" title="Saved topics" class="iBtn '+(page==='saved'?'active':'')+'" href="#saved">'+icon('bookmark',21,!!st.saved.length)+(st.saved.length?'<small>'+st.saved.length+'</small>':'')+'</a>'+btn('theme',icon(st.dark?'sun':'moon',21),'iBtn','title="'+(st.dark?'Light mode':'Dark mode')+'" aria-label="'+(st.dark?'Light mode':'Dark mode')+'"')+'</div></div>';
}
let activePage='home',uid=0,tab='notes',sel=0,quizId='',toastTime;
function tell(s){const box=$('#toast');box.textContent=s;box.classList.add('show');clearTimeout(toastTime);toastTime=setTimeout(()=>box.classList.remove('show'),2250)}
function home(){
 const p=pc(st.done.length,total),answered=Object.values(st.answers),right=answered.filter(Boolean).length,res=st.last||'0.0',continueKey=[...Array(total)].map((_,i)=>{const n=(i+Number(res.split('.')[0])*6+Number(res.split('.')[1]))%total;return [Math.floor(n/6),n%6]}).find(([u,t])=>!complete(u,t))||[0,0];
 const prev=st.tests.mixed;
 return '<section class="hero"><div class="heroArt"><img src="piston.svg" alt=""></div><div class="heroBody"><div class="date">'+icon('calendar',17)+'End-Semester Exam <b></b> 6 January 2027</div><h1>Basic Mechanical Engineering</h1><p>पाँचों यूनिट दोहराएँ, सवाल हल करें और अपनी तैयारी जाँचें।</p><div class="actions">'+a(lesson(...continueKey),icon('book')+(p===100?'फिर से पढ़ें':st.last||p?'रिवीज़न जारी रखें':'रिवीज़न शुरू करें'),'btn white')+a('#syllabus',icon('file',18)+'सिलेबस देखें','btn ghost')+'</div></div></section>'+
 '<div class="dashboard"><section><div class="row unitTitle"><h2>Revision Units</h2><div class="layout">'+[['list','List view'],['home','Grid view']].map(([k,l],i)=>btn(k==='home'?'grid':'list',icon(k,18),'view','aria-pressed="'+(!!i===st.grid)+'" aria-label="'+l+'" title="'+l+'"')).join('')+'</div></div>'+
 '<div class="units '+(st.grid?'grid':'')+'">'+units.map((u,i)=>a(lesson(i,firstUnread(i)),badge(i)+'<div class="uText"><span class="eyebrow">'+unitName(i)+'</span><h3>'+u.title+'</h3><div class="meta">'+icon('book',15)+u.topics.length+' topics<span></span>'+icon('q',15)+(tried(i)?tried(i)+' / '+bank[i].length+' tried':bank[i].length+' questions')+'</div></div><div class="uProgress"><strong>'+pct(i)+'%</strong>'+meter(pct(i))+'</div>'+icon('chevron',19),'panel unit '+u.color)).join('')+'</div></section>'+
 '<aside><section class="panel progress"><div class="row"><h2>Your Progress</h2>'+btn('privacy',icon('info',19),'subtle','aria-label="प्रगति कैसे मापी जाती है?"')+'</div><div class="progressBody"><div class="ring" style="--p:'+p+'%"><div><strong>'+p+'%</strong><span>Revised</span></div></div><div class="stats">'+[['Topics revised',st.done.length,total],['Questions tried',answered.length,qcount],['Correct',right,answered.length]].map(([l,v,b])=>'<div><span>'+l+'</span><strong>'+v+' <em>/ '+b+'</em></strong></div>').join('')+'</div></div></section>'+
 '<section class="panel mixed">'+clipboard+'<h2>Mixed Self-Test</h2><div class="testMeta">10 questions &nbsp;·&nbsp; 5 units</div><p>'+(prev&&prev.finished?'पिछला स्कोर <b>'+score(prev)+' / '+prev.keys.length+'</b> · '+(missed(prev).length?'गलत जवाबों के टॉपिक दोहराएँ।':'सभी उत्तर सही हैं।'):prev?'आपने '+prev.answers.length+' प्रश्न हल किए हैं। वहीं से आगे बढ़ें।':'हर यूनिट से 2 सवाल हल करें और जानें कि किन टॉपिक्स को फिर से पढ़ना है।')+'</p>'+a('#test',icon(prev&&prev.finished?'chart':'shuffle',19)+(prev?(prev.finished?'नतीजे देखें':'टेस्ट जारी रखें'):'टेस्ट शुरू करें'),'btn primary')+'</section>'+
 (st.saved.length?a('#saved',icon('bookmark',18,true)+'Saved topics ('+st.saved.length+')'+icon('chevron',18),'panel miniLink'):'')+'</aside></div>';
}
function firstUnread(i){let t=units[i].topics.findIndex((_,t)=>!complete(i,t));return Math.max(0,t)}
const crumbs=()=>a('#home',icon('back',17)+'Overview','crumb');
const tabNames={notes:['book','Notes'],map:['map','Memory Map'],formula:['formula','Formulas'],practice:['test','Practice']};
function tabs(){return '<div class="tabs" aria-label="Unit resources">'+Object.entries(tabNames).map(([k,[ic,name]])=>'<a href="'+url(uid,k)+'" '+(tab===k?'aria-current="page"':'')+'>'+icon(ic,18)+name+'</a>').join('')+'</div>'}
function unitNav(t){return '<div class="unitSwitch">'+units.map((u,i)=>'<a href="'+url(i,t)+'" '+(i===uid?'aria-current="page"':'')+' title="'+u.title+'">'+unitName(i)+'</a>').join('')+'</div>'}
function unitHead(){
 const u=units[uid];
 return '<div class="unitHead '+u.color+'"><div class="row">'+crumbs()+unitNav(tab)+'</div><div class="heading">'+badge(uid)+'<div><div class="eyebrow">'+unitName(uid)+'</div><h1>'+u.title+'</h1></div><div class="uProgress"><strong>'+count(uid)+' / 6 topics</strong>'+meter(pct(uid))+'</div></div>'+tabs()+'</div>';
}
function mark(u,t){const yes=st.saved.includes(u+'.'+t);return btn('star-'+u+'-'+t,icon('bookmark',21,yes),'iBtn star '+(yes?'active':''),'aria-label="'+(yes?'बुकमार्क हटाएँ':'बुकमार्क करें')+'" aria-pressed="'+yes+'" title="'+(yes?'बुकमार्क हटाएँ':'बुकमार्क करें')+'"')}
function notes(){
 const u=units[uid],topic=u.topics[sel],read=complete(uid,sel),f=formulas[uid].findIndex(f=>f.links.includes(sel));
 return '<div class="reader '+u.color+'"><div class="panel topicIndex"><h3>Topics</h3>'+u.topics.map(({title},i)=>'<a href="'+lesson(uid,i)+'" '+(i===sel?'aria-current="page"':'')+'><span class="tick '+(complete(uid,i)?'done':'')+'">'+(complete(uid,i)?icon('check',15):i+1)+'</span>'+title+'</a>').join('')+'</div><article class="panel lesson"><div class="row"><div class="eyebrow">Topic '+(sel+1)+' / 6</div>'+mark(uid,sel)+'</div><h2>'+topic.title+'</h2><div class="cue">'+topic.cue+'</div>'+topic.lines.map((l,j)=>'<p>'+l+'</p>'+(j===0?diagram(uid,sel):'')).join('')+
 '<div class="remember"><strong>याद रखें</strong> '+topic.map+'</div>'+(f>=0?a(url(uid,'formula',f+1),icon('formula',19)+'सूत्र और उदाहरण देखें','inlineLink'):'')+
 '<div class="lessonEnd">'+btn('done',icon(read?'circle':'check',18)+(read?'दोहरा लिया':'दोहराया हुआ चिह्नित करें'),'btn '+(read?'success':'outline'),'aria-pressed="'+read+'"')+a(sel<5?lesson(uid,sel+1):url(uid,'practice'),sel<5?'अगला टॉपिक':'अभ्यास करें','btn primary')+'</div></article></div>';
}
function catalog(type){
 const syllabus=type==='syllabus',saved=type==='saved';
 return crumbs()+'<section class="catalog"><h1>'+(saved?'Saved Topics':'BME Syllabus')+'</h1><p class="muted">'+(saved?'आपके बुकमार्क इसी ब्राउज़र में रहते हैं।':'PIET Jaipur · 261ME3-08 · 2026–27 · End-term exam · 60 marks')+'</p>'+
 (saved?(st.saved.length?st.saved.map(key=>{const [i,t]=key.split('.').map(Number);return '<div class="panel saveRow '+units[i].color+'">'+a(lesson(i,t),badge(i)+'<div><span class="eyebrow">'+unitName(i)+'</span><h3>'+units[i].topics[t].title+'</h3></div>')+mark(i,t)+'</div>'}).join(''):'<div class="panel blank">'+icon('bookmark',30)+'<h2>अभी कोई टॉपिक सेव नहीं है</h2><p>Notes में बुकमार्क का निशान दबाएँ ताकि टॉपिक यहाँ मिल सके।</p>'+a(url(0),'नोट्स खोलें','btn primary')+'</div>'):
 units.map((u,i)=>'<section class="panel syllabus '+u.color+'"><div class="heading">'+badge(i)+'<div><div class="eyebrow">'+unitName(i)+' · '+(i?5:4)+' hours</div><h2>'+u.title+'</h2></div></div><div class="topics">'+u.topics.map((t,j)=>a(lesson(i,j),icon(complete(i,j)?'circle':'book',17)+t.title)).join('')+'</div></section>').join('')+'<div class="source">आधार · Department of Applied Sciences, Course Information 2026–27, Section D के unit notes, memory maps और Assignments I–V. '+a('https://drive.google.com/file/d/11kx2Fau9yBiCgA8mwa0HXzEFHc8vEEEv/view','BME_Syllabus_2026-27.pdf','inlineLink')+'</div>')+'</section>';
}
function mapPage(){
 const u=units[uid];
 return '<div class="row subheading"><h2>Memory Map</h2><a class="btn outline" href="maps/unit-'+(uid+1)+'.pdf" download="BME-Unit-'+(uid+1)+'-Memory-Map.pdf">'+icon('download',18)+'PDF डाउनलोड</a></div><section class="panel mind '+u.color+'"><div class="mapHub">'+badge(uid)+'<strong>'+u.short+'</strong></div><div class="branches">'+u.topics.map((s,t)=>a(lesson(uid,t),'<b>'+s.title+'</b><span>'+s.map+'</span><small>'+recall[uid][t][0]+'</small>','node')).join('')+'</div><div class="flow">'+u.flow.map(x=>'<b>'+x+'</b>').join('<span>→</span>')+'</div><p>'+u.returnLine+'</p><div class="mapKey">'+keyLines[uid][0]+'</div></section><p class="mapHint">किसी शाखा पर टैप करके उसका नोट पढ़ें। फिर बिना देखे पूरा नक्शा बनाएँ।</p>';
}
function output(result){
 return typeof result==='string'?'<p class="error">'+result+'</p>':result.map(([l,exp,n,unit])=>'<div class="resultLine"><span>'+l+' = '+exp+'</span> <strong>≈ '+fmt(n)+' '+unit+'</strong></div>').join('');
}
function formulaPage(){
 return '<div class="row subheading"><h2>Formulas</h2><span class="muted">मान बदलकर हल देखें</span></div><div class="formulaList">'+formulas[uid].map((f,i)=>'<details class="panel calc" data-i="'+i+'" '+(i===sel?'open':'')+'><summary><span>'+f.title+'<b>'+f.eq+'</b></span>'+icon('down')+'</summary><div class="calcInner"><p>'+f.help+'</p><div class="row"><h3>उदाहरण</h3>'+btn('default-'+i,icon('reset',16)+'Reset','subtle')+'</div><div class="params">'+f.params.map(([s,v,mode])=>'<label>'+s+'<input type="number" step="any" inputmode="'+(mode==='signed'?'text':'decimal')+'" value="'+v+'"></label>').join('')+'</div><div class="calcOut" aria-live="polite">'+output(calculate(f,f.params.map(p=>p[1])))+'</div>'+a(lesson(uid,f.links[0]),icon('book',17)+'संबंधित नोट पढ़ें','inlineLink')+'</div></details>').join('')+'</div>';
}
function quizPage(){
 const mixed=quizId==='mixed',run=st.tests[quizId],caption=mixed?'Mixed Self-Test':unitName(uid)+' Practice';
 const head=mixed?crumbs():'';
 if(!run)return head+'<section class="panel launch">'+clipboard+'<h1>'+caption+'</h1><p>'+(mixed?'हर यूनिट से दो अलग टॉपिक के सवाल आएँगे। अंत में हर यूनिट का स्कोर और दोहराने वाले टॉपिक मिलेंगे।':'इस यूनिट के हर टॉपिक पर दो सवाल हैं। उत्तर चुनते ही उसका कारण पढ़ें।')+'</p><div class="summary">'+(mixed?'10 questions · 5 units':'12 questions · 6 topics')+' · कोई समय सीमा नहीं</div>'+btn('start',icon('test')+'शुरू करें')+'</section>';
 if(run.finished)return head+results(run,mixed);
 const i=run.index,r=record(run.keys[i]),given=run.answers[i],locked=given!==undefined,isRight=given===0;
 return head+'<section class="quiz"><div class="row subheading"><h2>'+caption+'</h2>'+btn('restart',icon('reset',17)+'फिर से','subtle')+'</div>'+
 '<div class="panel question '+units[r.u].color+'"><div class="row"><div class="eyebrow">'+unitName(r.u)+' · प्रश्न '+(i+1)+' / '+run.keys.length+'</div><strong>'+score(run)+' सही</strong></div>'+meter(pc(run.answers.length,run.keys.length))+'<h2>'+r.q+'</h2><div class="choices">'+run.order[i].map((v,j)=>btn('choice-'+v,'<span>'+String.fromCharCode(65+j)+'</span>'+r.options[v]+(locked&&(v===0||v===given)?icon(v===0?'check':'x',21):''),'choice '+(locked?(v===0?'right':v===given?'wrong':''):''),locked?'disabled':'')).join('')+'</div>'+
 (locked?'<div role="status" class="feedback '+(isRight?'right':'wrong')+'"><strong>'+icon(isRight?'circle':'info',18)+(isRight?'बिलकुल सही!':'सही उत्तर है '+r.options[0])+'</strong><p>'+r.why+'</p>'+a(lesson(r.u,r.t),icon('book',17)+units[r.u].topics[r.t].title,'inlineLink')+'</div>'+btn('next',i===run.keys.length-1?'नतीजे देखें':'अगला सवाल','btn primary next'):'<p class="muted note">सही विकल्प चुनें। जवाब देते ही स्पष्टीकरण मिलेगा।</p>')+'</div></section>';
}
function results(run,mixed){
 const wrong=missed(run),topics=[...new Set(wrong.map(k=>{let r=record(k);return r.u+'.'+r.t}))],s=score(run),n=run.keys.length;
 return '<section class="panel results"><div class="row"><div><div class="eyebrow">'+(mixed?'Mixed Self-Test':unitName(uid)+' Practice')+'</div><h1>'+s+' / '+n+' सही</h1></div><div class="ring" style="--p:'+pc(s,n)+'%"><div><strong>'+pc(s,n)+'%</strong></div></div></div>'+
 (mixed?'<div class="scores">'+units.map((u,i)=>{let keys=run.keys.filter(k=>record(k).u===i),right=keys.filter(k=>!wrong.includes(k)).length;return keys.length?a(url(i),unitName(i)+' <b>'+right+' / '+keys.length+'</b>'+meter(pc(right,keys.length)),u.color):''}).join('')+'</div>':'')+
 '<h2>'+(wrong.length?'ये टॉपिक फिर से पढ़ें':'सभी जवाब सही हैं!')+'</h2>'+(wrong.length?'<div class="reviewLinks">'+topics.map(k=>{const [i,t]=k.split('.').map(Number);return a(lesson(i,t),icon('book',17)+unitName(i)+' · '+units[i].topics[t].title+icon('chevron',17))}).join('')+'</div>':'<p>अब किसी दूसरे सेट पर अभ्यास करें या Memory Map को बिना देखे बनाएँ।</p>')+
 '<div class="actions">'+btn('start',icon('reset',18)+(mixed?'नया मिक्स्ड टेस्ट':'फिर से अभ्यास'))+(wrong.length&&!mixed?btn('wrong','गलत सवाल दोहराएँ','btn outline'):a('#home','Overview','btn outline'))+'</div><details><summary>सभी जवाबों की समीक्षा '+icon('down',18)+'</summary>'+run.keys.map((k,i)=>{let r=record(k);return '<div class="review"><b>'+r.q+'</b><p class="'+(run.answers[i]===0?'good':'bad')+'">आपका जवाब · '+r.options[run.answers[i]]+'</p>'+(run.answers[i]!==0?'<b>सही उत्तर · '+r.options[0]+'</b>':'')+'<p>'+r.why+'</p></div>'}).join('')+'</details></section>';
}
function route(keep=false){
 if(dlg.open)dlg.close();
 const [page,id,section,selected]=location.hash.slice(1).split('/');
 uid=Math.max(0,Math.min(4,(parseInt(id,10)||1)-1));tab=Object.hasOwn(tabNames,section)?section:'notes';
 sel=Math.max(0,Math.min(tab==='formula'?formulas[uid].length-1:5,(parseInt(selected,10)||1)-1));
 activePage='home';let content,title;
 if(page==='unit'||page==='map'||page==='formula'){
  if(page!=='unit'){tab=page;uid=Number((st.last||'0.0').split('.')[0])||0;}
  if(['map','formula'].includes(tab))activePage=tab;
  title=unitName(uid)+' · '+tabNames[tab][1];
  if(tab==='notes'){st.last=uid+'.'+sel;save()}
  quizId=String(uid);
  content=unitHead()+(tab==='notes'?notes():tab==='map'?mapPage():tab==='formula'?formulaPage():quizPage());
 }else if(page==='saved'||page==='syllabus'){content=catalog(page);title=page;if(page==='saved')activePage='saved'}
 else if(page==='test'){activePage='test';title='Mixed Self-Test';quizId='mixed';content=quizPage()}
 else{content=home();title='End-semester revision'}
 nav(activePage);main.innerHTML=content;document.title='BME · Section D | '+title;
 if(!keep){main.focus({preventScroll:true});window.scrollTo(0,0);
  if(tab==='notes'&&selected&&window.innerWidth<=760) $('.heading')?.scrollIntoView({block:'start'});
  if(tab==='formula'&&sel) $('.calc[open]')?.scrollIntoView({block:'start'});
  if(tab==='practice'&&st.tests[quizId]&&!st.tests[quizId].finished) $('.quiz')?.scrollIntoView({block:'start'});
 }
}
function modal(title,body,buttons){
 dlg.innerHTML='<div class="row"><h2 id="dialog-title">'+title+'</h2>'+btn('close',icon('x'),'iBtn','aria-label="बंद करें"')+'</div><p>'+body+'</p><div class="actions">'+buttons+'</div>';dlg.showModal()
}
function runQuiz(keys){st.tests[quizId]=newQuiz(quizId,keys);save();route()}
function refreshCalc(d){const f=formulas[uid][+d.dataset.i];d.querySelector('.calcOut').innerHTML=output(calculate(f,[...d.querySelectorAll('input')].map(el=>el.value)))}
document.addEventListener('input',e=>{const box=e.target.closest('.calc');if(box)refreshCalc(box)});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');
 if(!el){
 const link=e.target.closest('a[href]');
 if(link&&link.getAttribute('href')==='#main'){e.preventDefault();main.focus();return}
 if(link&&link.hash===location.hash&&link.hash&&!e.metaKey&&!e.ctrlKey){e.preventDefault();route()}
 return}
 const [action,v,w]=el.dataset.action.split('-'),run=st.tests[quizId];
 if(action==='close')dlg.close();
 if(action==='theme'){st.dark=!st.dark;save();nav(activePage)}
 if(['list','grid'].includes(action)){st.grid=action==='grid';save();route(true)}
 if(action==='star'||action==='done'){
 const star=action==='star',arr=star?st.saved:st.done,k=star?v+'.'+w:uid+'.'+sel,i=arr.indexOf(k);
 if(i<0)arr.push(k);else arr.splice(i,1);
 save();route(true);tell(star?(i<0?'टॉपिक सेव हुआ':'बुकमार्क हटाया गया'):(i<0?'प्रगति अपडेट हुई · '+count(uid)+'/6':'दोबारा पढ़ने के लिए खोला'));
 }
 if(action==='default'){const d=el.closest('.calc');d.querySelectorAll('input').forEach((it,i)=>it.value=formulas[uid][v].params[i][1]);refreshCalc(d)}
 if(action==='privacy')modal('प्रगति और डेटा','हर टॉपिक पढ़कर “दोहराया हुआ चिह्नित करें” दबाएँ। प्रगति 30 में से पूरे किए टॉपिक पर आधारित है। हर अलग सवाल का आखिरी जवाब गिना जाता है। टेस्ट का स्कोर उसी प्रयास का है।<br><br>प्रगति, बुकमार्क और टेस्ट इसी ब्राउज़र में सेव होते हैं। साझा डिवाइस पर अलग प्रोफ़ाइल का उपयोग करें।',btn('confirm','प्रगति मिटाएँ','btn danger')+btn('close','ठीक है'));
 if(action==='confirm'){dlg.close();modal('प्रगति मिटाएँ?','सभी टॉपिक की प्रगति, अभ्यास और टेस्ट के नतीजे हट जाएँगे। आपके बुकमार्क बने रहेंगे।',btn('close','रहने दें','btn outline')+btn('erase','हाँ, मिटाएँ','btn danger'))}
 if(action==='erase'){st.done=[];st.answers={};st.tests={};st.last=null;save();dlg.close();if(location.hash==='#home')route();else location.hash='#home'}
 if(action==='restart')modal('फिर से शुरू करें?','मौजूदा प्रयास की जगह नया अभ्यास खुलेगा।',btn('close','रहने दें','btn outline')+btn('start','फिर से शुरू करें'));
 if(action==='start')runQuiz();
 if(action==='wrong'&&run?.finished)runQuiz(missed(run));
 if(action==='choice'&&submitChoice(run,Number(v))){
  st.answers[run.keys[run.index]]=Number(v)===0;save();route(true);$('.next')?.focus({preventScroll:true});if($('.next').getBoundingClientRect().bottom>innerHeight-12)$('.next').scrollIntoView({block:'nearest'});
 }
 if(action==='next'&&run&&run.answers.length===run.index+1&&!run.finished){
  if(run.answers.length===run.keys.length)run.finished=true;else run.index++;
  save();route();
 }
});
window.addEventListener('hashchange',()=>route());
route();
