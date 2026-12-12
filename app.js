"use strict";
const face=(x1,x2,y,my)=>`<circle cx="${x1}" cy="${y}" r="9" fill="#33261a"/><circle cx="${x2}" cy="${y}" r="9" fill="#33261a"/><ellipse cx="${x1-24}" cy="${y+20}" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="${x2+24}" cy="${y+20}" rx="16" ry="9" fill="#ffb3a0"/><path d="M${(x1+x2)/2-18} ${my} Q${(x1+x2)/2} ${my+16} ${(x1+x2)/2+18} ${my}" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`;
const CHARS={
 dumpling:{name:"Dumpling",unlock:0,sx:1.28,sy:.55,rise:.45,ease:"cubic-bezier(.2,2.2,.4,1)",label:"Original cartoon dumpling squishy character",svg:`<ellipse cx="150" cy="248" rx="105" ry="16" fill="#e8b07d"/><path d="M45 235 Q45 130 150 118 Q255 130 255 235 Q255 252 235 252 L65 252 Q45 252 45 235Z" fill="#fff3d6" stroke="#d99a55" stroke-width="5"/><path d="M70 150 Q90 112 112 146 Q128 104 150 142 Q172 104 188 146 Q210 112 230 150" fill="none" stroke="#d99a55" stroke-width="9" stroke-linecap="round"/>${face(112,188,198,216)}`},
 butter:{name:"Butter",unlock:0,sx:1.22,sy:.6,rise:1.4,ease:"cubic-bezier(.25,.8,.35,1)",label:"Original cartoon butter squishy character, slow-rising",svg:`<ellipse cx="150" cy="250" rx="105" ry="15" fill="#e8d28a"/><rect x="55" y="120" width="190" height="125" rx="28" fill="#ffe066" stroke="#e0aa2e" stroke-width="5"/><path d="M55 150 Q110 128 160 148 Q215 168 245 142 L245 120 L55 120Z" fill="#fff0a6"/>${face(112,188,190,208)}`},
 cheese:{name:"Cheese",unlock:0,sx:1.18,sy:.62,rise:.9,ease:"cubic-bezier(.3,1.4,.4,1)",label:"Original cartoon cheese squishy character",svg:`<ellipse cx="150" cy="250" rx="110" ry="15" fill="#e8b07d"/><path d="M38 245 L150 105 L262 245 Q262 258 245 258 L55 258 Q38 258 38 245Z" fill="#ffc93c" stroke="#e08a1e" stroke-width="5" stroke-linejoin="round"/><circle cx="105" cy="218" r="17" fill="#f2a71b"/><circle cx="205" cy="228" r="13" fill="#f2a71b"/><circle cx="168" cy="168" r="11" fill="#f2a71b"/>${face(128,176,200,222)}`},
 noodle:{name:"Noodle",unlock:25,sx:.78,sy:1.32,rise:.7,ease:"cubic-bezier(.2,2.6,.3,1)",label:"Original cartoon noodle squishy character, stretchy",svg:`<ellipse cx="150" cy="256" rx="95" ry="14" fill="#d9c7a7"/><path d="M62 238 Q62 200 92 200 L208 200 Q238 200 238 238 Q238 254 220 254 L80 254 Q62 254 62 238Z" fill="#7fb3d5" stroke="#4a7ca5" stroke-width="5"/><path d="M78 202 Q70 150 105 138 Q88 108 128 104 Q150 76 176 102 Q214 100 202 134 Q238 148 222 202" fill="none" stroke="#f7dc6f" stroke-width="17" stroke-linecap="round"/><path d="M105 200 Q100 160 140 152 Q180 160 196 200" fill="none" stroke="#f2c94c" stroke-width="13" stroke-linecap="round"/>${face(126,176,226,240)}`},
 frog:{name:"Frog",unlock:75,sx:1.34,sy:.5,rise:.32,ease:"cubic-bezier(.2,3,.3,1)",label:"Original cartoon frog squishy character, bouncy",svg:`<ellipse cx="150" cy="252" rx="105" ry="15" fill="#a9cfa0"/><circle cx="96" cy="118" r="30" fill="#7ed37e" stroke="#3e9b4f" stroke-width="5"/><circle cx="204" cy="118" r="30" fill="#7ed37e" stroke="#3e9b4f" stroke-width="5"/><circle cx="96" cy="118" r="13" fill="#fff"/><circle cx="204" cy="118" r="13" fill="#fff"/><circle cx="96" cy="120" r="7" fill="#33261a"/><circle cx="204" cy="120" r="7" fill="#33261a"/><ellipse cx="150" cy="198" rx="108" ry="62" fill="#8fe388" stroke="#3e9b4f" stroke-width="5"/><ellipse cx="150" cy="222" rx="62" ry="34" fill="#eaffd6"/>${face(118,182,188,206)}`},
 cupcake:{name:"Cupcake",unlock:150,sx:1.24,sy:.58,rise:.65,ease:"cubic-bezier(.2,2,.4,1)",label:"Original cartoon cupcake squishy character",svg:`<ellipse cx="150" cy="256" rx="95" ry="14" fill="#e8b7c8"/><path d="M78 190 L222 190 L202 254 L98 254Z" fill="#f28bb4" stroke="#c75b8a" stroke-width="5" stroke-linejoin="round"/><path d="M104 196 L112 248 M150 196 L150 248 M196 196 L188 248" stroke="#c75b8a" stroke-width="5"/><path d="M66 192 Q52 148 96 140 Q86 104 128 104 Q140 72 168 94 Q208 84 204 122 Q244 132 234 192Z" fill="#fff0f6" stroke="#e8a2c0" stroke-width="5"/><circle cx="150" cy="82" r="17" fill="#e5484d" stroke="#b02a30" stroke-width="4"/><circle cx="104" cy="142" r="6" fill="#7fb3d5"/><circle cx="196" cy="146" r="6" fill="#f2c94c"/><circle cx="150" cy="128" r="6" fill="#8fe388"/>${face(124,178,218,232)}`},
 spider:{name:"Spider",unlock:300,sx:1.3,sy:.52,rise:.38,ease:"cubic-bezier(.2,2.8,.3,1)",label:"Original cartoon glitter spider squishy character, bouncy",svg:`<ellipse cx="150" cy="254" rx="100" ry="14" fill="#c9b8e8"/><g stroke="#5b4a8a" stroke-width="11" stroke-linecap="round" fill="none"><path d="M78 180 Q34 160 30 118"/><path d="M74 208 Q28 204 18 168"/><path d="M82 232 Q40 244 34 268"/><path d="M222 180 Q266 160 270 118"/><path d="M226 208 Q272 204 282 168"/><path d="M218 232 Q260 244 266 268"/></g><circle cx="150" cy="196" r="72" fill="#8e7cc3" stroke="#5b4a8a" stroke-width="5"/><circle cx="116" cy="158" r="7" fill="#ffe066"/><circle cx="188" cy="146" r="6" fill="#ffb3e2"/><circle cx="206" cy="196" r="7" fill="#a0e7ff"/><circle cx="96" cy="216" r="6" fill="#ffe066"/>${face(122,178,192,212)}`},
 peach:{name:"Peach",unlock:450,sx:1.26,sy:.57,rise:.8,ease:"cubic-bezier(.25,1.6,.35,1)",label:"Original cartoon peach squishy character, soft and velvety",svg:`<ellipse cx="150" cy="254" rx="95" ry="14" fill="#f3c6b3"/><path d="M150 108 Q186 78 224 112 Q262 148 244 204 Q228 254 178 258 Q162 259 150 250 Q138 259 122 258 Q72 254 56 204 Q38 148 76 112 Q114 78 150 108Z" fill="#ffb59e" stroke="#e07856" stroke-width="5"/><path d="M150 112 Q132 160 140 210 Q144 236 150 248" fill="none" stroke="#e07856" stroke-width="5" stroke-linecap="round"/><path d="M152 100 Q176 62 220 66 Q214 104 172 110 Q158 110 152 100Z" fill="#7ed37e" stroke="#3e9b4f" stroke-width="4"/><ellipse cx="104" cy="156" rx="26" ry="38" fill="#ffd3c2" opacity=".8"/>${face(118,184,196,214)}`},
 panda:{name:"Panda",unlock:650,sx:1.32,sy:.52,rise:.5,ease:"cubic-bezier(.2,2.4,.3,1)",label:"Original cartoon panda squishy character, plush and round",svg:`<ellipse cx="150" cy="254" rx="100" ry="14" fill="#d8d2c8"/><circle cx="78" cy="112" r="34" fill="#33261a"/><circle cx="222" cy="112" r="34" fill="#33261a"/><circle cx="78" cy="112" r="15" fill="#5a4a3a"/><circle cx="222" cy="112" r="15" fill="#5a4a3a"/><ellipse cx="150" cy="190" rx="104" ry="74" fill="#fffaf2" stroke="#33261a" stroke-width="5"/><ellipse cx="108" cy="182" rx="24" ry="30" fill="#33261a" transform="rotate(-18 108 182)"/><ellipse cx="192" cy="182" rx="24" ry="30" fill="#33261a" transform="rotate(18 192 182)"/><circle cx="110" cy="180" r="9" fill="#fff"/><circle cx="190" cy="180" r="9" fill="#fff"/><circle cx="110" cy="182" r="5" fill="#33261a"/><circle cx="190" cy="182" r="5" fill="#33261a"/><ellipse cx="88" cy="222" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="212" cy="222" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="150" cy="214" rx="11" ry="8" fill="#33261a"/><path d="M132 234 Q150 248 168 234" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`},
 star:{name:"Star",unlock:900,sx:1.2,sy:.6,rise:.42,ease:"cubic-bezier(.2,2.9,.3,1)",label:"Original cartoon star squishy character, sparkly and bouncy",svg:`<ellipse cx="150" cy="258" rx="90" ry="13" fill="#e8d28a"/><path d="M150 58 L178 132 L256 136 L194 184 L216 260 L150 216 L84 260 L106 184 L44 136 L122 132Z" fill="#ffd93c" stroke="#e0a81e" stroke-width="5" stroke-linejoin="round"/><circle cx="118" cy="120" r="6" fill="#fff3a6"/><circle cx="196" cy="158" r="5" fill="#fff3a6"/><circle cx="150" cy="96" r="5" fill="#fff3a6"/>${face(126,176,168,186)}`}
};
const RANKS=[[0,"Squish Rookie"],[50,"Squish Squeezer"],[120,"Squish Fan"],[250,"Squish Pro"],[400,"Squish Star"],[600,"Squish Champion"],[900,"Squish Hero"],[1300,"Squish Legend"],[1900,"Squish Master"],[2800,"Squish Grand Master"]];
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem("squishlab2-"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("squishlab2-"+k,JSON.stringify(v))}catch(e){}}};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
let current="dumpling",golden=false,activePointer=null,keyHeld=false,lastHaptic=0,lastPickerPaint=0;
let total=store.get("total",0),score=store.get("score",0),best=store.get("best",0),bestScore=store.get("bestscore",0);
let streak=0,last=0,meter=0,goldenTimer=0,lastAnnounce=0;
let charCounts=store.get("charcounts",{});
const today=new Date().toISOString().slice(0,10);
let daily=store.get("daily",{date:today,n:0,goalMet:false});
if(daily.date!==today)daily={date:today,n:0,goalMet:false};
let dayStreak=store.get("daystreak",{last:"",n:0});

