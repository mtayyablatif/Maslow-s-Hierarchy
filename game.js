const $=i=>document.getElementById(i);
const NEEDS=["Physiological","Safety","Belonging","Esteem","Self-actualisation"];
const RAMP=["#0f3d3a","#1f5f5a","#3a8078","#6aa79b","#a5cfc3"];
const PLACES=["CORNER CAFE","HOME 2B","COMMUNITY HALL","THE STUDIO","LEARNING LAB"];
const SKY=["#9ec9d6","#c7c4a3","#e3b58f","#a9c4bc","#f0c58f"];
const LESSON=[
"Food, sleep and shelter come first. It is hard to think about goals when your body is running on empty.",
"Stable income, a safe home and clear rules let people take risks without fear of losing everything.",
"People want to be part of something. Friends and teams matter as much as a paycheck.",
"Confidence grows from real responsibility and honest recognition, not from status alone.",
"Self-actualisation is about growing into what you could become, and it needs the lower layers to stand on."];
// [prompt, dilemma?, [text, need, points, outcome] x3] . Order is shuffled at runtime
const Q=[
["It's 7am in a new city. The fridge is empty and Alex has $10. First move?",0,[["Buy bread and eggs, fill a water bottle.",0,3,"Alex eats and can think clearly again."],["Grab a coffee and rush to a networking event.",2,1,"Caffeine isn't breakfast. Alex fades by noon."],["Stay hungry and scroll job ads all morning.",3,1,"Alex is working hard on the wrong problem."]]],
["Alex has barely slept for three days. Big interview tomorrow.",0,[["Cancel plans and sleep early.",0,3,"A rested brain beats a rehearsed one."],["Stay up all night rehearsing answers.",3,1,"Alex knows the answers but can't focus."],["Chain energy drinks and go.",1,1,"Jittery and anxious. Not ideal."]]],
["A heatwave hits and Alex feels dizzy on a shift.",0,[["Step into shade and drink water.",0,3,"The body gets what it needs first."],["Push through to protect the day's pay.",1,1,"Money matters, but this is risky."],["Post about it hoping for sympathy.",2,1,"Likes don't cool anyone down."]]],
["A landlord offers a cheap room: cash only, no written lease.",0,[["Insist on a written lease or keep looking.",1,3,"Alex gets protection and peace of mind."],["Take it. A roof tonight beats a contract.",0,2,"Shelter is covered but security isn't."],["Keep sleeping on a friend's floor.",2,1,"Kind friend, unstable plan."]]],
["Two offers: a thrilling startup with unpredictable pay, or a dull job with health cover.",1,[["Take the steady job and save a runway.",1,3,"Security first, ambition later."],["Join the startup. This is the dream.",4,2,"Exciting, but the safety net is thin."],["Do both and sleep less.",0,1,"Burnout arrives quickly."]]],
["Alex receives a surprise bonus.",0,[["Start an emergency fund.",1,3,"A cushion makes every future risk feel smaller."],["Buy a new phone to impress people.",3,1,"Status for a moment, nothing lasting."],["Lend it all to a friend.",2,1,"Generous, but Alex now has no buffer."]]],
["A neighbour invites Alex to Friday dinner. Alex is tired.",0,[["Go. Even for an hour.",2,3,"Strangers become neighbours."],["Stay home and rest.",0,1,"Rest is fine but the loneliness stays."],["Say 'maybe' and never reply.",1,1,"Comfortable, and a bit lonelier."]]],
["A coworker sits alone at lunch every day.",0,[["Sit with them and start a chat.",2,3,"Belonging is built by small invitations."],["Eat at the desk and finish slides.",3,1,"Slides done, nobody closer."],["Wait for them to join the group.",2,1,"Waiting rarely builds friendships."]]],
["Dilemma: a friend's birthday dinner clashes with a double-pay shift.",1,[["Go to the dinner.",2,3,"Friendship gets fed. The money can wait."],["Work the shift.",1,2,"Financial security up, but friendship pays a price."],["Work, then arrive late with cake.",2,2,"A fair compromise. Neither fully won."]]],
["A coworker presents Alex's idea as their own.",0,[["Calmly speak up with evidence.",3,3,"Alex claims credit without drama."],["Say nothing and move on.",1,1,"Safe, but Alex feels invisible."],["Gossip about them to the team.",2,1,"Feels good now, costs trust later."]]],
["The manager offers Alex a risky lead role.",0,[["Accept and ask for support.",3,3,"Real responsibility builds real confidence."],["Accept but hide the doubts.",3,2,"Growth with unnecessary stress."],["Decline and stay comfortable.",1,1,"Safe, and a little stuck."]]],
["Dilemma: Alex's post gets 200 likes, but the boss says the work is average.",1,[["Ask mentors for detailed, honest feedback.",3,3,"Respect that is earned lasts."],["Post more to chase the likes.",2,2,"Easy approval, but is it growth?"],["Delete everything and hide.",1,1,"Safety wins, confidence loses."]]],
["Alex dreams of a free learning space for local kids.",0,[["Start small: Saturday classes in the hall.",4,3,"Purpose begins with one first step."],["Wait until everything is perfect.",1,1,"Perfect never arrives."],["Hand the idea to a charity and step away.",2,2,"Helpful, but Alex's own growth is lost."]]],
["Dilemma: a big title with empty work, or a smaller role that matters.",1,[["Take part-time work and build the project.",4,3,"Meaning over status, with a plan."],["Take the title and pay.",3,2,"Respect and money, but purpose waits."],["Quit everything and wing it.",4,1,"Brave, but ignores the lower layers."]]],
["Everything is fine, yet Alex feels restless.",0,[["Learn something new that excites Alex.",4,3,"Restlessness can be a call to grow."],["Move to a bigger flat.",3,1,"Status doesn't fix restlessness."],["Numb out with endless scrolling.",0,1,"Comfortable, and still restless."]]]];

