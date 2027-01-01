delete VO.meelis;Object.assign(VO,{mari:"Katriin",vesta:"Marit",albert:"Heikko",kalev:"Robin"});
const cast=["mari","albert","vesta","kalev"];
line=function(j){const k=cur.qs[cur.i].k,l=k.lines[j],names=[...new Set(k.lines.map(x=>x[0]))];speak(l[1],0,Object.keys(VO).find(v=>VO[v]===l[0])||cast[names.indexOf(l[0])%4])};
function back(i){document.getElementById("look")?.remove();if(!cur||i<0)return;const q=cur.qs[i];
  const text=q.t==="talk"?q.k.lines.map(l=>`<p><b>${l[1]}</b><br>${l[2]}</p>`).join(""):q.t==="match"?q.pairs.map(p=>`<p><b>${p.et}</b>: ${p.en}</p>`).join(""):`<h2>${q.a||q.big}</h2><p>${q.en||q.prompt+" "+q.big}</p>`;
  const d=document.createElement("div");d.id="look";d.style.cssText="position:fixed;inset:0;z-index:20;overflow:auto;background:rgba(0,0,0,.75);padding:24px";
  d.innerHTML=`<div style="max-width:520px;margin:auto;padding:16px;border-radius:12px;background:${getComputedStyle(document.body).backgroundColor}"><p>Step ${i+1} of ${cur.i+1}</p>${text}<button class="spk" ${i?"":"disabled"} onclick="back(${i-1})">‹ Earlier</button> <button class="spk" ${i<cur.i-1?"":"disabled"} onclick="back(${i+1})">Later ›</button> <button class="spk" onclick="document.getElementById('look').remove()">Return to lesson</button></div>`;
  document.body.append(d)}
const STORY=(id,lines,art,qs)=>{const L=LESSONS.find(l=>l.id===id);if(L&&!L.talk)L.talk={lines:lines.split(";").map(x=>x.split("|")),art:art.split(" "),qs:qs.map(x=>x.split("|"))}};
STORY("food","Katriin|Mul on kõht tühi!|I am hungry!;Robin|Siin on leib ja juust.|Here is bread and cheese.;Katriin|Kas piima on ka?|Is there milk too?;Robin|Ei, aga vesi on.|No, but there is water.","Bread Cheese Milk Water",["What does Robin offer first?|Bread and cheese|Soup|Fish","What is there to drink?|Water|Milk|Juice"]);
STORY("family","Marit|See on minu pere.|This is my family.;Heikko|Kas sul on õde?|Do you have a sister?;Marit|Jah, ja mul on ka vend.|Yes, and I have a brother too.","Family Sister Brother",["Who has a sister?|Marit|Heikko|Nobody","Does Marit have a brother?|Yes|No|Two of them"]);
STORY("clothes","Heikko|Õues on külm.|It is cold outside.;Marit|Pane jope selga!|Put your jacket on!;Heikko|Kus mu müts on?|Where is my hat?;Marit|Tooli peal.|On the chair.","Winter Jacket Cap Chair",["Why the jacket?|It is cold|It is raining|It is late","Where is the hat?|On the chair|Under the bed|In the car"]);
STORY("ride","Robin|Millal buss tuleb?|When is the bus coming?;Katriin|Viie minuti pärast.|In five minutes.;Robin|Kas sul on pilet?|Do you have a ticket?;Katriin|Oi, ei ole!|Oh, no!","Bus Clock Ticket Surprise_(emotion)",["When does the bus come?|In five minutes|In an hour|Now","What is missing?|A ticket|A bag|A phone"]);
STORY("home","Katriin|Kus kass on?|Where is the cat?;Robin|Vaata voodi all!|Look under the bed!;Katriin|Ei ole. Aken on lahti!|Not there. The window is open!;Robin|Seal ta on, akna peal.|There it is, in the window.","Cat Bed Window Cat",["What are they looking for?|The cat|The key|The dog","Where is it found?|In the window|Under the bed|Behind the door"]);
// search phrases where the plain English meaning would find the wrong picture
const Q={"sister":"girl with little brother","brother":"boy with little sister","mother":"mother with child","father":"father with child","child":"child playing","daughter":"mother and daughter","son":"father and son","family":"family portrait","friend":"friends together","money":"100 euro banknote","expensive":"stacks of banknotes","too expensive":"stacks of banknotes","cheap":"discount price tag","this is cheaper than that":"price tags shop","euro":"euro coin","cent":"euro cent coins","rent":"house keys","salary":"euro banknotes","big":"elephant","bigger":"elephant and calf","small":"mouse animal","tired":"yawning person","happy":"smiling child","sad":"crying child","angry":"angry face person","ill":"sick person in bed","healthy":"people jogging","hello":"people waving greeting","goodbye":"waving goodbye","thank you":"thank you sign","yes":"thumbs up","no":"thumbs down","help!":"lifebuoy rescue","hungry":"hungry child eating","work":"people working office","holiday":"beach vacation","news":"newspapers stand","weekend":"picnic park","tomorrow":"calendar page","yesterday":"calendar page","today":"calendar page","cold":"frozen winter person","warm":"sunny summer meadow","head":"human head portrait","leg or foot":"human foot","back":"human back","honest":"handshake","lazy":"sloth","brave":"firefighter","curious":"curious cat","patient":"man fishing waiting","because":"question and answer sign"};
const STOP=new Set("a an the i you he she we they it is am are was be to of in on at for with my your his her our do does did not have has can could would will shall please this that there here very too or and but if when me him them some any no more than from by as been being had".split(" "));
const queries=en=>{const k=en.toLowerCase().replace(/[.!?]+$/,"");if(Q[k]||Q[en.toLowerCase()])return[Q[k]||Q[en.toLowerCase()]];
  const w=k.replace(/\(.*?\)/g,"").split(/[^a-z\-]+/).filter(x=>x&&!STOP.has(x));const a=w.slice(0,3).join(" ")||k;return[...new Set([a,w[w.length-1]||k])]};
