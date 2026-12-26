const S=window.SITE, app=document.getElementById('app');
const ph=id=>`assets/photos/${id}.jpg`;
const place=id=>S.places.find(p=>p.id===id);
const esc=s=>s.replace(/</g,'&lt;');
document.getElementById('ticker').innerHTML=S.flashes.concat(S.flashes).map(f=>`<span>${f}</span>`).join('');

function articleCard(a){const p=place(a.place);return `<article class="card"><a href="#/article/${a.id}"><img loading="lazy" src="${ph(a.photo)}" alt="${esc(a.title)}"><div class="kicker">${a.cat} · ${p?p.name:''}</div><h3>${a.title}</h3><p>${a.excerpt}</p><div class="meta">מערכת האתר · ${a.read} דק׳ קריאה</div></a></article>`}
function placeCard(p){return `<article class="card"><a href="#/place/${p.id}"><img loading="lazy" src="${ph(p.photo)}" alt="${esc(p.name)}"><div class="kicker">${p.area} · ${p.locality}</div><h3>${p.name}</h3><p>${p.figure}</p>${p.hilula?`<div class="meta">הילולא: ${p.hilula}</div>`:''}</a></article>`}
function entryRow(e){const p=place(e.place);return `<div class="entry"><div class="when">${e.when}</div><div><strong>${e.title}</strong><div class="meta">${e.note}</div></div><a class="btn gold" href="#/place/${e.place}">לפרטי המקום</a></div>`}
function subscribeBand(){return `<section class="band"><div class="wrap"><div><h2>עדכוני כניסות, לפני כולם</h2><p>המקומות בכניסות המתואמות אוזלים בתוך שעות. הירשמו וקבלו התראה עם פתיחת ההרשמה למקום שבחרתם.</p><form class="subscribe" onsubmit="return subscribe(event)"><input type="email" required placeholder="כתובת מייל" aria-label="כתובת מייל"><button>הרשמה לעדכונים</button></form><p id="subMsg" class="meta" style="color:#d9b45c"></p></div><div><img src="${ph('p04')}" alt="מתפללים בקבר יוסף הצדיק"><div class="credit">${S.credit}</div></div></div></section>`}
window.subscribe=e=>{e.preventDefault();document.getElementById('subMsg').textContent='תודה! ההרשמה נקלטה, נשלח עדכון עם פתיחת ההרשמה הקרובה.';e.target.reset();return false};