let qi=0,pick=-1,order=[],scores=[0,0,0,0,0],locked=false,target=null,fade=0,t=0,snd=true,ac;
const W=640,H=360,G=290,cv=$("cv"),c=cv.getContext("2d");c.imageSmoothingEnabled=false;
const al={x:60,ph:0,mv:false},keys={},parts=[];
let cam=0;const lvl=()=>Math.floor(qi/3);

function beep(f,d=.1,ty="square"){if(!snd)return;ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.value=.04;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.stop(ac.currentTime+d)}
function screen(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));window.scrollTo(0,0)}
$("sndBtn").onclick=e=>{snd=!snd;e.target.textContent=snd?"Sound on":"Sound off";e.target.setAttribute("aria-pressed",snd)};
$("bigBtn").onclick=e=>{const b=document.body.classList.toggle("big");e.target.setAttribute("aria-pressed",b)};

// intro slides
let si=0;const slides=[...document.querySelectorAll(".slide")];
$("introDots").innerHTML=slides.map(()=>"<i></i>").join("");
function showSlide(){slides.forEach((s,i)=>s.classList.toggle("on",i===si));[...$("introDots").children].forEach((d,i)=>d.classList.toggle("on",i===si));
 $("backBtn").style.visibility=si?"visible":"hidden";$("nextBtn").textContent=si===slides.length-1?"Play the game":"Next";
 if(si===2){const p=$("pyr");p.outerHTML=p.outerHTML}}
function openModal(){$("modal").hidden=false;$("modalClose").focus();beep(392,.15,"triangle")}
function closeModal(){if($("modal").hidden)return;$("modal").hidden=true;si++;showSlide();beep(520,.08)}
$("modalClose").onclick=closeModal;
addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("nextBtn").onclick=()=>{beep(520,.08);if(si===0){openModal();return}if(si<slides.length-1){si++;showSlide()}else startGame()};
$("backBtn").onclick=()=>{si--;showSlide()};showSlide();