const found={};
async function search(en){if(found[en])return found[en];
  for(const t of queries(en)){const r=await(await fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url&iiurlwidth=800&gsrsearch="+encodeURIComponent("filetype:bitmap "+t))).json();
    const list=Object.values(r.query?.pages||{}).sort((a,b)=>a.index-b.index).map(p=>p.imageinfo?.[0]).filter(x=>x&&x.thumburl);
    if(list.length)return found[en]=list}
  return[]}
S.ph=S.ph||{};
pic=k=>{const it=ALL.find(x=>x.et===k);return it?`<div class="ph" data-en="${encodeURIComponent(it.en)}" style="width:100%;text-align:center;margin-bottom:12px">Loading photo…</div>`:""};
fill=async function(){for(const el of document.querySelectorAll(".ph[data-en]")){const en=decodeURIComponent(el.dataset.en);
  try{const list=await search(en);if(!list.length){el.textContent="No photo found";continue}
    const p=list[(S.ph[en]||0)%list.length];
    el.innerHTML=`<img alt="" src="${p.thumburl}" style="width:100%;height:300px;object-fit:contain;border-radius:12px"><div><button class="spk">Wrong photo? Try another</button> <a href="${p.descriptionurl}" target="_blank" style="color:var(--mute)">Source</a></div>`;
    el.querySelector("button").onclick=()=>{S.ph[en]=((S.ph[en]||0)+1)%list.length;save();fill()}}catch(e){el.textContent="Photo needs internet"}}};
const prevShow=show;
show=function(){prevShow();const q=cur.qs[cur.i],bar=document.querySelector("#app .bar");if(!q||!bar)return;
  if(cur.i&&cur.L.id!=="exam"&&cur.L.id!=="sec")bar.insertAdjacentHTML("afterend",`<button class="spk" onclick="back(cur.i-1)">‹ Look back</button>`);
  if(q.speak&&(["type","build","say"].includes(q.t)&&!q.listen||q.t==="mc"&&q.hide&&!String(q.big).includes("<"))){bar.insertAdjacentHTML("afterend",pic(q.speak));fill()}};
home();
// progress bars and coloured matching pairs
const st=document.createElement("style");st.textContent=`.prog{height:22px;border-radius:11px;border:2px solid var(--line)}.meter{display:block;height:10px;background:var(--line);border-radius:5px;overflow:hidden;margin-top:6px}.meter i{display:block;height:100%;background:var(--ok)}.chap{padding:10px 14px;border-radius:14px;border:2px solid var(--line);font-weight:700}`;document.head.append(st);
const tint=p=>`linear-gradient(90deg,var(--okbg) ${p}%,var(--card) ${p}%)`;
const meter=p=>`<span class="meter"><i style="width:${p}%"></i></span>`;
const totals=units=>{const all=units.reduce((a,L)=>a+parts(L).length,0),done=units.reduce((a,L)=>a+Math.min(level(L),parts(L).length),0);return Math.round(100*done/(all||1))};
const prevHome=home;
home=function(){prevHome();const units=levelUnits(),path=document.querySelector(".path"),tiles=[...path.querySelectorAll(".lesson[onclick]")];
  tiles.forEach((b,i)=>{const p=totals([units[i]]);b.style.background=tint(p);b.querySelector(".tx").insertAdjacentHTML("beforeend",meter(p)+`<small>${p}% done</small>`)});
  for(let n=0;n*6<tiles.length;n++){const p=totals(units.slice(n*6,n*6+6));tiles[n*6].insertAdjacentHTML("beforebegin",`<div class="chap" style="background:${tint(p)}">Chapter ${n+1}: ${p}%${meter(p)}</div>`)}
  const all=totals(units);path.insertAdjacentHTML("beforebegin",`<div class="chap" style="background:${tint(all)};margin-bottom:12px">${lvl()} progress: ${all}%${meter(all)}</div>`)};
const COL=["#8e44ad","#2e9e4f","#14a3a8","#c99a06"];
const colour=j=>COL[j]||`hsl(${(j*137)%360} 65% 45%)`;
const paint=b=>{const c=colour(+b.dataset.j);b.style.background=`color-mix(in srgb, ${c} 28%, var(--card))`;b.style.boxShadow=`inset 8px 0 0 ${c}`};
const oldMatch=match;
match=function(q){const html=oldMatch(q);setTimeout(()=>document.querySelectorAll('.opt[data-k="et"]').forEach(paint));return html};
const oldMt=mt;
mt=function(b){oldMt(b);document.querySelectorAll(".opt[data-j]").forEach(x=>{if(x.disabled)paint(x)})};
home();
