delete VO.meelis;Object.assign(VO,{mari:"Katriin",vesta:"Marit",albert:"Heikko",kalev:"Robin"});
const css=document.createElement("style");css.textContent=`@import url('https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@400;700&display=swap');
body,button,input,select,textarea{font-family:'Comic Neue','Comic Sans MS',cursive!important}
h1,h2,h3{font-family:'Bangers','Comic Neue',cursive!important;letter-spacing:1.5px}
body{background-image:radial-gradient(rgba(128,128,128,.22) 1.5px,transparent 1.6px);background-size:12px 12px}
.lesson,.opt,.go,.spk,.intro,.end,.inp,.vs{border:3px solid currentColor!important;border-radius:12px!important;box-shadow:4px 4px 0 currentColor}
.opt.ok{border-color:#1a9c4b!important}.opt.bad{border-color:#d33!important}.opt.sel{border-color:var(--acc)!important}
.go:active,.opt:active,.lesson:active{transform:translate(3px,3px);box-shadow:1px 1px 0 currentColor}
.panel{border:4px solid #111;background:#ffe27a;color:#111;box-shadow:6px 6px 0 #111;padding:10px;margin:0 0 18px;border-radius:6px}
.panel:nth-of-type(3n+2){background:#a8e1ff}.panel:nth-of-type(3n){background:#ffc2d1}
.bubble{position:relative;background:#fff;color:#111;border:3px solid #111;border-radius:22px;padding:10px 14px;margin-bottom:12px;font-size:20px;font-weight:700}
.bubble:after{content:"";position:absolute;left:24px;bottom:-14px;border:7px solid transparent;border-top-color:#111}
.who{font-size:17px;font-weight:700}.face{font-size:44px;vertical-align:middle}`;document.head.append(css);
const cast=["mari","albert","vesta","kalev"],faces=["👩","🧔","👱‍♀️","👨‍🦱"];
const who=(k,n)=>[...new Set(k.lines.map(l=>l[0]))].indexOf(n)%4;
line=function(j){const k=cur.qs[cur.i].k,l=k.lines[j];speak(l[1],0,Object.keys(VO).find(v=>VO[v]===l[0])||cast[who(k,l[0])])};
function comic(k){return k.lines.map(([n,et,en],j)=>`<div class="panel">${k.art&&k.art[j]?`<div class="ph" data-w="${k.art[j]}" data-c="1" style="text-align:center;font-size:60px">🖼️</div>`:""}<div class="bubble"><span class="${k.hide?"tr":""}" ${k.hide?"hidden":""}>${et}</span><br><small class="tr" hidden>${en}</small></div><span class="face">${({Katriin:"👩",Marit:"👱‍♀️",Heikko:"🧔",Robin:"👨‍🦱"})[n]||faces[who(k,n)]}</span> <span class="who">${n}</span> <button class="spk" onclick="line(${j})">🔊</button></div>`).join("")+`<button class="spk" onclick="document.querySelectorAll('.tr').forEach(e=>e.hidden=!e.hidden)">Show text and translation</button><button class="go" onclick="next()">Answer questions</button>`}
function back(i){document.getElementById("look")?.remove();if(!cur||i<0)return;const q=cur.qs[i];
  const text=q.t==="talk"?q.k.lines.map(l=>`<p><b>${l[1]}</b><br>${l[2]}</p>`).join(""):q.t==="match"?q.pairs.map(p=>`<p><b>${p.et}</b>: ${p.en}</p>`).join(""):`<h2>${q.a||q.big}</h2><p>${q.en||q.prompt+" "+q.big}</p>`;
  const d=document.createElement("div");d.id="look";d.style.cssText="position:fixed;inset:0;z-index:20;overflow:auto;background:rgba(0,0,0,.75);padding:24px";
  d.innerHTML=`<div class="panel" style="max-width:520px;margin:auto"><p>Step ${i+1} of ${cur.i+1}</p>${text}<button class="spk" ${i?"":"disabled"} onclick="back(${i-1})">‹ Earlier</button> <button class="spk" ${i<cur.i-1?"":"disabled"} onclick="back(${i+1})">Later ›</button> <button class="spk" onclick="document.getElementById('look').remove()">Return to lesson</button></div>`;
  document.body.append(d)}
const oldShow=show;
show=function(){document.getElementById("look")?.remove();oldShow();const q=cur.qs[cur.i],bar=document.querySelector(".bar");
  if(!q||!bar)return;
  if(cur.i&&cur.L.id!=="exam"&&cur.L.id!=="sec")bar.insertAdjacentHTML("afterend",`<button class="spk" onclick="back(cur.i-1)">‹ Look back</button>`);
  if(q.t==="talk"){const btn=document.querySelector("#app .go");if(btn){let el=btn;while(el.parentElement.id!=="app")el=el.parentElement;
    const top=document.querySelector("#app .bar").outerHTML;document.getElementById("app").innerHTML=top+`<h2>Comic time!</h2>`+comic(q.k);fill()}}};
const STORY=(id,lines,art,qs)=>{const L=LESSONS.find(l=>l.id===id);if(L&&!L.talk)L.talk={lines:lines.split(";").map(x=>x.split("|")),art:art.split(" "),qs:qs.map(x=>x.split("|"))}};
STORY("food","Katriin|Mul on kõht tühi!|I am hungry!;Robin|Siin on leib ja juust.|Here is bread and cheese.;Katriin|Kas piima on ka?|Is there milk too?;Robin|Ei, aga vesi on.|No, but there is water.","Bread Cheese Milk Water",["What does Robin offer first?|Bread and cheese|Soup|Fish","What is there to drink?|Water|Milk|Juice"]);
STORY("family","Marit|See on minu pere.|This is my family.;Heikko|Kas sul on õde?|Do you have a sister?;Marit|Jah, ja mul on ka vend.|Yes, and I have a brother too.","Family Sister Brother",["Who has a sister?|Marit|Heikko|Nobody","Does Marit have a brother?|Yes|No|Two of them"]);
STORY("clothes","Heikko|Õues on külm.|It is cold outside.;Marit|Pane jope selga!|Put your jacket on!;Heikko|Kus mu müts on?|Where is my hat?;Marit|Tooli peal.|On the chair.","Winter Jacket Cap Chair",["Why the jacket?|It is cold|It is raining|It is late","Where is the hat?|On the chair|Under the bed|In the car"]);
STORY("ride","Robin|Millal buss tuleb?|When is the bus coming?;Katriin|Viie minuti pärast.|In five minutes.;Robin|Kas sul on pilet?|Do you have a ticket?;Katriin|Oi, ei ole!|Oh, no!","Bus Clock Ticket Surprise_(emotion)",["When does the bus come?|In five minutes|In an hour|Now","What is missing?|A ticket|A bag|A phone"]);
STORY("home","Katriin|Kus kass on?|Where is the cat?;Robin|Vaata voodi all!|Look under the bed!;Katriin|Ei ole. Aken on lahti!|Not there. The window is open!;Robin|Seal ta on, akna peal.|There it is, in the window.","Cat Bed Window Cat",["What are they looking for?|The cat|The key|The dog","Where is it found?|In the window|Under the bed|Behind the door"]);
home();