function startGame(){qi=0;scores=[0,0,0,0,0];$("prog").innerHTML=Q.map(()=>"<i></i>").join("");screen("game");loadQ()}
$("againBtn").onclick=()=>{si=0;showSlide();screen("intro")};
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function loadQ(){
 const q=Q[qi],L=lvl();pick=-1;locked=false;target=null;al.x=60;fade=1;parts.length=0;
 order=shuffle([0,1,2]);
 $("lvKick").textContent=`Level ${L+1} of 5, moment ${qi%3+1} of 3`;$("lvName").textContent=NEEDS[L];$("place").textContent=PLACES[L];
 $("prompt").textContent=q[0];$("dTag").hidden=!q[1];
 $("choices").innerHTML="";order.forEach((o,i)=>{const b=document.createElement("button");b.className="ch";b.textContent=q[2][o][0];b.onclick=()=>{if(locked)return;pick=i;beep(440,.06);[...$("choices").children].forEach((x,n)=>x.classList.toggle("sel",n===i));$("lockBtn").disabled=false};$("choices").appendChild(b)});
 $("lockBtn").hidden=false;$("lockBtn").disabled=true;$("res").hidden=true;$("goBtn").hidden=true;
 [...$("prog").children].forEach((d,i)=>{d.className=i<qi?"done":i===qi?"now":""});drawNeeds();
}
$("lockBtn").onclick=()=>{if(pick<0||locked)return;locked=true;beep(660,.1);$("lockBtn").hidden=true;[...$("choices").children].forEach((b,n)=>{b.disabled=true;if(n!==pick)b.classList.add("dim")});target=520-30};
function arrive(){
 const q=Q[qi],ch=q[2][order[pick]];scores[ch[1]]+=ch[2];target=null;
 const good=ch[2]===3,mid=ch[2]===2;
 const r=$("res");r.hidden=false;r.className="res "+(good?"ok":"warn");
 r.innerHTML=`<b>${good?"Strong fit":mid?"A fair trade-off":"A different priority"}</b><br>${ch[3]}${q[1]?"<br><i>Debate this one: classes often split here.</i>":""}${qi%3===2?`<p class="why"><b>Why it matters:</b> ${LESSON[lvl()]}</p>`:""}`;
 parts.push({x:al.x-cam,y:230,txt:"+"+ch[2]+" "+NEEDS[ch[1]].slice(0,5).toUpperCase(),col:good?"#2f7d46":"#8f5400",l:80});
 beep(good?880:330,.2,good?"triangle":"square");
 $("goBtn").hidden=false;$("goBtn").textContent=qi===14?"See the results":"Next moment";drawNeeds();
}
$("goBtn").onclick=()=>{if(qi===14)return finish();qi++;loadQ()};
function drawNeeds(){$("needs").innerHTML=NEEDS.map((n,i)=>`<div class="nd"><small>${n}</small><i><u style="background:${RAMP[i]};width:${scores[i]/9*100}%"></u></i></div>`).join("")}
function finish(){
 screen("end");let hi=0,lo=0;scores.forEach((s,i)=>{if(s>scores[hi])hi=i;if(s<scores[lo])lo=i});
 const tot=scores.reduce((a,b)=>a+b,0);
 $("endTitle").textContent=tot>=36?"A life with a strong foundation.":"A life with its own priorities.";
 $("endCopy").textContent=`Your class put the most weight on ${NEEDS[hi].toLowerCase()} and the least on ${NEEDS[lo].toLowerCase()}. Was that deliberate? Did a lower need get skipped to chase a higher one? That tension is what Maslow's theory helps us talk about.`;
 $("endBars").innerHTML=NEEDS.map((n,i)=>`<div class="row"><div><span>${n}</span><span>${scores[i]}/9</span></div><i><u style="width:${scores[i]/9*100}%;background:${RAMP[i]}"></u></i></div>`).join("");
 beep(784,.3,"triangle");
}