function home(){
 const lead=S.articles[0];
 app.innerHTML=`
 <section class="hero"><img class="bg" src="${ph('p01')}" alt="קבר יוסף הצדיק בשכם"><div class="hero-in">
 <h1>קבר יוסף הצדיק בשכם</h1>
 <p>אתר המידע והחדשות על קבר יוסף ועל קברי הצדיקים בארץ הקודש — לוח כניסות, כתבות, מקומות קדושים ותמונות מהשטח.</p>
 <div class="hero-actions"><a class="btn gold" href="#/entries">כניסה קרובה</a><a class="btn ghost" href="#/donate">תרומה</a><a class="btn ghost" href="#/gallery">גלריה</a></div>
 <div class="credit">${S.credit}</div></div></section>
 <div class="wrap">
  <div class="sec-head"><h2>הסיפור המרכזי</h2><a href="#/news">לכל החדשות</a></div>
  <div class="lead"><article><a href="#/article/${lead.id}"><img src="${ph(lead.photo)}" alt="${esc(lead.title)}"><div class="kicker">${lead.cat}</div><h3>${lead.title}</h3><p>${lead.excerpt}</p><div class="meta">מערכת האתר · ${lead.read} דק׳ קריאה</div></a></article>
  <ul class="headlines">${S.articles.slice(1).map(a=>`<li><div class="kicker">${a.cat}</div><a href="#/article/${a.id}">${a.title}</a></li>`).join('')}</ul></div>
  <div class="sec-head"><h2>כניסות קרובות</h2><a href="#/entries">ללוח המלא</a></div>
  <div class="entries">${S.entries.slice(0,3).map(entryRow).join('')}</div>
  <div class="sec-head"><h2>מקומות קדושים</h2><a href="#/places">לכל המקומות</a></div>
  <div class="grid">${S.places.slice(0,8).map(placeCard).join('')}</div>
  <div class="sec-head"><h2>מהגלריה</h2><a href="#/gallery">לכל התמונות</a></div>
  <div class="gallery">${['p02','p05','p12','p18','p21','p26'].map(id=>`<button onclick="openLight('${id}')"><img loading="lazy" src="${ph(id)}" alt="תמונה מהכניסות"></button>`).join('')}</div>
 </div>${subscribeBand()}`;
}
function news(cat){
 const cats=['הכול',...new Set(S.articles.map(a=>a.cat))];
 const list=cat&&cat!=='הכול'?S.articles.filter(a=>a.cat===cat):S.articles;
 app.innerHTML=`<div class="wrap"><div class="sec-head"><h2>חדשות ועדכונים</h2></div>
 <div class="tabs">${cats.map(c=>`<button class="${(cat||'הכול')===c?'on':''}" onclick="location.hash='#/news/${encodeURIComponent(c)}'">${c}</button>`).join('')}</div>
 <div class="grid">${list.map(articleCard).join('')||'<p>אין כתבות בקטגוריה זו עדיין.</p>'}</div></div>`;
}
function article(id){
 const a=S.articles.find(x=>x.id===id); if(!a)return notFound();
 const p=place(a.place), rel=S.articles.filter(x=>x.id!==id&&(x.place===a.place||x.cat===a.cat)).slice(0,3);
 app.innerHTML=`<article class="article"><div class="kicker">${a.cat} · <a href="#/place/${p.id}">${p.name}</a></div>
 <h1>${a.title}</h1><p class="standfirst">${a.excerpt}</p>
 <div class="meta">מערכת האתר · ${a.read} דק׳ קריאה</div>
 <img class="heroimg" src="${ph(a.photo)}" alt="${esc(a.title)}"><div class="credit" style="color:#6d6656">${S.credit}</div>
 ${a.body.map(t=>`<p>${t}</p>`).join('')}
 <div class="share"><span>שיתוף:</span><a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(a.title+' '+location.href)}">וואטסאפ</a><a href="#" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href);this.textContent='הקישור הועתק';return false">העתקת קישור</a></div>
 <p class="taglinks">${S.tags.slice(0,5).map(t=>`<a href="#/tag/${encodeURIComponent(t)}">${t}</a>`).join('')}</p>
 <div class="sec-head"><h2>כתבות נוספות</h2></div><div class="grid">${rel.map(articleCard).join('')}</div></article>`;
}
function places(area){
 const areas=['הכול',...new Set(S.places.map(p=>p.area))];
 const list=area&&area!=='הכול'?S.places.filter(p=>p.area===area):S.places;
 app.innerHTML=`<div class="wrap"><div class="sec-head"><h2>מקומות קדושים</h2></div>
 <div class="tabs">${areas.map(c=>`<button class="${(area||'הכול')===c?'on':''}" onclick="location.hash='#/places/${encodeURIComponent(c)}'">${c}</button>`).join('')}</div>
 <div class="grid">${list.map(placeCard).join('')}</div></div>`;
}
function placePage(id){
 const p=place(id); if(!p)return notFound();
 const rel=S.articles.filter(a=>a.place===id), ent=S.entries.filter(e=>e.place===id);
 app.innerHTML=`<section class="place-hero"><img src="${ph(p.photo)}" alt="${esc(p.name)}"><div class="in"><div><h1>${p.name}</h1><div>${p.figure}</div><div class="credit">${S.credit}</div></div></div></section>
 <div class="wrap"><div class="facts"><span><b>אזור:</b> ${p.area}</span><span><b>מיקום:</b> ${p.locality}</span>${p.hilula?`<span><b>הילולא:</b> ${p.hilula}</span>`:''}<span><b>כניסה:</b> ${p.access==='public'?'פתוחה לציבור':'בהסעות מאורגנות ובתיאום בלבד'}</span></div>
 <p style="font-size:19px;max-width:760px">${p.text}</p>
 ${ent.length?`<div class="sec-head"><h2>כניסות קרובות</h2></div><div class="entries">${ent.map(entryRow).join('')}</div>`:''}
 ${rel.length?`<div class="sec-head"><h2>חדשות מהמקום</h2></div><div class="grid">${rel.map(articleCard).join('')}</div>`:''}
 <div class="sec-head"><h2>מקומות נוספים</h2><a href="#/places">לכל המקומות</a></div>
 <div class="grid">${S.places.filter(x=>x.id!==id).slice(0,4).map(placeCard).join('')}</div></div>${subscribeBand()}`;
}
function entries(){app.innerHTML=`<div class="wrap"><div class="sec-head"><h2>לוח כניסות והילולות</h2></div>
<p style="max-width:720px">הכניסות למקומות הקדושים ביהודה ובשומרון מתקיימות בהסעות מאורגנות ובתיאום כוחות הביטחון. מועדים מדויקים ופרטי הרשמה מתפרסמים כאן עם אישורם.</p>
<div class="entries">${S.entries.map(entryRow).join('')}</div></div>${subscribeBand()}`}
function gallery(){
 const ids=Array.from({length:38},(_,i)=>'p'+String(i+1).padStart(2,'0'));
 app.innerHTML=`<div class="wrap"><div class="sec-head"><h2>גלריה</h2></div>
 <p class="meta">תמונות מהכניסות לקבר יוסף ולקברי הצדיקים · ${S.credit}</p>
 <div class="gallery">${ids.map(id=>`<button onclick="openLight('${id}')"><img loading="lazy" src="${ph(id)}" alt="תמונה מהכניסות"></button>`).join('')}</div></div>`;
}
function about(){app.innerHTML=`<div class="article"><h1>אודות ׳דורשי יחוּדך׳</h1>
<p>עמותת ׳דורשי יחוּדך׳ — הקרן להנצחת השבטים ויוסף הצדיק — פועלת להחזקת מקומות קדושים, לשיקום קברי צדיקים, ולארגון הסעות וביקורים במקומות הקדושים בתיאום הרשויות.</p>
<p>האתר מרכז מידע, חדשות ועדכונים על קבר יוסף הצדיק בשכם ועל קברי הצדיקים בארץ הקודש: לוח כניסות, סיפורי מקום, הילולות וגלריית תמונות מהשטח.</p>
<p>ליצירת קשר: info@kever-yosef.org</p></div>`}
function donate(){app.innerHTML=`<div class="article"><h1>תרומה</h1>
<p>תרומתכם מסייעת להחזקת המקומות הקדושים, לארגון הכניסות ולכיבוד המתפללים. בחרו סכום והקדשה:</p>
<div class="amounts">${[36,72,180,360,1000].map(n=>`<button onclick="pickAmount(this,${n})">₪${n}</button>`).join('')}</div>
<form class="subscribe" style="max-width:640px" onsubmit="return donateSubmit(event)"><input id="dedication" placeholder="הקדשה — לעילוי נשמה / לרפואה / להצלחה" aria-label="הקדשה"><button>המשך לתרומה</button></form>
<p id="donMsg" class="meta"></p></div>`}
let amount=180;
window.pickAmount=(b,n)=>{amount=n;document.querySelectorAll('.amounts button').forEach(x=>x.classList.remove('on'));b.classList.add('on')};
window.donateSubmit=e=>{e.preventDefault();document.getElementById('donMsg').textContent=`תודה על הנכונות לתרום ₪${amount}. חיבור הסליקה יופעל בקרוב — בינתיים ניתן לפנות אלינו במייל info@kever-yosef.org.`;return false};
function tagsPage(){app.innerHTML=`<div class="wrap"><div class="sec-head"><h2>תגיות</h2></div><p class="taglinks" style="font-size:20px;line-height:2.2">${S.tags.map(t=>`<a href="#/tag/${encodeURIComponent(t)}">${t}</a>`).join('')}</p></div>`}
function tagPage(t){
 const list=S.articles.filter(a=>a.title.includes(t)||a.excerpt.includes(t)||place(a.place).name.includes(t));
 app.innerHTML=`<div class="wrap"><div class="sec-head"><h2>${esc(t)}</h2></div><div class="grid">${(list.length?list:S.articles.slice(0,3)).map(articleCard).join('')}</div></div>`;
}
function notFound(){app.innerHTML=`<div class="article"><h1>העמוד לא נמצא</h1><p>ייתכן שהקישור השתנה. חזרו לדף הבית או חפשו מקום קדוש.</p><p><a class="btn gold" href="#/">לדף הבית</a> <a class="btn" href="#/places">למקומות הקדושים</a></p></div>`}

