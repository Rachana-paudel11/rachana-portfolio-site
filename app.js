'use strict';
const $ = (s,root=document)=>root.querySelector(s);
const homeView = $('#view');
let view = homeView;
const projects = [
 {id:'chartivio',name:'Chartivio',type:'Published plugin · Data visualization',desc:'I published a WordPress data visualization plugin built around Chart.js. It lets site editors turn CSV data into customizable, interactive charts with a live preview.',tags:['Chart.js','JavaScript','CSV','WordPress'],image:'assets/chartivio.png',alt:'Actual Chartivio live chart editor screenshot',url:'https://wordpress.org/plugins/chartivio/',contribution:'Publication, demo datasets and chart workflow testing.'},
 {id:'zerise',name:'ZeriseTaxo',type:'Published plugin · Content organization',desc:'An intelligent content categorization plugin that suggests tags and categories based on existing WordPress content. It uses local processing by default, with an optional Gemini integration.',tags:['PHP','JavaScript','Classification','WordPress'],image:'assets/zerise.png',alt:'Actual ZeriseTaxo editor suggestions screenshot',url:'https://wordpress.org/plugins/zerisetaxo/',contribution:'Developed and tested category and tag suggestion workflows.'},
 {id:'mlpicks',name:'MLPicks',type:'Published plugin · Recommendations',desc:'A related-post recommendation plugin that helps readers discover relevant articles using locally processed website content.',tags:['PHP','Recommendations','WordPress'],image:'assets/mlpicks.png',alt:'Actual MLPicks WordPress directory banner',url:'https://wordpress.org/plugins/mlpicks/',contribution:'Built related-post recommendation functionality.'},
 {id:'two-eyes',name:'Two Pairs of Eyes',type:'Academic team project · Interactive web',desc:'A browser-based warehouse safety training prototype, built as a team project. Interactive scenarios help learners practice observing hazards and making decisions.',tags:['JavaScript','A-Frame','Interactive learning'],contribution:'Team project lead; coordinated scope and client discussions and developed interactive scenario-based web experiences.'}
];
const rows = [
 ['January','Helmet',2,1500],['January','Phone Holder',4,650],['January','Seat Cover',3,800],
 ['February','Helmet',3,1500],['February','Phone Holder',5,650],['February','Car Charger',2,900],
 ['March','Seat Cover',5,800],['March','Helmet',4,1500],['March','Phone Holder',6,650]
];
const productNames=['Helmet','Phone Holder','Seat Cover','Car Charger'];
const months=['January','February','March'];
const fmt=n=>new Intl.NumberFormat('en-NP',{maximumFractionDigits:0}).format(n);
const links=[['Studio','home','Overview, home'],['Project explorer','projects','Published projects, plugins'],['Data Lab','data','Sales analysis, charts, pandas, seaborn, Kaggle certificate, machine learning, nearest neighbors'],['Journey','journey','Dearhive internship, education, skills'],['Recruiter view','resume','CV, resume, contact']];
const allSearch=[...links.map(([title,id,desc])=>({title,hash:'#'+id,desc})),...projects.map(p=>({title:p.name,hash:'#projects/'+p.id,desc:p.type}))];
const header=(k,title,desc)=>'<div class="eyebrow">'+k+'</div><h1 class="page-title">'+title+'</h1><p class="intro">'+desc+'</p>';
function art(){return '<figure class="hero-land"><img src="himalaya.webp" alt="Original woodcut-style illustration of the Himalayas and terraced fields in Nepal" fetchpriority="high"><figcaption>Butwal, Nepal · A studio rooted in the Himalayas.</figcaption></figure>'}
function home(){view.innerHTML='<section class="page"><div class="hero"><div class="hero-copy"><div class="eyebrow">PORTFOLIO / DEVELOPER WORKSPACE</div><h1>Rachana Paudel<span>.</span></h1><div class="subtitle">Software Developer &amp; Data Enthusiast</div><p>I build practical web experiences, publish useful software, and turn data into meaningful insights.</p><div class="actions"><a class="primary" href="#projects">Explore my projects</a><a class="secondary" href="#data">Open Data Lab</a><a href="Rachana-Paudel-Resume.pdf" class="secondary" download>Download CV</a></div></div>'+art()+'</div><div class="section-head"><h2>Open a workspace.</h2><p>Choose an app from the workspace or dock.</p></div><div class="entry-grid"><a class="entry" href="#projects"><span class="icon">▣</span><h3>Project explorer</h3><p>Explore published software, the problems it solves, and the technology behind it.</p><small>View 4 projects</small></a><a class="entry" href="#data"><span class="icon">▥</span><h3>Data Lab</h3><p>Explore my sales analysis and interactive machine learning experiment.</p><small>Sales analysis + interactive ML</small></a><a class="entry" href="#journey"><span class="icon">◷</span><h3>My journey</h3><p>Development experience, education, and the skills I am building.</p><small>View timeline</small></a></div><section class="credentials card"><div><div class="eyebrow">KAGGLE / LEARNING EVIDENCE</div><h2>Data Visualization</h2><p>Completed the Kaggle Data Visualization course and created a sales analysis notebook using Python, Pandas and Seaborn.</p></div><div class="actions"><a class="primary" href="https://www.kaggle.com/learn/certification/rachanapaudel01/data-visualization" target="_blank" rel="noopener">View certificate</a><a class="secondary" href="https://www.kaggle.com/code/rachanapaudel01/auto-accessories-sales-analysis-with-python" target="_blank" rel="noopener">Open notebook</a></div></section><div class="summary-strip"><div><span class="panel-kicker">PUBLISHED WORK</span><b>3 plugins</b></div><div><span class="panel-kicker">CURRENT EXPERIENCE</span><b>Dearhive intern</b></div><div><span class="panel-kicker">FOCUS</span><b>Software + data</b></div></div></section>'}
function explorer(id){const active=projects.find(p=>p.id===id)||projects[0];view.innerHTML='<section class="page">'+header('WORKSPACE / PROJECTS','Project explorer','Select a project to explore its purpose, technology and my contribution.')+'<div class="window"><div class="windowbar"><div class="dots"><i></i><i></i><i></i></div><span>Project explorer / selected work</span><span>4 ITEMS</span></div><div class="explorer"><div class="project-list" aria-label="Project folders">'+projects.map(p=>'<button data-project="'+p.id+'" aria-pressed="'+(p.id===active.id)+'"><span class="folder"></span>'+p.name+'</button>').join('')+'</div><article class="project-detail"><div class="eyebrow">'+active.type+'</div><h2>'+active.name+'</h2><p>'+active.desc+'</p><div class="tags">'+active.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div><div class="shot-wrap">'+(active.image?'<img src="'+active.image+'" alt="'+active.alt+'">':'<div class="project-illustration">Observe · Assess · Decide · Learn</div>')+'</div><p style="margin:15px 0 0"><strong>My contribution:</strong> '+active.contribution+'</p><div class="actions">'+(active.url?'<a href="'+active.url+'" class="primary" target="_blank" rel="noopener">View official listing</a>':'<span class="tag">Academic team project</span>')+'</div></article></div></div></section>';view.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>location.hash='projects/'+b.dataset.project))}
function data(){view.innerHTML='<section class="page">'+header('WORKSPACE / DATA LAB','From data to decisions.','Auto Accessories Sales Analysis · A Python, Pandas and Seaborn learning project. Explore the same cleaned synthetic data interactively.')+'<section class="evidence-bar"><div><div class="eyebrow">COURSE + NOTEBOOK</div><strong>Kaggle Data Visualization</strong><p>View my learning evidence or read the original sales analysis.</p></div><div class="actions"><a class="primary" href="https://www.kaggle.com/code/rachanapaudel01/auto-accessories-sales-analysis-with-python" target="_blank" rel="noopener">View notebook</a><a class="secondary" href="https://www.kaggle.com/learn/certification/rachanapaudel01/data-visualization" target="_blank" rel="noopener">Certificate</a></div></section><div class="data-filters"><div class="field"><label for="month">Month</label><select id="month"><option value="all">All months</option>'+months.map(m=>'<option>'+m+'</option>').join('')+'</select></div><div class="field"><label for="product">Product</label><select id="product"><option value="all">All products</option>'+productNames.map(p=>'<option>'+p+'</option>').join('')+'</select></div><button id="reset">Reset filters</button></div><div id="dataResult" aria-live="polite"></div><div class="card" style="padding:20px;margin-top:15px"><h2>How the analysis works</h2><p style="margin-bottom:0">Inspect → remove one duplicate and one incomplete row → calculate quantity × price → group by product and month → visualize → explain insights. The original notebook used Pandas and Seaborn; this web demo uses JavaScript to recalculate the filtered totals.</p></div><p class="data-note">Synthetic demonstration data, not actual business records. 9 valid orders; one missing quantity excluded. Small sample only.</p>'+knnMarkup()+'</section>';['month','product'].forEach(id=>$('#'+id).addEventListener('change',renderData));$('#reset').addEventListener('click',()=>{$('#month').value='all';$('#product').value='all';renderData()});renderData();initKnn()}
function stats(selected){return {total:selected.reduce((a,r)=>a+r[2]*r[3],0),units:selected.reduce((a,r)=>a+r[2],0),orders:selected.length}}
function renderData(){const m=$('#month').value,p=$('#product').value;const selected=rows.filter(r=>(m==='all'||r[0]===m)&&(p==='all'||r[1]===p));const s=stats(selected);const productsShown=p==='all'?productNames:[p];const byProduct=productsShown.map(name=>({name,...stats(selected.filter(r=>r[1]===name))})).sort((a,b)=>b.total-a.total);const trend=months.map(name=>({name,total:stats(rows.filter(r=>r[0]===name&&(p==='all'||r[1]===p))).total}));const max=Math.max(1,...byProduct.map(x=>x.total)),top=byProduct[0],topUnits=[...byProduct].sort((a,b)=>b.units-a.units)[0];const msg=s.orders===0?'No orders match this selection. Try another filter.':m==='all'&&p==='all'?'Phone Holders sold the most units (15), while Helmets generated the most revenue (NPR 13,500). March recorded NPR 13,900, up 73.75% from January.':top.name+' leads filtered revenue (NPR '+fmt(top.total)+'); '+topUnits.name+' leads filtered volume ('+topUnits.units+' units).';$('#dataResult').innerHTML='<div class="metric-grid"><div class="metric"><p>Total recorded revenue</p><b>NPR '+fmt(s.total)+'</b></div><div class="metric"><p>Units sold</p><b>'+s.units+'</b></div><div class="metric"><p>Cleaned orders</p><b>'+s.orders+'</b></div></div><div class="chart-grid"><section class="card chart"><h3>Revenue by product</h3><p>Filtered results · NPR</p><div class="bar-list">'+byProduct.map(x=>'<div class="bar-row"><span>'+x.name+'</span><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:'+x.total/max*100+'%"></div></div><span class="bar-value">'+fmt(x.total)+'</span></div>').join('')+'</div></section><section class="card chart"><h3>Monthly trend</h3><p>'+ (p==='all'?'All products':p)+' · full three-month context</p>'+trendChart(trend,m)+'<div class="chart-caption">Jan · Feb · Mar | NPR</div></section></div><div class="insight"><b>Business insight</b>'+msg+'</div>'}
function trendChart(trend,selected){const max=Math.max(1,...trend.map(x=>x.total));const coords=trend.map((x,i)=>({x:55+i*125,y:157-x.total/max*120,...x}));return '<svg class="trend-svg" viewBox="0 0 360 200" role="img" aria-label="'+trend.map(x=>x.name+' NPR '+x.total).join(', ')+'"><path d="M45 157H325" stroke="#c5d5cb"/><path d="M45 97H325M45 37H325" stroke="#d7e2d9" stroke-dasharray="4 5"/><path d="M'+coords.map(x=>x.x+' '+x.y).join(' L')+' L305 157 H55 Z" fill="#8fb6a2" opacity=".25"/><polyline points="'+coords.map(x=>x.x+','+x.y).join(' ')+'" fill="none" stroke="#31675d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+coords.map(x=>'<circle cx="'+x.x+'" cy="'+x.y+'" r="'+(selected===x.name?7:4.5)+'" fill="'+(selected===x.name?'#263a35':'#31675d')+'"/><text x="'+x.x+'" y="'+Math.max(13,x.y-11)+'" text-anchor="middle" font-family="monospace" font-size="13" fill="#263a35">'+fmt(x.total)+'</text><text x="'+x.x+'" y="181" text-anchor="middle" font-family="system-ui" font-size="13" fill="#52635d">'+x.name.slice(0,3)+'</text>').join('')+'</svg>'}
function journey(){view.innerHTML='<section class="page">'+header('WORKSPACE / JOURNEY','Building my craft.','My experience brings together web development, software testing and a growing interest in data analytics.')+'<div class="timeline"><article class="card"><div class="eyebrow">EXPERIENCE</div><h2>Plugin Development Intern · Dearhive</h2><p class="date">February 2026 – Present</p><ul class="list"><li>Develop and test WordPress plugins and Magento 2 extensions.</li><li>DearPDF: catalog PDF templates, layout and custom cover workflows.</li><li>DearFlip: admin shortcode workflows and PDF display features.</li><li>Debug issues and verify fixes through functional testing.</li></ul></article><article class="card"><div class="eyebrow">EDUCATION</div><h2>BSc Information Technology</h2><p class="date">ISMT College, Butwal · In progress</p><p>Coursework in software engineering, databases, web development and testing.</p></article><article class="card"><div class="eyebrow">LEARNING NOW</div><h2>Software engineering + data</h2><div class="tags">'+['PHP','JavaScript','Python','SQL','HTML / CSS','Git','Postman','Chart.js','Pandas','NumPy','Matplotlib','Seaborn','React (learning)'].map(x=>'<span class="tag">'+x+'</span>').join('')+'</div><a class="secondary" href="#data">Explore my Data Lab</a> <a class="secondary" href="https://www.kaggle.com/learn/certification/rachanapaudel01/data-visualization" target="_blank" rel="noopener">Kaggle certificate</a></article></div></section>'}
function resume(){view.innerHTML='<section class="page">'+header('WORKSPACE / RECRUITER VIEW','A clear look at my work.','A recruiter-friendly route to the essential details, without needing to explore the workspace.')+'<div class="resume-grid"><article class="card"><div class="eyebrow">RACHANA PAUDEL</div><h2>Software Developer &amp; Data Enthusiast</h2><p>Butwal, Nepal · Plugin Development Intern at Dearhive · BSc IT student. Building web products and learning to transform data into insights.</p><div class="actions"><a class="primary" href="Rachana-Paudel-Resume.pdf" download="Rachana_Paudel_Resume.pdf">Download CV (PDF)</a><a class="secondary" href="Rachana-Paudel-Resume.pdf" target="_blank" rel="noopener">View PDF</a></div><div class="section-head"><h2>Get in touch</h2></div><p><a href="mailto:rachanapaudel2061@gmail.com">rachanapaudel2061@gmail.com</a></p><p><a href="https://github.com/Rachana-paudel11" target="_blank" rel="noopener">GitHub</a> · <a href="https://profiles.wordpress.org/rachanapaudel26/" target="_blank" rel="noopener">WordPress.org profile</a></p></article><article class="card"><div class="eyebrow">SELECTED PROOF OF WORK</div>'+projects.map(p=>'<h3><a href="#projects/'+p.id+'">'+p.name+'</a></h3><p>'+p.type+'</p>').join('')+'<h3><a href="https://www.kaggle.com/code/rachanapaudel01/auto-accessories-sales-analysis-with-python" target="_blank" rel="noopener">Auto Accessories Sales Analysis</a></h3><p>Python, Pandas, data cleaning, revenue analysis and visualization.</p><h3><a href="https://www.kaggle.com/learn/certification/rachanapaudel01/data-visualization" target="_blank" rel="noopener">Kaggle Data Visualization certificate</a></h3><p>Completed the course and applied the learning in a practice notebook.</p></article></div><p class="data-note">For development roles, freelance work, and data collaborations, contact me by email.</p></section>'}
function searchResults(){const q=$('#query').value.toLowerCase().trim();const matches=allSearch.filter(p=>(p.title+' '+p.desc).toLowerCase().includes(q));$('#searchResults').innerHTML=matches.length?matches.map(p=>'<button data-link="'+p.hash+'">'+p.title+' <span style="color:#52635d;font-size:13px">· '+p.desc+'</span></button>').join(''):'<p>No matching pages.</p>';$('#searchResults').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{$('#search').close();location.hash=b.dataset.link}))}
function openSearch(){$('#search').showModal();$('#query').value='';searchResults();$('#query').focus()}
$('#openSearch').addEventListener('click',openSearch);$('#query').addEventListener('input',searchResults);$('#query').addEventListener('keydown',e=>{if(e.key==='Enter'){$('#searchResults button')?.click();e.preventDefault()}});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('#search').open)openSearch()}else if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!$('#search').open){e.preventDefault();openSearch()}});