// controls
addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(["arrowleft","arrowright","a","d"].includes(k)){keys[k]=1;if(k.startsWith("arrow"))e.preventDefault()}});
addEventListener("keyup",e=>{delete keys[e.key.toLowerCase()]});
[["lBtn","arrowleft"],["rBtn","arrowright"]].forEach(([id,k])=>{const b=$(id),on=e=>{e.preventDefault();keys[k]=1},off=()=>delete keys[k];b.addEventListener("pointerdown",on);["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,off))});

// drawing
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function person(x,y,shirt,ph,scarf){c.save();c.translate(Math.round(x),Math.round(y));c.scale(2,2);
 const b=Math.abs(Math.sin(ph))*1.5,l=Math.sin(ph)*4;
 R(-4+l,-10,4,10,"#2b3338");R(1-l,-10,4,10,"#2b3338");R(-5,-24-b,11,14,shirt);R(-4,-33-b,9,9,"#d69d72");R(-5,-35-b,11,4,"#3a322d");
 if(scarf)R(-5,-25-b,11,3,"#e8a33d");c.restore()}
function station(L,x){const col=RAMP[L],dark=L<3?"#fff":"#1c2422";
 R(x,160,130,130,col);R(x-8,150,146,14,"#1c2422");
 for(let i=0;i<3;i++)R(x+14+i*38,185,24,26,"#e8c77a");
 R(x+50,235,30,55,"#1c2422");R(x+56,250,4,4,"#e8a33d");
 if(L===0){for(let i=0;i<6;i++)R(x+i*22,164,22,14,i%2?"#fff":"#c9c2ae")}
 if(L===4){R(x+10,125,110,25,"#3a8078");for(let i=0;i<4;i++)R(x+16+i*26,115+(i%2)*6,10,12,"#2f7d46")}
 c.fillStyle=dark;c.font="700 12px 'Pixelify Sans',monospace";c.textAlign="center";c.fillText(PLACES[L],x+65,L===4?112:146);c.textAlign="left"}
function frame(){
 t++;const L=lvl();if(!$("game").classList.contains("on")){requestAnimationFrame(frame);return}
 // update
 let mv=false;
 if(target!==null){if(al.x<target){al.x+=1.8;mv=true}else arrive()}
 else if(!locked){if(keys.arrowright||keys.d){al.x=Math.min(640,al.x+1.8);mv=true}if(keys.arrowleft||keys.a){al.x=Math.max(20,al.x-1.8);mv=true}}
 al.mv=mv;if(mv)al.ph+=.22;
 cam=Math.max(0,Math.min(420,al.x-220));
 // sky and sun
 R(0,0,W,H,SKY[L]);
 const sx=(100+t*.05+L*130)%700-30;R(sx,[50,40,95,55,130][L],36,36,"#f6dd8f");
 for(let i=0;i<4;i++){const cx=((t*(.12+i*.04)+i*190)%(W+220))-110,cy=30+i*34;R(cx,cy,70,14,"#fff9");R(cx+14,cy-8,40,10,"#fff9")}
 // birds
 for(let i=0;i<3;i++){const bx=((t*.9+i*260)%(W+80))-40,by=70+i*28+Math.sin(t/12+i)*6,f=Math.sin(t/5+i)>0;R(bx,by,6,2,"#1c2422");R(bx+(f?-3:6),by+(f?-3:-3),3,3,"#1c2422")}
 // far and near buildings with flickering windows
 for(let i=0;i<22;i++){const x=i*66-cam*.25-20,h=60+((i*53)%7)*18;if(x<-70||x>W)continue;R(x,G-h,56,h,"rgba(31,95,90,.35)")}
 for(let i=0;i<14;i++){const x=i*100-cam*.55-30,h=80+((i*31)%5)*24;if(x<-90||x>W)continue;R(x,G-h,80,h,"rgba(15,61,58,.65)");
  for(let j=0;j<h/24-1;j++)for(let k=0;k<3;k++)if((i*7+j*3+k+Math.floor(t/110))%4===0)R(x+10+k*22,G-h+10+j*24,10,12,"#f6dd8f")}
 // ground and road
 R(0,G,W,22,"#b9b29c");R(0,G+22,W,H-G-22,"#4a504c");
 for(let i=0;i<14;i++)R(i*70-(cam%70),G+48,34,4,"#e8e2d2");
 for(let k=0;k<2;k++){const x=((t*(1.5+k*.7)+k*330)%(W+160))-80,y=G+30+k*16;R(x,y,46,12,k?"#e8e2d2":"#e8a33d");R(x+10,y-8,24,8,k?"#e8e2d2":"#e8a33d");R(x+6,y+10,8,6,"#111");R(x+32,y+10,8,6,"#111");R(x+40,y+3,4,4,"#f6dd8f")}
 // station and people
 station(L,520-cam);
 for(let n=0;n<3;n++){const px=150+n*230+Math.sin(t/(160+n*50)+n)*100-cam;person(px,G+14,["#8f5400","#2a5d9f","#7a3b5e"][n],t/9+n,false)}
 person(al.x-cam,G+14,"#1f5f5a",al.ph,true);
 if(L===2&&al.x>380)for(let i=0;i<3;i++)R(560-cam+i*22,150-((t/6+i*9)%30),6,6,"#e8a33d");
 // floating score
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.y-=.5;p.l--;c.fillStyle=p.col;c.font="700 16px 'Pixelify Sans',monospace";c.fillText(p.txt,p.x-20,p.y);if(p.l<=0)parts.splice(i,1)}
 if(fade>0){c.fillStyle=`rgba(28,36,34,${fade})`;c.fillRect(0,0,W,H);fade-=.05}
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);