const menu=document.getElementById('menu');
const sections=[['#/','דף הבית','הסיפור המרכזי והכותרות האחרונות'],['#/news','חדשות ועדכונים','כתבות ומבזקים מהשטח'],['#/places','מקומות קדושים','קברי הצדיקים ביהודה ובשומרון'],['#/entries','לוח כניסות','כניסות מתואמות והילולות'],['#/gallery','גלריה','תמונות מהכניסות'],['#/tags','תגיות','נושאים ומקומות'],['#/about','אודות','על העמותה והאתר'],['#/donate','תרומה','שותפות בהחזקת המקומות הקדושים']];
menu.innerHTML=`<div class="menu-in"><button class="close" onclick="toggleMenu(false)">סגירה</button>
<span class="logo-wrap"><img class="logo-back" src="assets/dorshei-logo.jpg" alt=""><img class="logo-front" src="assets/logo-square.png" alt=""></span>
<h2>מדד האתר</h2>${sections.map((s,i)=>`<a class="row" href="${s[0]}" onclick="toggleMenu(false)"><span class="num">${i+1}</span><span>${s[1]}<small>${s[2]}</small></span></a>`).join('')}</div>`;
window.toggleMenu=open=>{menu.hidden=!open};
document.getElementById('menuBtn').onclick=()=>toggleMenu(true);
document.getElementById('moreBtn').onclick=()=>toggleMenu(true);