const picker=$("picker");
if(picker)Object.entries(CHARS).forEach(([key,c])=>{
 const b=document.createElement("button");b.type="button";b.className="pick";b.dataset.char=key;
 b.addEventListener("click",()=>{if(total>=c.unlock)setChar(key)});
 picker.append(b);
});
function refreshPicker(){
 document.querySelectorAll(".pick").forEach(b=>{
  const key=b.dataset.char,c=CHARS[key],locked=total<c.unlock,n=charCounts[key]||0;
  b.disabled=locked;b.classList.toggle("active",key===current);b.classList.toggle("locked",locked);
  b.innerHTML=locked
   ?`🔒 ${c.name}<small>unlock at ${c.unlock} · ${total}/${c.unlock}</small>`
   :`${c.name}<small>${n} squish${n===1?"":"es"}</small>`;
  b.setAttribute("aria-label",locked?`${c.name} locked, ${c.unlock-total} more squishes to unlock`:`Play as ${c.name}, ${n} squishes so far`);
 });
 if(!$("nextunlock"))return;
 const next=Object.values(CHARS).filter(c=>total<c.unlock).sort((a,b)=>a.unlock-b.unlock)[0];
 $("nextunlock").textContent=next?`🔓 Next unlock: ${next.name} squishy in ${next.unlock-total} squish${next.unlock-total===1?"":"es"} (${total}/${next.unlock})`:"🏆 All 10 characters unlocked!";
 const prevUnlock=Math.max(0,...Object.values(CHARS).map(c=>c.unlock).filter(u=>u<=total));
 $("unlockfill").style.width=(next?Math.round((total-prevUnlock)/(next.unlock-prevUnlock)*100):100)+"%";
}
function setChar(name){
 if(!$("body"))return;
 current=name;const c=CHARS[name];
 $("body").innerHTML=c.svg;$("squishy").setAttribute("aria-label",c.label);
 const st=$("stage").style;st.setProperty("--sx",c.sx);st.setProperty("--sy",c.sy);
 st.setProperty("--rise",c.rise+"s");st.setProperty("--ease",c.ease);refreshPicker();
}
function rankInfo(){
 let i=0;RANKS.forEach((r,j)=>{if(total>=r[0])i=j});
 const next=RANKS[i+1];return{name:RANKS[i][1],next,pct:next?Math.round((total-RANKS[i][0])/(next[0]-RANKS[i][0])*100):100};
}
function render(){
 if(!$("score"))return;
 $("score").textContent=score;$("count").textContent=total;
 $("combo").textContent="x"+multiplier();$("best").textContent=best;$("bestscore").textContent=bestScore;
 $("combofill").style.width=meter+"%";
 const r=rankInfo();$("rank").textContent=r.name;$("rankfill").style.width=r.pct+"%";
 $("ranktrack").setAttribute("aria-valuenow",r.pct);
 $("ranknext").textContent=r.next?`${r.next[0]-total} squishes to ${r.next[1]}`:"Top rank!";
 $("daily").textContent=`${Math.min(daily.n,100)} / 100 squishes`+(daily.goalMet?" — goal smashed!":"");
 $("daystreak").textContent=dayStreak.n>0?`· ${dayStreak.n}-day goal streak`:"";
 $("daily").parentElement.classList.toggle("goal-done",daily.goalMet);
}
function announce(msg){if(!$("announcer"))return;const now=Date.now();if(now-lastAnnounce<4000)return;lastAnnounce=now;$("announcer").textContent=msg}
function celebrate(msg){
 const el=$("celebrate");if(!el)return;el.textContent=msg;el.hidden=false;announce(msg);
 clearTimeout(celebrate.t);celebrate.t=setTimeout(()=>{el.hidden=true},4500);
 confetti();
}
function capBox(box,max){while(box.children.length>=max)box.firstElementChild.remove()}
function confetti(){
 if(reduced||!$("particles"))return;const box=$("particles");capBox(box,70);const colors=["#e5484d","#f08c2e","#ffd166","#8fe388","#a0e7ff","#ffb3e2"];
 for(let i=0;i<40;i++){
  const p=document.createElement("span");p.className="particle confetti";
  p.style.background=colors[i%colors.length];p.style.left=(15+Math.random()*70)+"%";p.style.top="8%";box.append(p);
  p.animate([{transform:"translateY(0) rotate(0)",opacity:1},
   {transform:`translate(${(Math.random()-.5)*160}px,${180+Math.random()*140}px) rotate(${Math.random()*540-270}deg)`,opacity:0}],
   {duration:900+Math.random()*600,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=()=>p.remove();
 }
}
function popup(x,y,text,gold){
 if(reduced||!$("popups"))return;capBox($("popups"),8);const el=document.createElement("span");
 el.className="popup"+(gold?" goldpop":"");el.textContent=text;
 el.style.left=x+"%";el.style.top=y+"%";$("popups").append(el);
 el.animate([{transform:"translate(-50%,-50%) scale(.8)",opacity:0},
  {transform:"translate(-50%,-90%) scale(1.15)",opacity:1,offset:.25},
  {transform:"translate(-50%,-190%) scale(1)",opacity:0}],
  {duration:gold?1200:800,easing:"ease-out"}).onfinish=()=>el.remove();
}
function multiplier(){return 1+Math.floor(meter/25)}
setInterval(()=>{if(meter>0){meter=Math.max(0,meter-4);render()}},200);
function save(){store.set("charcounts",charCounts);store.set("total",total);store.set("score",score);store.set("best",best);store.set("bestscore",bestScore);store.set("daily",daily);store.set("daystreak",dayStreak)}
function beep(gold){
 if(!$("sound")||!$("sound").checked)return;
 try{const ctx=beep.ctx||(beep.ctx=new(window.AudioContext||window.webkitAudioContext)());
 const o=ctx.createOscillator(),g=ctx.createGain();
 o.frequency.setValueAtTime(gold?880:420,ctx.currentTime);
 o.frequency.exponentialRampToValueAtTime(gold?1320:140,ctx.currentTime+.16);
 g.gain.setValueAtTime(.12,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.2);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.22)}catch(e){}
}
function particles(gold){
 if(reduced||!$("particles"))return;const box=$("particles");capBox(box,60);const colors=gold?["#ffd700","#fff3a6","#f2c94c"]:["#ffb3a0","#ffd166","#8fe388","#a0e7ff","#ffb3e2"];
 for(let i=0;i<(gold?26:12);i++){
  const p=document.createElement("span");p.className="particle";
  p.style.background=colors[i%colors.length];p.style.left="50%";p.style.top="55%";box.append(p);
  const a=Math.random()*Math.PI*2,d=70+Math.random()*110;
  p.animate([{transform:"translate(-50%,-50%) scale(1)",opacity:1},
   {transform:`translate(${Math.cos(a)*d-6}px,${Math.sin(a)*d-40}px) scale(.2)`,opacity:0}],
   {duration:550+Math.random()*350,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=()=>p.remove();
 }
}
/* v4 haptics: fired first in press(), same frame as the squish starts.
   Normal taps coalesce under 45ms so rapid tapping never queues a buzz
   backlog; golden/unlock/rank override instantly (cancel, then pulse). */
function haptic(kind){
 if(reduced||!navigator.vibrate)return;
 const now=performance.now();
 if(kind==="tap"&&now-lastHaptic<45)return;
 lastHaptic=now;
 try{navigator.vibrate(0);
  navigator.vibrate(kind==="unlock"?[25,40,25,40,60]:kind==="golden"?[20,30,35]:14);
 }catch(err){}
}
/* v4 animation: Web Animations API only — no CSS transition on #body, so
   nothing fights. Every press/release cancels in-flight animations and
   starts from the CURRENT computed transform, so 10 taps/sec restarts
   cleanly, never sticks squished, never snaps. */
function bodyTransform(){if(!$("body"))return"scale(1,1)";const t=getComputedStyle($("body")).transform;return t==="none"?"scale(1,1)":t}
function animateSquish(){
 if(reduced||!$("body"))return;const c=CHARS[current],el=$("body"),from=bodyTransform();
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([{transform:from},{transform:`scale(${c.sx},${c.sy})`}],
  {duration:90,easing:"ease-out",fill:"forwards"});
}
function animateRelease(){
 const el=$("body");if(!el)return;if(reduced){el.getAnimations().forEach(a=>a.cancel());return}
 const c=CHARS[current],from=bodyTransform();
 el.getAnimations().forEach(a=>a.cancel());
 const anim=el.animate([{transform:from},{transform:"scale(1,1)"}],
  {duration:Math.round(c.rise*1000),easing:c.ease,fill:"forwards"});
 anim.onfinish=()=>anim.cancel(); /* clear fill: back to natural state */
}
function press(e){
 /* Exactly-once counting: one active pointer (second finger ignored)
    or one held key. Repeat keydowns and extra pointers return early. */
 if(e&&e.pointerId!==undefined){
  if(activePointer!==null||keyHeld)return;
  activePointer=e.pointerId;
  try{stage.setPointerCapture(e.pointerId)}catch(err){}
 }else{
  if(keyHeld||activePointer!==null)return;
  keyHeld=true;
 }
 if(e&&e.cancelable)e.preventDefault();
 const wasGolden=golden;
 haptic(wasGolden?"golden":"tap");   /* same frame, before DOM work */
 animateSquish();
 const now=Date.now();streak=(now-last<1200)?streak+1:1;last=now;best=Math.max(best,streak);
 const before=total,rankBefore=rankInfo().name;total+=1;meter=Math.min(100,meter+18);
 charCounts[current]=(charCounts[current]||0)+1;
 const mult=multiplier(),gained=mult*(wasGolden?10:1);
 score+=gained;bestScore=Math.max(bestScore,score);
 const rect=$("stage").getBoundingClientRect();
 const px=(e&&e.clientX)?Math.min(92,Math.max(8,(e.clientX-rect.left)/rect.width*100)):50;
 const py=(e&&e.clientY)?Math.min(85,Math.max(12,(e.clientY-rect.top)/rect.height*100)):42;
 popup(px,py,`+${gained}${mult>1?" x"+mult:""}${wasGolden?" GOLDEN!":""}`,wasGolden);
 if(wasGolden){$("goldmsg").textContent=`Golden squish caught! +${gained} points`;golden=false;clearTimeout(goldenTimer);$("stage").classList.remove("golden");announce(`Golden squish, plus ${gained} points, score ${score}`)}
 else if(total>20&&Math.random()<.04){golden=true;$("stage").classList.add("golden");
  $("goldmsg").textContent="✨ GOLDEN SQUISH! Squish now for 10x points — it fades in 6 seconds!";
  announce("A golden squish appeared. Squish now for ten times points.");
  clearTimeout(goldenTimer);goldenTimer=setTimeout(()=>{if(golden){golden=false;$("stage").classList.remove("golden");$("goldmsg").textContent="The golden squish faded away… keep squishing for another!"}},6000)}
 daily.n+=1;
 if(daily.n>=100&&!daily.goalMet){daily.goalMet=true;celebrate("Daily goal smashed — 100 squishes today! 🎉");
  const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
  dayStreak={last:today,n:dayStreak.last===y?dayStreak.n+1:1};}
 let unlockedNow=false;
 Object.entries(CHARS).forEach(([k,c])=>{
  if(before<c.unlock&&total>=c.unlock){unlockedNow=true;$("unlockmsg").textContent=`Unlocked: ${c.name} squishy! Tap its button above to play.`;celebrate(`New character unlocked: ${c.name} squishy! 🎉`)}
 });
 if(unlockedNow)haptic("unlock");
 if(rankInfo().name!==rankBefore){celebrate(`Rank up! You are now a ${rankInfo().name}! 🏆`);if(!unlockedNow)haptic("golden")}
 else if(total%50===0)announce(`${total} squishes, score ${score}`);
 particles(gained>=10);beep(gained>=10);save();render();
 /* Picker repaint is the heaviest DOM work per tap: throttle it during
    rapid tapping, but always repaint instantly on an unlock. */
 if(unlockedNow||now-lastPickerPaint>400){lastPickerPaint=now;refreshPicker()}
}
function release(e){
 if(e&&e.pointerId!==undefined){
  if(e.pointerId!==activePointer)return;   /* second finger lifting: ignore */
  activePointer=null;
 }else{
  if(!keyHeld)return;
  keyHeld=false;
 }
 animateRelease();
}
const stage=$("stage");
if(stage){stage.addEventListener("pointerdown",press);
stage.addEventListener("pointerup",release);
stage.addEventListener("pointercancel",release);
stage.addEventListener("lostpointercapture",release);
addEventListener("pointerup",release);addEventListener("pointercancel",release);
stage.addEventListener("contextmenu",e=>e.preventDefault());
stage.addEventListener("keydown",e=>{if((e.code==="Space"||e.code==="Enter")&&!e.repeat)press(e)});
stage.addEventListener("keyup",e=>{if(e.code==="Space"||e.code==="Enter")release(e)});
addEventListener("blur",()=>{activePointer=null;keyHeld=false;animateRelease()});}

if($("share"))$("share").addEventListener("click",async()=>{
 const text=`I'm a ${rankInfo().name} at Squish Lab: ${score} points, ${total} squishes, best streak ${best}. 10 characters to unlock, dumpling to panda — which squishy wins? https://squish-lab-pearl.vercel.app/`;
 try{await navigator.clipboard.writeText(text);$("shared").textContent="Copied! Paste it anywhere."}
 catch(e){$("shared").textContent=text}
});

/* Tier votes — local device only, honest labelling in page copy */
let votes=store.get("votes",{});
function renderVotes(){
 let top=null;
 document.querySelectorAll(".vote").forEach(b=>{
  const n=votes[b.dataset.vote]||0;b.querySelector("span").textContent=n;
  b.classList.toggle("voted",n>0);if(n>0&&(!top||n>votes[top]))top=b.dataset.vote;
 });
 if($("mypick"))$("mypick").textContent=top?`Your top pick on this device: ${CHARS[top].name} squishy (${votes[top]} vote${votes[top]>1?"s":""}).`:"";
}
document.querySelectorAll(".vote").forEach(b=>b.addEventListener("click",()=>{
 votes[b.dataset.vote]=(votes[b.dataset.vote]||0)+1;store.set("votes",votes);renderVotes();
}));

/* Quiz */
const QUIZ=[
 {q:"Pick a snack texture:",opts:[["Soft and pillowy","dumpling"],["Smooth and melty","butter"],["Firm with a poke","cheese"],["Bouncy and springy","frog"]]},
 {q:"Your ideal afternoon:",opts:[["Collecting cute things","dumpling"],["Slow, cosy, no rush","butter"],["Baking something sweet","cupcake"],["Outside by a pond","frog"]]},
 {q:"Pick a superpower:",opts:[["Stretch like noodles","noodle"],["Glow in the dark","spider"],["Always land on your feet","frog"],["Turn anything cosy","butter"]]},
 {q:"Your friends describe you as:",opts:[["The collectible favourite","dumpling"],["Sweet and cheerful","cupcake"],["A little bit spooky","spider"],["Full of holes in your plans, still great","cheese"]]},
 {q:"Pick a colour palette:",opts:[["Peachy pink and cream","peach"],["Black, white and cosy","panda"],["Golden yellow sparkle","star"],["Mint green and fresh","frog"]]},
 {q:"Your perfect weekend plan:",opts:[["Farmers market fruit hunt","peach"],["A long nap, no regrets","panda"],["Stargazing with snacks","star"],["Baking cupcakes for friends","cupcake"]]},
 {q:"Pick a texture:",opts:[["Velvety and soft","peach"],["Plush and huggable","panda"],["Sparkly and smooth","star"],["Stretchy and silly","noodle"]]},
 {q:"Your energy is mostly:",opts:[["Calm and unhurried","panda"],["Sunny and upbeat","star"],["Sweet and gentle","peach"],["Spooky-cute and mysterious","spider"]]}
];
const BLURB={dumpling:"the collectible icon — soft, classic, everyone's favourite",butter:"slow-rising and cosy — you take your time and it pays off",cheese:"firm, funny and full of character",noodle:"stretchy, silly and impossible to pin down",frog:"bouncy, cheerful and quick to spring back",cupcake:"sweet, soft and a little bit fancy",spider:"glittery, spooky-cute and one of a kind",peach:"soft, velvety and sweet — a slow, sunny squeeze",panda:"plush, calm and round — professional napper energy",star:"sparkly and sunny — you light up the shelf"};
let answers=new Array(QUIZ.length).fill(null),quizResult=null;
function renderQuiz(){
 if(!$("quizbox"))return;
 const done=answers.filter(a=>a!==null).length;
 $("quizprogress").textContent=done===QUIZ.length?`All ${QUIZ.length} answered — your match is below!`:`Question ${Math.min(done+1,QUIZ.length)} of ${QUIZ.length} · ${done} answered`;
 $("quizfill").style.width=Math.round(done/QUIZ.length*100)+"%";
 const box=$("quizbox");box.innerHTML="";
 QUIZ.forEach((item,qi)=>{
  const p=document.createElement("p");p.className="q";p.textContent=`${qi+1}. ${item.q}`;box.append(p);
  const row=document.createElement("div");row.className="opts";
  item.opts.forEach(([label,char])=>{
   const b=document.createElement("button");b.type="button";b.className="opt"+(answers[qi]===char?" sel":"");
   b.textContent=label;b.setAttribute("aria-pressed",answers[qi]===char);
   b.addEventListener("click",()=>{answers[qi]=char;renderQuiz();maybeResult()});
   row.append(b);
  });box.append(row);
 });
}
function maybeResult(){
 if(!$("quizresult")||answers.includes(null))return;
 const tally={};answers.forEach(a=>tally[a]=(tally[a]||0)+1);
 quizResult=Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0];
 $("quizresult").textContent=`You are the ${CHARS[quizResult].name} squishy — ${BLURB[quizResult]}.`;
 if($("quizpeak"))$("quizpeak").hidden=false;drawShareCard();
}
if($("quizshare"))$("quizshare").addEventListener("click",async()=>{
 if(!quizResult)return;
 const text=quizText();
 try{await navigator.clipboard.writeText(text);$("quizresult").textContent+=" Copied — paste it anywhere!"}
 catch(e){$("quizresult").textContent=text}
});

/* v11: quiz share card — canvas PNG, URL burned in, Web Share + download */
function wrapText(ctx,text,x,y,maxW,lineH){const words=text.split(" ");let line="",yy=y;
 for(const w of words){const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,yy);line=w;yy+=lineH}else line=t}
 if(line)ctx.fillText(line,x,yy);return yy}
