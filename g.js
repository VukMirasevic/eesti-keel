const NOUNS="maja maja maja majad;raamat raamatu raamatut raamatud;koer koera koera koerad;kass kassi kassi kassid;laps lapse last lapsed;sõber sõbra sõpra sõbrad;tuba toa tuba toad;pood poe poodi poed;vesi vee vett veed;leib leiva leiba leivad;käsi käe kätt käed;mees mehe meest mehed;naine naise naist naised;linn linna linna linnad;auto auto autot autod;inimene inimese inimest inimesed;keel keele keelt keeled;õde õe õde õed;vend venna venda vennad".split(";").map(x=>x.split(" "));
const VERBS="lugema lugeda loen lugesin;kirjutama kirjutada kirjutan kirjutasin;sööma süüa söön sõin;jooma juua joon jõin;minema minna lähen läksin;tulema tulla tulen tulin;tegema teha teen tegin;nägema näha näen nägin;olema olla olen olin;võtma võtta võtan võtsin;andma anda annan andsin;saama saada saan sain;õppima õppida õpin õppisin;töötama töötada töötan töötasin;ostma osta ostan ostsin".split(";").map(x=>x.split(" "));
const CASES="nimetav (basic)|maja;omastav (of)|maja;osastav (partitive)|maja;sisseütlev (into)|majja;seesütlev (in)|majas;seestütlev (out of)|majast;alaleütlev (onto)|majale;alalütlev (on)|majal;alaltütlev (off)|majalt;saav (turning into)|majaks;rajav (until)|majani;olev (as)|majana;ilmaütlev (without)|majata;kaasaütlev (with)|majaga".split(";").map(x=>x.split("|"));
const NF=["genitive (of)","partitive","plural"],VF=["“to …” (da-form)","“I …” now","“I …” in the past"];
function drill(data,forms){const qs=shuffle(data).slice(0,10).map(w=>{const i=Math.floor(Math.random()*3);return{t:"type",prompt:"Type the "+forms[i],big:w[0],hide:1,a:w[i+1],en:w[0]+", "+forms[i]}});run({id:"drill"},qs)}
const table=(head,rows)=>`<div style="overflow-x:auto"><table cellpadding="6"><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
function grammar(){app.innerHTML=`<div class="bar"><button class="x" onclick="home()" aria-label="Back">✕</button></div><h2>Grammar</h2><button class="go" onclick="drill(NOUNS,NF)">Drill noun forms</button><button class="go" onclick="drill(VERBS,VF)">Drill verb forms</button><h3>The 14 cases</h3>${table(["Case","Example"],CASES)}<h3>Nouns</h3>${table(["Basic","Genitive","Partitive","Plural"],NOUNS)}<h3>Verbs</h3>${table(["ma-form","da-form","I now","I past"],VERBS)}`}
const levelUnits=()=>LESSONS.filter(l=>(l.level||"A1")===lvl());
const secKey=n=>lvl()+"-"+n;
function secTest(n){const units=levelUnits().slice(n*6,n*6+6),all=units.flatMap(u=>u.items.map(it=>({it,u:u.title})));
  const qs=shuffle(all).slice(0,15).map(({it,u})=>{const other=shuffle([...new Set(ALL.map(x=>x.et))].filter(v=>v!==it.et)).slice(0,3);return{t:"mc",prompt:"How do you say this in Estonian?",big:it.en,hide:1,speak:it.et,en:it.en,a:it.et,unit:u,opts:[it.et,...other]}});
  run({id:"sec",key:secKey(n),n},qs);cur.hearts=99}
const oldFinish=finish;
finish=function(){if(cur.L.id==="drill"){S.xp+=cur.hearts+5;save();app.innerHTML=`<div class="end"><h2>Drill complete</h2><p>+${cur.hearts+5} XP</p><button class="go" onclick="grammar()">Back to grammar</button></div>`;return}
  if(cur.L.id!=="sec")return oldFinish();
  const count={};cur.qs.forEach(q=>count[q.speak]=(count[q.speak]||0)+1);
  const first=cur.qs.slice(0,cur.qs.length-cur.qs.filter((q,i)=>cur.qs.findIndex(x=>x.speak===q.speak)<i).length);
  const wrong=first.filter(q=>count[q.speak]>1),pc=Math.round(100*(first.length-wrong.length)/first.length),key=cur.L.key;
  S.sec=S.sec||{};S.sec[key]=Math.max(S.sec[key]||0,pc);S.xp+=Math.round(pc/10);save();
  app.innerHTML=`<div class="end"><h2>${pc>=80?"Section passed":"Not passed yet"}: ${pc}%</h2><p>${wrong.length?"Review: "+[...new Set(wrong.map(q=>q.unit))].join(", "):"No mistakes."}</p><button class="go" onclick="home()">Back to units</button></div>`};
const oldHome=home;
home=function(){oldHome();S.sec=S.sec||{};
  const path=document.querySelector(".path"),btns=[...path.querySelectorAll(".lesson")];
  path.insertAdjacentHTML("beforebegin",`<p><button class="spk" onclick="grammar()">📐 Grammar</button> <label><input type="checkbox" ${S.lock?"checked":""} onchange="S.lock=this.checked;save();home()"> Lock sections until passed</label></p>`);
  let open=true;
  for(let n=0;n*6<btns.length;n++){const group=btns.slice(n*6,n*6+6);
    if(S.lock&&!open)group.forEach(b=>{b.disabled=true;b.style.opacity=.4});
    const b=document.createElement("button");b.className="lesson"+(S.sec[secKey(n)]>=80?" done":"");b.disabled=!!S.lock&&!open;
    b.innerHTML=`<span class="ic">🎓</span><span class="tx"><b>Section ${n+1} test</b><small>${S.sec[secKey(n)]!=null?"Best: "+S.sec[secKey(n)]+"%":"Pass with 80%"}</small></span>`;
    b.onclick=()=>secTest(n);group[group.length-1].after(b);
    open=open&&S.sec[secKey(n)]>=80}};
home();