const search=document.getElementById('search');
search.innerHTML=`<div class="sheet-in"><button class="close" style="float:left" onclick="document.getElementById('search').hidden=true">סגירה</button><h2>חיפוש באתר</h2><input id="q" placeholder="מקום, כתבה או נושא…" oninput="doSearch(this.value)"><div id="qres"></div></div>`;
document.getElementById('searchBtn').onclick=()=>{search.hidden=false;document.getElementById('q').focus()};
window.doSearch=q=>{
 q=q.trim();const box=document.getElementById('qres');if(!q){box.innerHTML='';return}
 const ps=S.places.filter(p=>(p.name+p.locality+p.figure).includes(q));
 const as=S.articles.filter(a=>(a.title+a.excerpt).includes(q));
 box.innerHTML=ps.map(p=>`<p><a href="#/place/${p.id}" onclick="document.getElementById('search').hidden=true"><strong>${p.name}</strong> · ${p.locality}</a></p>`).join('')
 +as.map(a=>`<p><a href="#/article/${a.id}" onclick="document.getElementById('search').hidden=true">${a.title}</a></p>`).join('')
 ||'<p>לא נמצאו תוצאות.</p>';
};
const lb=document.getElementById('lightbox');
window.openLight=id=>{lb.hidden=false;lb.innerHTML=`<img src="${ph(id)}" alt="תמונה מהכניסות"><div>${S.credit}</div><div><button onclick="document.getElementById('lightbox').hidden=true">סגירה</button></div>`};
lb.onclick=e=>{if(e.target===lb)lb.hidden=true};

function route(){
 const h=location.hash.replace(/^#\/?/,'');const [page,arg]=h.split('/').map(decodeURIComponent);
 window.scrollTo(0,0);
 if(!page)home();
 else if(page==='news')news(arg);
 else if(page==='article')article(arg);
 else if(page==='places')places(arg);
 else if(page==='place')placePage(arg);
 else if(page==='entries')entries();
 else if(page==='gallery')gallery();
 else if(page==='about')about();
 else if(page==='donate')donate();
 else if(page==='tags')tagsPage();
 else if(page==='tag')tagPage(arg||'');
 else notFound();
}
addEventListener('hashchange',route);route();