const desktop=$('#desktop'),layer=$('#appLayer'),dock=$('#dock'),recruiterPage=$('#recruiterPage');
const apps={
 projects:{title:'Project Explorer',icon:'▣',render:explorer,label:'Projects'},
 data:{title:'Data Lab',icon:'▥',render:data,label:'Data Lab'},
 journey:{title:'Career Journey',icon:'◷',render:journey,label:'Journey'}
};
const windows=new Map();
let sequence=10,activeApp=null;
function updateNav(page){
 document.querySelectorAll('.navlink').forEach(a=>{
  const current=a.hash==='#'+page;
  a.classList.toggle('active',current);
  if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 document.title='Rachana Paudel | '+(links.find(l=>l[1]===page)?.[0]||'Digital Studio');
}
function drawDock(){
 dock.innerHTML='<button data-launch="home" class="dock-home" aria-label="Show desktop" aria-pressed="'+(!activeApp)+'" title="Show desktop"><span class="dock-icon">⌂</span><small>Studio</small></button>'
  +Object.entries(apps).map(([key,app])=>{
   const w=windows.get(key),current=activeApp===key&&!w?.minimized;
   return '<button data-launch="'+key+'" aria-label="Open '+app.title+'" aria-pressed="'+current+'" title="'+app.title+(w?.minimized?' (minimized)':'')+'"><span class="dock-icon">'+app.icon+'</span><small>'+app.label+'</small></button>'
  }).join('')+'<button data-launch="resume" class="dock-resume" aria-label="Recruiter view" title="Recruiter view"><span class="dock-icon">▤</span><small>Resume</small></button>';
 dock.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.launch;const hash='#'+key;if(location.hash===hash)navigate();else location.hash=hash}));
}
function fit(w){
 const space=Math.min(layer.clientHeight,Math.max(400,window.innerHeight-layer.getBoundingClientRect().top));
 if(w.maximized){w.node.style.setProperty('--win-x','8px');w.node.style.setProperty('--win-y','8px');w.node.style.setProperty('--win-w',Math.max(100,layer.clientWidth-16)+'px');w.node.style.setProperty('--win-h',Math.max(340,space-78)+'px');return}
 const width=Math.min(w.preferredWidth,Math.max(0,layer.clientWidth-32));
 const height=Math.min(w.preferredHeight,Math.max(350,space-85));
 w.x=Math.max(8,Math.min(w.x,Math.max(8,layer.clientWidth-width-8)));
 w.y=Math.max(8,Math.min(w.y,Math.max(8,space-height-70)));
 w.node.style.setProperty('--win-w',width+'px');w.node.style.setProperty('--win-h',height+'px');
 w.node.style.setProperty('--win-x',w.x+'px');w.node.style.setProperty('--win-y',w.y+'px');
}
function focusApp(key,syncHash=false){
 const w=windows.get(key);if(!w)return;
 w.minimized=false;w.node.hidden=false;w.node.style.zIndex=String(++sequence);activeApp=key;
 windows.forEach((x,k)=>{x.node.classList.toggle('is-active',k===key);x.node.hidden=k!==key});document.body.classList.toggle('focus-mode',w.maximized);
 desktop.classList.add('has-active-app');fit(w);drawDock();updateNav(key);
 if(syncHash){const target='#'+key+(key==='projects'&&w.projectId?'/'+w.projectId:'');if(location.hash!==target)location.hash=target}
}
function switchAfterHide(){
 const candidate=[...windows.entries()].filter(([,w])=>!w.minimized).sort((a,b)=>Number(b[1].node.style.zIndex)-Number(a[1].node.style.zIndex))[0];
 if(candidate){focusApp(candidate[0],true);return}
 activeApp=null;document.body.classList.remove('focus-mode');desktop.classList.remove('has-active-app');drawDock();updateNav('home');if(location.hash!=='#home')location.hash='#home';
}
function minimize(key){const w=windows.get(key);if(!w)return;w.minimized=true;w.node.hidden=true;if(activeApp===key)switchAfterHide();else drawDock()}
function closeApp(key){const w=windows.get(key);if(!w)return;w.node.remove();windows.delete(key);if(activeApp===key)switchAfterHide();else drawDock()}
function toggleMax(key){
 const w=windows.get(key);if(!w)return;
 w.maximized=!w.maximized;w.node.classList.toggle('maximized',w.maximized);document.body.classList.toggle('focus-mode',w.maximized);
 const b=w.node.querySelector('[data-win="max"]');b.textContent=w.maximized?'❐':'□';b.setAttribute('aria-label',w.maximized?'Restore '+apps[key].title:'Maximize '+apps[key].title);b.title=b.getAttribute('aria-label');fit(w);
}
function makeDraggable(w,key,bar){
 let drag=null;
 bar.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.target.closest('button')||w.maximized||matchMedia('(max-width:760px)').matches)return;
  focusApp(key,true);drag={startX:e.clientX,startY:e.clientY,x:w.x,y:w.y};bar.setPointerCapture(e.pointerId);bar.classList.add('dragging');e.preventDefault()
 });
 bar.addEventListener('pointermove',e=>{if(!drag)return;w.x=drag.x+e.clientX-drag.startX;w.y=drag.y+e.clientY-drag.startY;fit(w)});
 const finish=()=>{drag=null;bar.classList.remove('dragging')};bar.addEventListener('pointerup',finish);bar.addEventListener('pointercancel',finish);bar.addEventListener('lostpointercapture',finish);
 bar.addEventListener('dblclick',e=>{if(!e.target.closest('button'))toggleMax(key)});
 bar.addEventListener('keydown',e=>{
  if(e.target!==bar||w.maximized||matchMedia('(max-width:760px)').matches)return;
  const deltas={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]};if(!deltas[e.key])return;
  e.preventDefault();w.x+=deltas[e.key][0];w.y+=deltas[e.key][1];fit(w)
 });
}
function renderApp(w,key,id){
 view=w.body;apps[key].render(id);view=homeView;
 if(key==='projects')w.projectId=projects.some(p=>p.id===id)?id:'chartivio';
}
function showApp(key,id){
 let w=windows.get(key);
 if(!w){
  const app=apps[key],node=document.createElement('section');node.className='app-window';node.setAttribute('aria-label',app.title+' window');node.dataset.app=key;
  node.innerHTML='<div class="app-titlebar" aria-label="'+app.title+' window title"><div class="window-controls"><button data-win="close" class="win-close" aria-label="Close '+app.title+'" title="Close">×</button><button data-win="min" class="win-min" aria-label="Minimize '+app.title+'" title="Minimize">−</button><button data-win="max" class="win-max" aria-label="Maximize '+app.title+'" title="Maximize">□</button></div><span class="app-window-title">'+app.icon+' &nbsp;'+app.title+'</span><span class="drag-hint">FOCUS MODE</span></div><div class="app-body"></div>';
  layer.append(node);const offset=windows.size*28;
  w={node,body:node.querySelector('.app-body'),x:24+offset,y:24+offset,preferredWidth:850,preferredHeight:580,maximized:false,minimized:false,projectId:null};
  windows.set(key,w);renderApp(w,key,id);
  const bar=node.querySelector('.app-titlebar');
  node.addEventListener('pointerdown',e=>{if(activeApp!==key&&!e.target.closest('[data-win]'))focusApp(key,true)});
  node.addEventListener('focusin',e=>{if(activeApp!==key&&!e.target.closest('[data-win]'))focusApp(key,true)});
  node.querySelector('[data-win="close"]').addEventListener('click',()=>closeApp(key));
  node.querySelector('[data-win="min"]').addEventListener('click',()=>minimize(key));
  node.querySelector('[data-win="max"]').addEventListener('click',()=>{focusApp(key,true);toggleMax(key)});
  /* App panes occupy the normal layout, so cards cannot overlap. */
 }else if(key==='projects'&&id&&id!==w.projectId){renderApp(w,key,id)}
 focusApp(key);
}
function navigate(){
 const [raw,id]=location.hash.slice(1).split('/');const name=({work:'projects',lab:'data',about:'journey',contact:'resume',top:'home'})[raw]||raw;const page=links.some(l=>l[1]===name)?name:'home';
 if(page==='resume'){
  document.body.classList.remove('focus-mode');desktop.hidden=true;recruiterPage.hidden=false;view=recruiterPage;resume();view=homeView;updateNav('resume');window.scrollTo(0,0);return
 }
 recruiterPage.hidden=true;desktop.hidden=false;
 if(page==='home'){
  windows.forEach(w=>{w.minimized=true;w.node.hidden=true});activeApp=null;document.body.classList.remove('focus-mode');desktop.classList.remove('has-active-app');drawDock();updateNav('home');
 }else showApp(page,id);
 window.scrollTo(0,0);
}
home();drawDock();window.addEventListener('resize',()=>{if(!desktop.hidden)windows.forEach(fit)});
window.addEventListener('hashchange',navigate);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();navigate()}});
navigate();
/* Retained interactive KNN demonstration from the original portfolio. */
function knnMarkup(){return '<section class="card knn-card"><div class="eyebrow">MACHINE LEARNING / INTERACTIVE DEMO</div><h2>How close is a good match?</h2><p>My work on related posts made me curious about how algorithms measure similarity. Try this nearest-neighbour classifier on example data. Click the plot or use arrow keys, then change the number of neighbours.</p><div class="knn-controls"><strong>Nearest neighbours</strong><div class="field"><label for="knnK">Number of neighbours (k)</label><select id="knnK"><option>1</option><option selected>3</option><option>5</option><option>7</option></select></div></div><canvas id="knnPlot" width="920" height="440" tabindex="0" aria-label="Illustrative sample points, use arrow keys to move cross"></canvas><div class="knn-legend"><span class="knn-a">● Group A</span><span class="knn-b">■ Group B</span><span>+ Your point</span></div><output id="knnResult" aria-live="polite"></output><div class="actions"><a class="secondary" href="https://github.com/Rachana-paudel11/numpy-beginner-tutorials" target="_blank" rel="noopener">Read my NumPy notebook</a></div></section>'}
function initKnn(){
 const canvas=$('#knnPlot'),ctx=canvas.getContext('2d'),k=$('#knnK');let x=226,y=115;
 const samples=[[48,62],[74,141],[105,92],[122,181],[146,57],[163,135],[195,91],[249,165],[194,44],[256,100],[284,50],[320,82],[340,146],[291,172],[378,64],[395,132],[420,96],[238,40]].map(([x,y],i)=>({x,y,a:i<9}));
 function draw(){const n=Number(k.value),sorted=samples.slice().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,n);
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,460,220);ctx.fillStyle='#d7e2d9';
 for(let i=10;i<460;i+=20)for(let j=10;j<220;j+=20)ctx.fillRect(i,j,1.4,1.4);
 ctx.strokeStyle='#748c80';ctx.lineWidth=1.6;ctx.setLineDash([4,4]);for(let s of sorted){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(s.x,s.y);ctx.stroke()}
 ctx.setLineDash([]);for(let s of samples){ctx.fillStyle=s.a?'#94623f':'#31675d';ctx.beginPath();if(s.a)ctx.arc(s.x,s.y,6,0,Math.PI*2);else ctx.rect(s.x-5.5,s.y-5.5,11,11);ctx.fill()}
 ctx.fillStyle='#263a35';ctx.fillRect(x-9,y-2,18,4);ctx.fillRect(x-2,y-9,4,18);const a=sorted.filter(s=>s.a).length;$('#knnResult').textContent='Prediction: Group '+(a>n/2?'A':'B')+' · '+Math.max(a,n-a)+' of '+n+' '+(n===1?'vote':'votes')}
 function move(px,py){x=Math.max(10,Math.min(450,px));y=Math.max(10,Math.min(210,py));draw()}
 canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();move((e.clientX-r.left)*460/r.width,(e.clientY-r.top)*220/r.height)});
 canvas.addEventListener('keydown',e=>{const d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(d){e.preventDefault();move(x+d[0],y+d[1])}});k.addEventListener('change',draw);draw()
}