async function drawShareCard(){
 const cv=$("sharecard");if(!cv||!quizResult)return;const ctx=cv.getContext("2d");
 const W=cv.width,H=cv.height,c=CHARS[quizResult];
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ffe9c9");g.addColorStop(1,"#fff7e8");
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle="#f08c2e";ctx.lineWidth=18;ctx.strokeRect(24,24,W-48,H-48);
 ctx.textAlign="center";ctx.fillStyle="#d96c2c";
 ctx.font="900 54px system-ui,sans-serif";ctx.fillText("S Q U I S H   L A B",W/2,130);
 ctx.fillStyle="#33261a";ctx.font="800 58px system-ui,sans-serif";
 ctx.fillText("Which squishy are you?",W/2,215);
 try{
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${c.svg}</svg>`;
  const img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});
  ctx.drawImage(img,W/2-300,250,600,600);
 }catch(e){}
 ctx.fillStyle="#33261a";ctx.font="900 92px system-ui,sans-serif";
 wrapText(ctx,"I'm the "+c.name+" squishy!",W/2,960,W-160,100);
 ctx.font="700 48px system-ui,sans-serif";ctx.fillStyle="#7a3c08";
 wrapText(ctx,BLURB[quizResult]+".",W/2,1065,W-180,58);
 ctx.fillStyle="#e5484d";ctx.font="900 50px system-ui,sans-serif";
 wrapText(ctx,"Send this to someone who'd get the opposite!",W/2,1195,W-160,58);
 ctx.fillStyle="#33261a";ctx.font="900 46px system-ui,sans-serif";
 ctx.fillText("squish-lab-pearl.vercel.app",W/2,1300);
}
function cardBlob(){return new Promise(res=>{const cv=$("sharecard");cv?cv.toBlob(res,"image/png"):res(null)})}
function quizText(){return `I got ${CHARS[quizResult].name} squishy in the Squish Lab quiz — ${BLURB[quizResult]}. Which squishy are you? Send this to someone who'd get the opposite! https://squish-lab-pearl.vercel.app/#quiz`}
if($("carddownload"))$("carddownload").addEventListener("click",async()=>{
 if(!quizResult)return;await drawShareCard();const blob=await cardBlob();if(!blob)return;
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="squish-lab-"+quizResult+"-quiz-card.png";a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 $("cardmsg").textContent="Saved! Post it anywhere — the link is on the card.";
});
if($("cardshare"))$("cardshare").addEventListener("click",async()=>{
 if(!quizResult)return;await drawShareCard();const blob=await cardBlob();
 const file=blob?new File([blob],"squish-lab-"+quizResult+"-quiz-card.png",{type:"image/png"}):null;
 try{
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({files:[file],title:"Squish Lab quiz",text:quizText()});
   $("cardmsg").textContent="Shared — challenge sent!";return;
  }
  if(navigator.share){await navigator.share({title:"Squish Lab quiz",text:quizText(),url:"https://squish-lab-pearl.vercel.app/#quiz"});return;}
  throw new Error("no-share");
 }catch(e){
  if(e&&e.name==="AbortError")return;
  try{await navigator.clipboard.writeText(quizText());$("cardmsg").textContent="Sharing isn't available here — result copied, or tap Download PNG."}
  catch(_){$("cardmsg").textContent=quizText()}
 }
});
if($("quizreset"))$("quizreset").addEventListener("click",()=>{
 answers=new Array(QUIZ.length).fill(null);quizResult=null;
 $("quizresult").textContent="";if($("quizpeak"))$("quizpeak").hidden=true;renderQuiz();
});

/* Collection tracker */
const ITEMS=["Dumpling squishy (classic)","Dumpling squishy (glitter)","Butter squishy","Cheese squishy",
 "Noodle squishy","Frog squishy","Cupcake squishy","Glitter spider squishy","Mini squishy multipack",
 "Steamer basket set","Slow-rising squishy","Crunchy squishy","Scented squishy","Giant squishy",
 "Peach squishy","Panda squishy","Star squishy"];
const list=$("checklist"),saved=store.get("collection",[]);
function progress(){
 if(!list)return;
 const n=list.querySelectorAll("input:checked").length;
 $("progress").textContent=`${n} of ${ITEMS.length} collected`+(n===ITEMS.length?" — full set!":"");
}
if(list)ITEMS.forEach((item,i)=>{
 const label=document.createElement("label"),box=document.createElement("input");
 box.type="checkbox";box.checked=saved.includes(i);
 box.addEventListener("change",()=>{
  store.set("collection",[...list.querySelectorAll("input")].map((b,j)=>b.checked?j:-1).filter(j=>j>=0));
  progress();
 });
 label.append(box," "+item);list.append(label);
});
progress();renderVotes();renderQuiz();if($("stage")){setChar("dumpling");render();}

/* Leaderboard submit: username only, no account. Server keeps best score per name. */
(function(){
 const form=$("lbform"); if(!form)return;
 const nameInput=$("lbname"),msg=$("lbmsg");
 try{const saved=localStorage.getItem("squishlab2-username"); if(saved)nameInput.value=saved;}catch(e){}
 form.addEventListener("submit",async(ev)=>{
  ev.preventDefault();
  const name=nameInput.value.trim();
  if(total<1){msg.textContent="Squish at least once first, then add your score! 🥟";return;}
  msg.textContent="Adding your score…";
  try{
   const r=await fetch("/api/leaderboard",{method:"POST",headers:{"Content-Type":"application/json"},
     body:JSON.stringify({name,score:bestScore||score,squishes:total,website:$("lbwebsite").value})});
   const d=await r.json();
   if(!r.ok){msg.textContent=d.error||"Couldn't add your score — try again.";return;}
   try{localStorage.setItem("squishlab2-username",name);}catch(e){}
   const submitted=bestScore||score,prevBest=store.get("submittedbest",0),isPB=submitted>prevBest;
   if(isPB)store.set("submittedbest",submitted);
   msg.innerHTML=d.place
     ?`🏆 You're #${d.place} on the <a href="/leaderboard/">leaderboard</a>${d.improved?"":" — squish more to climb"}!`
     :`Score saved! See the <a href="/leaderboard/">leaderboard</a>.`;
   const peak=$("lbpeak");
   if(peak){
     peak.hidden=false;peak.dataset.place=d.place||"";peak.dataset.score=submitted;peak.dataset.name=name;
     const near=$("lbnearby");
     near.textContent=(isPB?"🎉 New personal best: ":"Personal best: ")+Math.max(submitted,prevBest).toLocaleString()+" points"+(d.place?` · #${d.place} on the board`:"")+". Checking who's near you…";
     try{
       const lr=await fetch("/api/leaderboard");const ld=await lr.json();
       const i=(ld.entries||[]).findIndex(e=>e.name.toLowerCase()===name.toLowerCase());
       if(i>=0){
         const me=ld.entries[i],above=ld.entries[i-1],below=ld.entries[i+1];
         near.textContent=(isPB?"🎉 New personal best: ":"Personal best: ")+Math.max(submitted,prevBest,me.score).toLocaleString()+" points · You're #"+me.place+" of "+ld.total
           +(above?` — ${(above.score-me.score+1).toLocaleString()} more points to pass ${above.name}!`:" — top of the board, defend it!")
           +(below?` ${below.name} is right behind you at ${below.score.toLocaleString()}.`:"");
       }
     }catch(e){}
   }
  }catch(e){msg.textContent="Leaderboard is taking a breather — try again in a minute.";}
 });
})();

if($("lbshare"))$("lbshare").addEventListener("click",async()=>{
 const peak=$("lbpeak"),place=peak?peak.dataset.place:"",sc=peak?peak.dataset.score:"";
 const text=`I'm #${place||"?"} on the Squish Lab leaderboard with ${Number(sc||0).toLocaleString()} points! Can you beat me? Squish the dumpling, catch golden squishes, claim your spot: https://squish-lab-pearl.vercel.app/leaderboard/`;
 try{
  if(navigator.share){await navigator.share({title:"Squish Lab leaderboard",text,url:"https://squish-lab-pearl.vercel.app/leaderboard/"});return;}
  throw new Error("no-share");
 }catch(e){
  if(e&&e.name==="AbortError")return;
  try{await navigator.clipboard.writeText(text);$("lbsharemsg").textContent="Challenge copied — paste it anywhere!"}
  catch(_){$("lbsharemsg").textContent=text}
 }
});
