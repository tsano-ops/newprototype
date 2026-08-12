/* ═══════════════════════════════════════════════════════════════
   life-story.js  ·  PlanAfter prototype
   Everything is namespaced under LS so it cannot touch your
   existing router.js / components.js globals.
   Swap MOCK data for your real store when wiring up.
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';

var LS = window.LS = {};

/* ── canonical event colours · familyTimeline.js TYPE_META ── */
var C = { birth:'#61C553', death:'#FF2C55', marriage:'#BC8D53',
          divorce:'#FF9500', pet:'#3E8B70', custom:'#667EEA', future:'#9CA3AF' };
var TYPES = [['birth','Beginnings'],['marriage','Together'],['custom','Turning points'],
             ['death','Loss'],['future','Ahead']];

var P = {
  SJ:['Sarah Johnson','You','#9AA6B4'],  TW:['Tom Whitfield','Brother','#3E8B70'],
  CL:['Clare Lewis','Friend','#BC8D53'], MR:['Michael Reid','Best man','#667EEA'],
  JB:['Jane Barnes','Aunt','#9AA6B4'],   DJ:['David Johnson','Husband','#61C553'],
  EJ:['Emma Johnson','Daughter','#667EEA'], JJ:['Jack Johnson','Son','#3E8B70'],
  PW:['Pat Whitfield','Mother','#BC8D53'],  RS:['Ruth Sandhu','Colleague','#9AA6B4'],
  MI:['Mrs Iles','Her teacher, 2006','#667EEA'], CT:['Coach Tanner','Her coach','#3E8B70']
};
/* ── REAL DATA BRIDGE ────────────────────────────────────────────
   When mounted inside the platform (profile.html Life Story tab),
   window.paLifeStoryConcept carries {P, E} built from the real
   store by paBuildLifeStoryConcept() in _data/familyTimeline.js.
   The MOCK below then never applies — it serves only the
   standalone life-story.html. */
var REAL = window.paLifeStoryConcept || null;
if (REAL && REAL.P) P = REAL.P;
/* who the empty-moment chips suggest asking */
var ASKS = (REAL && REAL.ask && REAL.ask.length) ? REAL.ask
  : [{ini:'TW',name:'Tom',color:'#3E8B70'},{ini:'DJ',name:'David',color:'#61C553'}];
/* which people the ask-pickers offer — real people when bridged */
function askKeys(n){ return REAL ? ASKS.slice(0,n).map(function(a){return a.ini;})
  : ['TW','DJ','CL','EJ','JJ'].slice(0,n); }

/* stand-ins for real imagery */
var G = ['linear-gradient(140deg,#BFA98E,#8E9AA8)','linear-gradient(140deg,#D6C7B4,#A8B2A0)',
 'linear-gradient(140deg,#C8CFD8,#9AA6B4)','linear-gradient(140deg,#C4CFC8,#94A69C)',
 'linear-gradient(140deg,#D8CFC4,#A89C8E)','linear-gradient(140deg,#CBBFA8,#93A08E)',
 'linear-gradient(140deg,#BCC6D2,#8E97A4)','linear-gradient(140deg,#D2C6B8,#9E9384)'];

/* ── MOCK STORE ─────────────────────────────────────────────── */
var E = [
{ch:'Childhood',cs:'1971–1989'},
{id:'e1',d:'22',m:'Mar',y:1971,mo:2,day:22,t:'Born, in Bristol',ty:'birth',kind:'Milestone',ph:1,g:3,ratio:'4/3',
 x:'Third child, and by all accounts the loudest. Mum always said the midwife laughed.',
 mem:[{w:'PW',dt:'2 Aug',inStory:1,x:'You arrived a fortnight late and then were in a terrible hurry. Your father missed it — he was parking the car.'}]},
{id:'e2',d:'06',m:'Sep',y:1976,mo:8,day:6,t:'First day of school',ty:'custom',ph:1,g:1,ratio:'3/4',
 x:'I wore shoes a size too big so they would last two years. They lasted four.',mem:[]},
{id:'e3',d:'11',m:'Jul',y:1982,mo:6,day:11,t:'We moved to Brighton',ty:'custom',kind:'Milestone',ph:3,g:6,
 x:'The removal van broke down on the A23 and we sat on the verge eating sandwiches for three hours. I remember thinking the sea smelled like metal.',
 mem:[{w:'TW',dt:'12 Aug',inStory:1,x:'You cried the whole first week and then never wanted to leave again.'}]},
{id:'e4',d:'02',m:'Oct',y:1989,mo:9,day:2,t:'Leeds — the first term',ty:'custom',ph:0,x:null,mem:[]},

{ch:'Building a life',cs:'1993–2005'},
{id:'e5',d:'19',m:'Apr',y:1993,mo:3,day:19,t:'The first proper job',ty:'custom',ph:0,
 x:'I bought my mother a necklace and a loaf of bread for the flat. That was the whole first pay packet.',mem:[]},
{id:'e6',d:'08',m:'Jun',y:1995,mo:5,day:8,t:'Meeting David',ty:'marriage',ph:2,g:4,
 x:'A friend\u2019s birthday I nearly did not go to. He spent the evening explaining the offside rule to someone who already knew it.',
 mem:[{w:'DJ',dt:'21 Aug',inStory:1,x:'She knew the offside rule. She let me finish anyway. I should have realised then.'}]},
{id:'e7',d:'14',m:'Sep',y:1997,mo:8,day:14,t:'The day we married',ty:'marriage',
 kind:'On this day · 29 years ago',ph:6,g:0,otd:1,
 x:'It poured all morning and my mother kept saying rain was lucky. We ran the last hundred yards to the registry office and arrived laughing, completely soaked, twenty minutes late. The photographer gave up on the formal shots after ten minutes and just followed us around.',
 mem:[{w:'TW',dt:'18 Aug',inStory:1,ph:2,g:2,x:'I was holding the umbrella and I dropped it in a puddle about thirty seconds in. Nobody noticed because everyone was already wet. I found these in a box last week — I do not think you have ever seen them.'},
      {w:'CL',dt:'20 Aug',inStory:1,audio:'2:06'},
      {w:'MR',dt:'24 Aug',pending:1,vid:'0:52',g:5,x:'The speech I never finished at the reception. Here it is in full.'},
      {w:'JB',waiting:1,note:'Opened the letter the next day, but has not written.',since:'Quiet for 15 days.'}]},
{id:'e8',d:'03',m:'Feb',y:2000,mo:1,day:3,t:'Emma is born',ty:'birth',kind:'Milestone',ph:2,g:1,
 x:'The ward was full and they put me in the corridor. When they finally laid her on me it was already light outside.',
 mem:[{w:'DJ',dt:'19 Aug',inStory:1,ph:1,g:7,x:'I bought flowers from a petrol station at 5am because nothing else was open. I still have the receipt — here it is.'},
      {w:'EJ',dt:'22 Aug',inStory:1,reply:{w:'SJ',x:'You do the same thing now when you tell it. I have noticed.'},
       x:'I remember nothing, obviously. But every year on 3 February mum tells this story the same way and cries at the same sentence.'}]},
{id:'e9',d:'27',m:'Nov',y:2003,mo:10,day:27,t:'Jack is born',ty:'birth',kind:'Milestone',ph:2,g:5,
 x:'Four hours, start to finish. Emma slept through the whole thing at her grandmother\u2019s and was furious to have missed it.',
 mem:[{w:'JJ',dt:'24 Aug',inStory:1,x:'Apparently I did not cry. Mum still tells people this like it means something.'}]},
{id:'e10',d:'16',m:'May',y:2005,mo:4,day:16,t:'The house on Ashcroft Road',ty:'custom',ph:4,g:7,
 x:'We saw it in the rain, which is supposed to be bad luck for houses. David walked round the garden three times and said nothing, then said \u201cthis one\u201d.',mem:[]},

{id:'q1',y:2006,mo:8,day:12,t:'What Emma was like at six',ty:'custom',quest:1,ph:0,
 qs:['What did she do when nobody was watching?',
     'What was she better at than the other children?',
     'Was there something she found hard that year?'],
 x:null,
 mem:[{w:'MI',dt:'answered Aug 2026',inStory:1,x:'She organised the other children. Not bossily — she simply always knew what the game should be, and they went along with it. Her handwriting was terrible and she minded very much.'},
      {w:'CT',waiting:1,note:'Asked 4 days ago.',since:'Not opened yet.'}]},

{ch:'The middle years',cs:'2008–2019'},
{id:'e11',d:'01',m:'Sep',y:2008,mo:8,day:1,t:'Going out on my own',ty:'custom',kind:'Milestone',ph:1,g:2,ratio:'16/9',
 x:'Two clients and a kitchen table. Ruth said I was mad and then became my first employee.',
 mem:[{w:'RS',waiting:1,note:'Sent 3 days ago.',since:'Not opened yet.'}]},
{id:'e12',d:'09',m:'Aug',y:2026,mo:7,day:9,t:'The quiet year',ty:'custom',refl:1,about:'about 2011',ph:0,
 x:'I will not tell it as a lesson. It was simply long and quiet, and I learned that quiet is not the same as calm. Not everything has to be told in detail — sometimes it is enough that the date is not lost.',mem:[]},
{id:'e13',d:'30',m:'Jan',y:2014,mo:0,day:30,t:'When Dad died',ty:'death',ph:0,
 x:'I am not ready to tell all of it. I am recording the date so it does not get lost.',mem:[]},
{id:'e14',d:'21',m:'Sep',y:2018,mo:8,day:21,t:'Emma leaves for university',ty:'custom',ph:1,g:4,ratio:'4/3',
 x:'We drove back in silence and David put the radio on so we did not have to talk about it.',
 mem:[{w:'EJ',dt:'25 Aug',inStory:1,x:'They both cried in the car park and thought I could not see. I could see.'}]},

{ch:'Now',cs:'2022–'},
{id:'e15',d:'14',m:'Sep',y:2022,mo:8,day:14,t:'Twenty-five years',ty:'marriage',kind:'Milestone',ph:3,g:0,
 x:'Same registry office, same rain, forty more people. Michael gave the speech he had been rehearsing since 1997.',mem:[]},
{id:'e16',d:'02',m:'Jun',y:2026,mo:5,day:2,t:'The allotment',ty:'future',ph:0,
 x:'I want a vine over the table and nothing more. Everything else can stay as it is.',mem:[]},
{ahead:1},
{id:'d1',y:2028,mo:5,day:1,t:'Walk the Ridgeway, end to end',ty:'future',dream:1,ph:0,
 x:'Eighty-seven miles. David says six days, I say eight. We have said it every summer since 2011.',mem:[]},
{id:'L1',d:'03',m:'Feb',y:2030,mo:1,day:3,t:'For Emma, on her thirtieth',ty:'custom',locked:1,ph:0,
 wrote:'Written 9 August 2026',opens:'Opens 3 February 2030',y2:3,d2:178,words:412,x:null,mem:[]}
];
if (REAL && REAL.E) E = REAL.E;   /* real store replaces the mock in-platform */
var ENT = E.filter(function(e){ return e.id; });
function byId(i){ return ENT.filter(function(e){return e.id===i;})[0]; }

/* Sarah's own media under each moment */
var MEDIA = {};
ENT.forEach(function(e){
  MEDIA[e.id] = [];
  for (var i=0;i<(e.ph||0);i++)
    MEDIA[e.id].push({k:'photo', g:(e.g+i)%G.length, cap:'', cover:i===0});
});
if (!REAL && MEDIA.e7 && MEDIA.e7[0]) MEDIA.e7[0].cap = 'Outside the registry office, still soaked';
if (!REAL && MEDIA.e7) MEDIA.e7.push({k:'audio',dur:'1:24',cap:'Me telling it, 2026',g:2,
  txt:'I still cannot describe the noise the rain made on that porch roof. We stood under it for maybe two minutes and neither of us said anything.'});

/* ── counters ── */
var nMem=0, nWait=0, ppl={};
ENT.forEach(function(e){ (e.mem||[]).forEach(function(m){
  if (m.waiting) nWait++; else nMem++;
  ppl[m.w] = ppl[m.w] || {n:0,w:0};
  m.waiting ? ppl[m.w].w++ : ppl[m.w].n++;
});});
document.getElementById('ls-hdr').textContent =
  ENT.length + ' moments · ' + nMem + ' memories from ' + Object.keys(ppl).length +
  ' people · ' + nWait + ' still waiting';

/* ── TODAY ── */
var pend = [];
ENT.forEach(function(e){ (e.mem||[]).forEach(function(m){ if (m.pending) pend.push([e,m]); }); });
/* Real mode: every row is a REAL pending decision — no invented reads.
   Mock mode keeps the concept's staged extra row (the unread letter). */
var todayCount = REAL ? pend.length : pend.length + 1;
var todayHead = !todayCount
  ? 'Nothing is waiting.'
  : (REAL
      ? (todayCount === 1 ? 'One decision waits for your word.' : todayCount + ' decisions wait for your word.')
      : 'Two decisions and something to read.');
document.getElementById('ls-today').innerHTML = '<div class="ls-in">' +
  '<div class="ls-k">Today' + (todayCount ? ' · ' + todayCount + (todayCount===1?' thing waits':' things wait') + ' for you' : '') + '</div>' +
  '<div class="ls-today-t">' + todayHead + '</div>' +
  pend.map(function(pr){ var e=pr[0], m=pr[1];
    return '<button class="ls-todo" onclick="LS.doneTodo(this);LS.openM(\'' + e.id + '\')">' +
      '<span class="ls-todo-b"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A85F00" stroke-width="2" stroke-linecap="round"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg></span>' +
      '<span><span class="ls-todo-t">' + P[m.w][0].split(' ')[0] + ' sent a ' + (m.vid ? 'video' : 'memory') + ' for \u201c' + e.t + '\u201d</span>' +
      '<span class="ls-todo-s">Nobody else can see it until you say so.</span></span></button>';
  }).join('') +
  (REAL ? '' :
  '<button class="ls-todo" onclick="LS.doneTodo(this);LS.openM(\'e7\')">' +
    '<span class="ls-todo-b ok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3E8B34" stroke-width="2" stroke-linecap="round"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg></span>' +
    '<span><span class="ls-todo-t">Tom\u2019s memory of the wedding is unread</span>' +
    '<span class="ls-todo-s">Sent six days ago. He does not know you have not opened it.</span></span></button>') +
  '<div class="ls-credit" style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(0,0,0,.07)">' +
    'Everyone you have asked, all reminders and who can see what live in ' +
    '<b>Shared with</b> · <b>Tasks &amp; reminders</b> · <b>Roles &amp; access</b>.</div></div>';

LS.doneTodo = function(b){
  b.style.opacity='.4'; b.style.pointerEvents='none';
  setTimeout(function(){
    var box=document.getElementById('ls-today');
    var left=[].slice.call(box.querySelectorAll('.ls-todo')).filter(function(t){return t.style.opacity!=='0.4';});
    if (!left.length){
      box.querySelector('.ls-k').textContent='Nothing is waiting';
      box.querySelector('.ls-today-t').textContent='You have read everything and decided everything. Come back when someone answers.';
      [].slice.call(box.querySelectorAll('.ls-todo')).forEach(function(t){t.remove();});
    } else box.querySelector('.ls-k').textContent='Today · '+left.length+' waiting for you';
  },600);
};

/* ── VIEWS ── */
var VIEWS=[['tl','Timeline',ENT.length],['cal','Calendar',null],
  ['med', REAL?'Wall':'Media', REAL?null:ENT.reduce(function(s,e){return s+(e.ph||0);},0)],
  ['ppl','People',Object.keys(ppl).length]];
document.getElementById('ls-vbar').innerHTML = VIEWS.map(function(v,i){
  return '<button class="ls-vw" role="tab" aria-selected="'+(i===0)+'" data-v="'+v[0]+'">'+v[1]+
    (v[2]!==null?'<span class="n">'+v[2]+'</span>':'')+'</button>';
}).join('');
[].slice.call(document.querySelectorAll('.ls-vw')).forEach(function(b){
  b.onclick=function(){
    [].slice.call(document.querySelectorAll('.ls-vw')).forEach(function(x){
      x.setAttribute('aria-selected', String(x===b)); });
    VIEWS.forEach(function(v){ document.getElementById('ls-p-'+v[0]).hidden=(v[0]!==b.dataset.v); });
    document.getElementById('ls-tools').hidden = (b.dataset.v!=='tl');
    scrollTo({top:0,behavior:'smooth'});
  };
});

/* ── year jump ── */
var YEARS=[]; ENT.forEach(function(e){ if(YEARS.indexOf(e.y)<0) YEARS.push(e.y); }); YEARS.sort();
document.getElementById('ls-jump').innerHTML = YEARS.map(function(y){
  return '<button class="ls-jy" onclick="LS.jump('+y+')">'+y+'</button>'; }).join('');
LS.jump=function(y){ var el=document.querySelector('[data-y="'+y+'"]');
  if (el) el.scrollIntoView({behavior:'smooth',block:'center'}); };

/* ── helpers ── */
function photos(e){
  var md=(MEDIA[e.id]||[]).filter(function(m){return m.k==='photo';});
  var n=md.length||e.ph||0; if(!n) return '';
  var g0=md.length?md[0].g:e.g;
  var tag=e.kind?'<span class="ls-tag" style="color:'+C[e.ty]+'">'+e.kind+'</span>':'';
  if(n===1) return '<div class="ls-ph1">'+tag+'<div class="img" style="aspect-ratio:'+(e.ratio||'4/3')+
    ';background:radial-gradient(600px 380px at 26% 22%,rgba(255,255,255,.42),transparent 62%),'+G[g0]+'"></div></div>';
  var k=Math.min(n,4), extra=n-4, sp='';
  for(var i=0;i<k;i++) sp+='<span style="background:'+G[(g0+i)%G.length]+'">'+
    ((i===k-1&&extra>0)?'<span class="ls-morePh">+'+extra+'</span>':'')+'</span>';
  return '<div class="ls-phN n'+k+'">'+tag+sp+'</div>';
}
function countLine(e){
  var md=MEDIA[e.id]||[];
  var mine=md.filter(function(m){return m.k==='photo';}).length;
  var rec=md.filter(function(m){return m.k!=='photo';}).length;
  var th=0, tv=0;
  (e.mem||[]).forEach(function(m){ th+=(m.ph||0); if(m.vid) tv++; });
  var bits=[];
  if(mine+th) bits.push((mine+th)+' photo'+((mine+th)>1?'s':''));
  if(rec+tv) bits.push((rec+tv)+' recording'+((rec+tv)>1?'s':''));
  if(!bits.length) return '';
  return bits.join(' · ')+((th+tv)?' · '+(th+tv)+' from others':'');
}

/* ── TIMELINE ── */
LS.render = function(){
  var q=(document.getElementById('ls-q').value||'').toLowerCase(), h='', shown=0;
  E.forEach(function(e){
    if(e.ch){ h+='<div class="ls-chap"><b>'+e.ch+'</b><i></i><span>'+e.cs+'</span></div>'; return; }
    if(e.ahead){ h+='<div class="ls-ahead"><b>Still ahead</b><i></i></div>'; return; }
    if(q){
      var hay=[e.t,e.x,e.y,(e.mem||[]).map(function(m){return P[m.w][0]+' '+(m.x||'');}).join(' ')].join(' ').toLowerCase();
      if(hay.indexOf(q)<0) return;
    }

    /* a message that stays shut until its date */
    if(e.locked){ shown++;
      h+='<article class="ls-entry" data-y="'+e.y+'"><div class="ls-lock">'+
        '<span class="ls-lockic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 018 0v3"/></svg></span>'+
        '<div style="flex:1;min-width:0"><div class="ls-lockt">'+e.t+
          '<button class="ls-i" aria-label="About sealed messages" onclick="LS.info(event,\'Sealed until its date\',\'Nobody opens this before '+e.y+' \\u2014 not Emma, and not you. You can keep adding to it, and push the date further out, but you cannot open it early. That is the whole point of writing one.\')">i</button></div>'+
        '<div class="ls-locks">'+e.wrote+' · '+e.opens+' · '+e.words+' words</div>'+
        '<div class="ls-cd"><span><b>'+e.y2+'</b><span>years</span></span>'+
        '<span><b>'+e.d2+'</b><span>days</span></span></div></div></div>'+
        '<div class="ls-band"></div><div class="ls-foot" style="padding-top:0">'+
        '<span class="ls-fx">Emma knows it exists. She cannot see a word of it.</span>'+
        '<span class="ls-fa"><button class="ls-cbtn" onclick="LS.say(\'The date can move later, never earlier\')">Change the date</button></span>'+
        '</div></article>';
      return;
    }

    /* a set of questions asked about one person */
    if(e.quest){ shown++;
      var ans=(e.mem||[]).filter(function(m){return !m.waiting;}).length;
      var qw=(e.mem||[]).filter(function(m){return m.waiting;});
      h+='<article class="ls-entry" data-y="'+e.y+'">'+
        '<button class="ls-open" onclick="LS.openM(\''+e.id+'\')"><div class="ls-body">'+
        '<div class="ls-rail"><div class="d" style="font-size:25px">'+e.y+'</div>'+
        '<div class="bar" style="background:#667EEA"></div></div><div>'+
        '<span class="ls-qtag">Asked about her</span>'+
        '<button class="ls-i" aria-label="What this is" onclick="event.stopPropagation();LS.info(event,\'A set of questions about one person\',\'Emma cannot remember being six. The people who watched her can. Each person is asked what only they would know \\u2014 a teacher gets different questions from a coach. Their answers sit here, under the year they describe, not the year they wrote it.\')">i</button>'+
        '<div class="ls-title" style="margin-top:7px">'+e.t+'</div>'+
        '<div class="ls-meta">'+ans+' answered'+(qw.length?' · '+qw.length+' still to reply':'')+'</div>'+
        '</div></div></button>'+
        '<div class="ls-qlist">'+e.qs.map(function(x){return '<div class="ls-qq">'+x+'</div>';}).join('')+'</div>'+
        '<div class="ls-foot"><span class="ls-stack">'+
          (e.mem||[]).map(function(m){ return m.waiting
            ? '<span class="ls-face wait" title="'+P[m.w][0]+'">'+m.w+'</span>'
            : '<span class="ls-face" style="background:'+P[m.w][2]+'" title="'+P[m.w][0]+'">'+m.w+'</span>';
          }).join('')+'</span>'+
        '<span class="ls-fx">'+(qw.length?P[qw[0].w][0]+' has not replied':'')+'</span>'+
        '<span class="ls-fa"><button class="ls-cbtn" onclick="LS.openM(\''+e.id+'\')"><b>'+ans+'</b> answer'+(ans>1?'s':'')+'</button>'+
        '<button class="ls-cbtn" onclick="LS.openAsk(\''+e.id+'\')">Ask someone else</button></span></div></article>';
      return;
    }

    shown++;
    var shots=(e.mem||[]).filter(function(m){return !m.waiting;}).length;
    var wt=(e.mem||[]).filter(function(m){return m.waiting;});
    var pd=(e.mem||[]).some(function(m){return m.pending;});
    var faces=(e.mem||[]).map(function(m){ return m.waiting
      ? '<span class="ls-face wait" title="'+P[m.w][0]+' \u2014 asked, still quiet">'+m.w+'</span>'
      : '<span class="ls-face" style="background:'+P[m.w][2]+'" title="'+P[m.w][0]+' · '+P[m.w][1]+'">'+m.w+'</span>';
    }).join('');

    h+='<article class="ls-entry'+(e.dream?' dream':'')+'" data-y="'+e.y+'">'+
      '<button class="ls-open" aria-label="Open '+e.t+'" onclick="LS.openM(\''+e.id+'\')">'+photos(e)+
      '<div class="ls-body"><div class="ls-rail">'+
        (e.d?'<div class="d">'+e.d+'</div><div class="m">'+e.m+'</div>':'')+
        '<div class="y">'+e.y+'</div><div class="bar" style="background:'+C[e.ty]+'"></div></div><div>'+
      (e.refl
        ? '<div class="ls-meta" style="margin-top:0">Reflection <span class="sep"></span> '+e.about+'</div>'+
          '<div class="ls-refl">'+e.x+'</div>'
        : '<div class="ls-title">'+e.t+'</div>'+
          '<div class="ls-meta">'+(e.dream?'A dream · not yet <span class="sep"></span> ':'')+
            (e.kind&&!e.ph?e.kind+' <span class="sep"></span> ':'')+
            (shots?shots+' memor'+(shots>1?'ies':'y'):'no memories yet')+
            (countLine(e)?' <span class="sep"></span> '+countLine(e):'')+'</div>'+
          (e.x?'<div class="ls-text">'+e.x+'</div>'
             :'<div class="ls-untold">The date is safe. The story is not written yet.</div>')) +
      '</div></div></button>'+
      '<div class="ls-foot">'+
        (e.dream?'<button class="ls-cbtn" onclick="LS.happened(\''+e.id+'\')">'+
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l6 6L20 6"/></svg>It happened</button>':'')+
        (faces?'<span class="ls-stack">'+faces+'</span>':'')+
        '<span class="ls-fx">'+(wt.length?P[wt[0].w][0].split(' ')[0]+' is quiet':(shots?'':'Nobody has told this but you'))+'</span>'+
        '<span class="ls-fa">'+
          '<button class="ls-ib" aria-label="Edit '+e.t+'" onclick="LS.openM(\''+e.id+'\',1)">'+
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6"><path d="M15.2 5.2l3.6 3.6M16.7 3.7a2.5 2.5 0 013.6 3.6L6.5 21H3v-3.6L16.7 3.7z"/></svg></button>'+
          '<button class="ls-cbtn'+(pd?' hot':'')+'" aria-label="Memories on '+e.t+'" onclick="LS.openM(\''+e.id+'\')">'+
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linejoin="round"><path d="M20 15a2 2 0 01-2 2H8l-4 4V5a2 2 0 012-2h12a2 2 0 012 2z"/></svg>'+
          (pd?'<b>1</b> waiting for you':(shots?'<b>'+shots+'</b> memor'+(shots>1?'ies':'y'):'Ask someone'))+'</button>'+
        '</span></div>'+
      (shots||wt.length?'':'<div class="ls-ask"><div class="ls-askt">Nobody has told this but you</div>'+
        '<div class="ls-asks">Someone else was there, and saw it from outside. That is always the part you are missing.</div>'+
        '<div class="lsc-add-inline-btn ls-askbtn" role="button" tabindex="0" onclick="LS.openAsk(\''+e.id+'\')">'+
        '<span class="lsc-add-inline-circle"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19c0-3-2.7-5-6-5s-6 2-6 5"/><circle cx="9" cy="8" r="3.5"/><path d="M18 8v6M15 11h6"/></svg></span>'+
        '<span class="lsc-add-inline-text">Ask someone who was there</span></div></div>')+
      '</article>';
  });

  if(!shown) h+='<div class="ls-pad"><div class="ls-in" style="text-align:center;padding:22px 0">'+
    '<div style="font:600 20px/27px \'Source Serif 4\',serif">Nothing matches \u201c'+q+'\u201d</div>'+
    '<div class="ls-sec-s">It may just not be written down yet.</div>'+
    '<div class="ls-chips" style="justify-content:center;margin-top:16px">'+
    '<button class="ls-chip plain" onclick="LS.clearQ()">Clear search</button>'+
    '<button class="ls-chip plain" onclick="LS.newMoment()">Write it now</button></div></div></div>';

  if(!q && (!REAL || REAL.unasked > 0)) h+='<div class="ls-invite"><span class="ls-invite-t">'+
    (REAL ? '<b>'+REAL.unasked+(REAL.unasked===1?' person</b> runs':' people</b> run') : '<b>Nine people</b> run')+
    ' through your story and have never been asked a thing.</span>'+
    '<button class="go" onclick="document.querySelector(\'[data-v=ppl]\').click()">See who</button></div>';

  document.getElementById('ls-p-tl').innerHTML=h;
};
LS.clearQ=function(){ var i=document.getElementById('ls-q'); i.value=''; LS.render(); i.focus(); };

/* ── under someone else's memory ── */
function underMemory(eid,i,m){
  var who=P[m.w][0].split(' ')[0];
  var h='<div class="ls-under">';
  h+= m.inStory
    ? '<span class="ls-instory"><svg width="11" height="9" viewBox="0 0 10 8" fill="none" stroke="#3E8B34" stroke-width="1.9" stroke-linecap="round"><path d="M1 4l2.6 2.6L9 1.2"/></svg>In the story · '+who+' was told</span>'+
      '<button class="ls-i" aria-label="What that means" onclick="LS.info(event,\'They were told\',\''+who+' got a message the moment you added it: their memory is now part of your story. That one line is what brings people back with a second memory.\')">i</button>'
    : '<span class="ls-instory" style="color:#A85F00">Not in the story yet</span>';
  h+='<button class="ls-ua" onclick="LS.openReply(\''+eid+'\','+i+')">Write back</button>';
  h+='<button class="ls-ua" onclick="LS.followUp(\''+eid+'\',\''+who+'\')">Ask one more</button></div>';
  if(m.reply){
    var r=P[m.reply.w];
    h+='<div class="ls-thread"><div class="ls-trow"><span class="ls-face" style="background:'+r[2]+'">'+m.reply.w+'</span>'+
      '<div><div class="ls-tn">'+(r[0]==='Sarah Johnson'?'You':r[0])+'<span>wrote back</span></div>'+
      '<div class="ls-tx">'+m.reply.x+'</div></div></div></div>';
  }
  h+='<div id="ls-rb-'+eid+'-'+i+'" hidden style="margin-top:11px;padding:12px 15px;border-radius:18px;'+
     'background:rgba(255,255,255,.6);box-shadow:inset 0 0 0 1px #FFFFFF">'+
     '<textarea rows="2" style="width:100%;border:none;background:none;outline:none;resize:none;'+
     'font:400 13.5px/21px \'Inter\',sans-serif" placeholder="Write back to '+who+'\u2026" oninput="LS.rbChk(this)"></textarea>'+
     '<div style="display:flex;align-items:center;gap:12px;margin-top:9px">'+
     '<span style="font:400 11.5px/16px \'Inter\',sans-serif;opacity:.4">'+who+' gets it as a message and can answer under this memory.</span>'+
     '<button class="ls-ua" style="margin-left:auto" disabled onclick="LS.sendReply(this,\''+who+'\')">Send</button></div></div>';
  return h;
}
function memMedia(m){
  var who=P[m.w][0].split(' ')[0];
  if(m.vid) return '<div class="ls-mph n1"><span style="background:'+G[m.g]+';position:relative">'+
    '<span class="ls-vb"><svg width="8" height="10" viewBox="0 0 9 11" fill="#fff"><path d="M0 0l9 5.5L0 11z"/></svg>'+m.vid+'</span></span></div>'+
    '<div class="ls-credit">Video by <b>'+who+'</b></div>';
  if(!m.ph) return '';
  var sp='';
  for(var i=0;i<m.ph;i++) sp+='<span style="background:'+G[(m.g+i)%G.length]+
    '" onclick="LS.lightbox(\''+G[(m.g+i)%G.length]+'\',\'Photo by '+who+'\',\'Sent with their memory\')"></span>';
  return '<div class="ls-mph n'+Math.min(m.ph,2)+'">'+sp+'</div>'+
    '<div class="ls-credit">'+m.ph+' photo'+(m.ph>1?'s':'')+' by <b>'+who+'</b></div>'+
    '<button class="ls-ua" onclick="LS.say(\'Copied to your Album \\u2014 '+who+' stays credited\')">Save to my album</button>';
}
LS.openReply=function(eid,i){ var el=document.getElementById('ls-rb-'+eid+'-'+i);
  if(!el)return; el.hidden=!el.hidden; if(!el.hidden) el.querySelector('textarea').focus(); };
LS.rbChk=function(t){ t.parentNode.querySelector('button').disabled=!t.value.trim(); };
LS.sendReply=function(b,who){ var box=b.closest('div').parentNode; box.hidden=true;
  box.querySelector('textarea').value=''; b.disabled=true;
  LS.say('Sent to '+who+'. Their answer lands under this memory.'); };
LS.followUp=function(eid,who){
  var e=byId(eid);
  sheet('<div class="ls-sheet-t">Ask '+who+' one more</div>'+
    '<div class="ls-sheet-s">About the memory they already sent · '+e.t+'</div>'+
    '<div class="ls-lbl">Pick up where they stopped</div>'+
    '<div class="ls-chips" style="margin-top:0">'+
      '<button class="ls-chip plain" onclick="LS.setQ2(this)">What happened next?</button>'+
      '<button class="ls-chip plain" onclick="LS.setQ2(this)">Who else was there?</button>'+
      '<button class="ls-chip plain" onclick="LS.setQ2(this)">Do you have a photo of it?</button></div>'+
    '<div class="ls-field"><div class="ls-fieldw" style="align-items:flex-start;padding-top:12px">'+
      '<textarea class="ls-fieldi" id="ls-q2" rows="2" style="font-weight:400">What happened next?</textarea></div>'+
      '<div class="ls-fieldl">'+who+' already answered once \u2014 a second question is far easier than a first</div></div>'+
    footer('Send', "LS.openM('"+eid+"');LS.say('Sent to "+who+"')"));
};
LS.setQ2=function(b){ var t=document.getElementById('ls-q2'); if(t) t.value=b.textContent.trim(); };

/* ── MOMENT DETAIL + COMPOSER ── */
LS.openM = function(id, edit){
  var e=byId(id); if(!e) return;
  var mem='';
  (e.mem||[]).forEach(function(m,mi){
    var p=P[m.w], nm=p[0], rel=p[1], cl=p[2];
    if(m.waiting){
      mem+='<div class="ls-mpad waiting"><span class="ls-face wait" style="margin:0">'+m.w+'</span>'+
        '<div style="flex:1;min-width:0"><div class="ls-mn">'+nm+'</div><div class="ls-mr">'+rel+' · asked</div>'+
        '<div class="ls-mnote">'+m.note+' <em>'+m.since+'</em></div>'+
        '<div class="ls-chips">'+
          '<button class="ls-chip plain" onclick="LS.say(\'A second letter goes out tomorrow at 10:00\')">Nudge once</button>'+
          '<button class="ls-chip plain" onclick="LS.say(\'Swapped for an easier question\')">Ask something easier</button>'+
          '<button class="ls-chip plain" onclick="LS.say(\'Passed to someone else\')">Ask someone else</button>'+
          '<button class="ls-chip plain" onclick="LS.say(\'Withdrawn\')">Stop asking</button></div>'+
        '<div class="ls-credit" style="margin-top:9px">Reminders and who can see what are in <b>Tasks &amp; reminders</b>.</div>'+
        '</div></div>';
    } else if(m.pending){
      mem+='<div class="ls-mpad pending"><span class="ls-face" style="background:'+cl+';margin:0">'+m.w+'</span>'+
        '<div style="flex:1;min-width:0"><div class="ls-mn">'+nm+
        ' <span class="ls-pill" style="background:rgba(255,149,0,.2);color:#A85F00;box-shadow:none;margin-left:5px">Only you can see this</span></div>'+
        '<div class="ls-mr">'+rel+' · '+m.dt+'</div><div class="ls-mt">'+m.x+'</div>'+memMedia(m)+
        '<div style="display:flex;gap:14px;align-items:center;margin-top:13px;flex-wrap:wrap">'+
        '<button class="ls-submit sm" onclick="LS.say(\'Added. It is part of the story now.\')">'+
          '<span class="ls-submit-l">Add to story</span><span class="ls-submit-d"></span>'+
          '<span class="ls-submit-c">'+arrow()+'</span></button>'+
        '<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.say(\'Hidden. They are not told.\')">Hide</button>'+
        '</div></div></div>';
    } else if(m.audio){
      mem+='<div class="ls-mpad"><span class="ls-face" style="background:'+cl+';margin:0">'+m.w+'</span>'+
        '<div style="flex:1;min-width:0"><div class="ls-mn">'+nm+'</div><div class="ls-mr">'+rel+' · '+m.dt+' · spoken</div>'+
        '<div class="ls-audio"><button class="ls-play" onclick="LS.playWav(this)">'+
        '<svg width="9" height="11" viewBox="0 0 9 11" fill="#fff"><path d="M0 0l9 5.5L0 11z"/></svg></button>'+
        '<span class="ls-wav"></span><span class="ls-dur">'+m.audio+'</span></div>'+
        underMemory(e.id,mi,m)+'</div></div>';
    } else {
      mem+='<div class="ls-mpad"><span class="ls-face" style="background:'+cl+';margin:0">'+m.w+'</span>'+
        '<div style="flex:1;min-width:0"><div class="ls-mn">'+nm+'</div><div class="ls-mr">'+rel+' · '+m.dt+'</div>'+
        '<div class="ls-mt">'+m.x+'</div>'+memMedia(m)+underMemory(e.id,mi,m)+'</div></div>';
    }
  });

  sheet(
    '<div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap">'+
      '<span style="font:600 12px/16px \'Inter\',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:'+C[e.ty]+'">'+
        (TYPES.filter(function(t){return t[0]===e.ty;})[0]||['','Moment'])[1]+'</span>'+
      '<span class="ls-sheet-s" style="margin:0">'+(e.d?e.d+' '+e.m+' ':'')+e.y+'</span>'+
      '<span class="ls-saved" id="ls-saved">Saved</span></div>'+
    '<div class="ls-sheet-t ls-ed" contenteditable spellcheck="false" data-ph="Untitled" oninput="LS.mark()">'+e.t+'</div>'+
    '<div class="ls-ed" style="font:400 15.5px/26px \'Inter\',sans-serif;opacity:.8;margin-top:12px" '+
      'contenteditable spellcheck="false" data-ph="Tell it here\u2026" oninput="LS.mark()">'+(e.x||'')+'</div>'+

    '<div class="ls-compose">'+
      '<button class="ls-cb" onclick="LS.pickAlbum(\''+e.id+'\')"><i>'+
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M3 16l5-4 4 3 3-2 6 5"/></svg></i>Photos</button>'+
      '<button class="ls-cb" onclick="LS.openRec(\''+e.id+'\',\'voice\')"><i>'+
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3" stroke-linecap="round"/></svg></i>Record voice</button>'+
      '<button class="ls-cb" onclick="LS.openRec(\''+e.id+'\',\'video\')"><i>'+
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3z"/></svg></i>Record video</button>'+
    '</div><div id="ls-strip-'+e.id+'"></div>'+

    (mem?'<div class="ls-lbl">Memories from others</div>'+mem:'')+
    '<div class="lsc-add-inline-btn ls-askbtn" role="button" tabindex="0" onclick="LS.openAsk(\''+e.id+'\')">'+
      '<span class="lsc-add-inline-circle"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19c0-3-2.7-5-6-5s-6 2-6 5"/><circle cx="9" cy="8" r="3.5"/><path d="M18 8v6M15 11h6"/></svg></span>'+
      '<span class="lsc-add-inline-text">Ask someone who was there</span></div>'+
    '<div style="display:flex;gap:14px;align-items:center;margin-top:26px;flex-wrap:wrap">'+
      '<button class="ls-submit sm" onclick="LS.close();LS.say(\'Changes are already saved\')">'+
        '<span class="ls-submit-l">Done</span><span class="ls-submit-d"></span>'+
        '<span class="ls-submit-c">'+arrow()+'</span></button>'+
      '<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.del(\''+e.id+'\')">Delete</button>'+
    '</div>');
  LS.drawStrip(e.id);
  if(edit) setTimeout(function(){ var el=document.querySelector('.ls-sheet .ls-ed'); if(el) el.focus(); },350);
};

/* ── media strip: reorder, remove, caption, cover ── */
LS.drawStrip=function(id){
  var box=document.getElementById('ls-strip-'+id); if(!box) return;
  var arr=MEDIA[id]||[];
  if(!arr.length){
    box.innerHTML='<div class="ls-drop" ondragover="LS.hot(this,1,event)" ondragleave="LS.hot(this,0)" '+
      'ondrop="LS.hot(this,0,event);LS.addFiles(\''+id+'\',2)" onclick="LS.pickAlbum(\''+id+'\')">'+
      '<div class="ls-dropt">Nothing added yet</div>'+
      '<div class="ls-drops">Drop photos here, or choose from your album.</div></div>';
    return;
  }
  var h='<div class="ls-strip">';
  arr.forEach(function(m,i){
    var bg = m.k==='photo' ? G[m.g] : 'linear-gradient(140deg,#E4E7EC,#C6CBD4)';
    h+='<div><div class="ls-tile" draggable="true" style="background:'+bg+'" '+
      'ondragstart="LS.dragS(this,\''+id+'\','+i+')" ondragend="LS.dragE(this)" '+
      'ondragover="LS.dragO(this,event)" ondragleave="this.classList.remove(\'over\')" '+
      'ondrop="LS.dropT(this,\''+id+'\','+i+')" '+
      'onclick="if(!event.target.closest(\'.x,.ls-setcov\'))LS.tileClick(\''+id+'\','+i+')">'+
      (m.cover?'<span class="ls-cov">Cover</span>'
        :(m.k==='photo'?'<button class="ls-setcov" onclick="LS.setCover(\''+id+'\','+i+')">Make cover</button>':''))+
      (m.k!=='photo'?'<span class="ls-vb"><svg width="8" height="10" viewBox="0 0 9 11" fill="#fff"><path d="M0 0l9 5.5L0 11z"/></svg>'+m.dur+'</span>':'')+
      '<button class="x" title="Remove" onclick="LS.rmMedia(\''+id+'\','+i+')">'+
      '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'+
      '<input class="ls-cap" value="'+(m.cap||'')+'" placeholder="Add a caption" '+
      'oninput="LS.setCap(\''+id+'\','+i+',this.value)"></div>';
  });
  box.innerHTML=h+'</div>';
};
LS.setCap=function(id,i,v){ MEDIA[id][i].cap=v; LS.mark(); };
LS.hot=function(el,on,ev){ if(ev)ev.preventDefault(); el.classList.toggle('hot',!!on); };
var DRAG=null;
LS.dragS=function(el,id,i){ DRAG={id:id,i:i}; el.classList.add('drag'); };
LS.dragE=function(el){ el.classList.remove('drag');
  [].slice.call(document.querySelectorAll('.ls-tile.over')).forEach(function(t){t.classList.remove('over');}); };
LS.dragO=function(el,ev){ ev.preventDefault(); el.classList.add('over'); };
LS.dropT=function(el,id,j){
  el.classList.remove('over');
  if(!DRAG||DRAG.id!==id) return;
  var a=MEDIA[id], m=a.splice(DRAG.i,1)[0]; a.splice(j,0,m);
  var first=a.findIndex(function(x){return x.k==='photo';});
  a.forEach(function(x,k){ x.cover=(k===first); });
  DRAG=null; LS.drawStrip(id); LS.mark(); LS.say('Reordered — the first photo is now the cover');
};
LS.setCover=function(id,i){
  MEDIA[id].forEach(function(m){m.cover=false;});
  var m=MEDIA[id].splice(i,1)[0]; m.cover=true; MEDIA[id].unshift(m);
  LS.drawStrip(id); LS.mark(); LS.say('Cover changed');
};
var rmStack=null;
LS.rmMedia=function(id,i){
  rmStack={id:id,i:i,item:MEDIA[id][i]};
  MEDIA[id].splice(i,1);
  if(MEDIA[id].length && !MEDIA[id].some(function(m){return m.cover;})){
    var f=MEDIA[id].findIndex(function(m){return m.k==='photo';}); if(f>-1) MEDIA[id][f].cover=true;
  }
  LS.drawStrip(id); LS.mark();
  var t=document.getElementById('ls-toast');
  t.className='ls-toast on';
  t.innerHTML='Removed<span class="ls-undob" onclick="LS.undoMedia()">Undo</span>';
  clearTimeout(TT); TT=setTimeout(function(){t.className='ls-toast';},7000);
};
LS.undoMedia=function(){
  if(!rmStack) return;
  MEDIA[rmStack.id].splice(rmStack.i,0,rmStack.item);
  LS.drawStrip(rmStack.id); rmStack=null;
  document.getElementById('ls-toast').className='ls-toast'; LS.say('Restored');
};
LS.tileClick=function(id,i){
  var m=MEDIA[id][i];
  if(m.k==='photo') LS.lightbox(G[m.g],'Your photograph',m.cap||'No caption yet');
  else LS.openRec(id, m.k==='audio'?'voice':'video', i);
};
LS.addFiles=function(id,n){
  for(var i=0;i<n;i++) MEDIA[id].push({k:'photo',g:Math.floor(Math.random()*G.length),cap:'',
    cover:!MEDIA[id].some(function(m){return m.cover;})});
  LS.drawStrip(id); LS.mark(); LS.say(n+' photo'+(n>1?'s':'')+' added');
};

/* ── album picker ── */
var PICK=[];
LS.pickAlbum=function(id){
  PICK=[];
  var g=''; for(var i=0;i<24;i++) g+='<i style="background:'+G[i%G.length]+'" aria-pressed="false" onclick="LS.tgPick(this,'+i+')"></i>';
  sheet('<div class="ls-sheet-t">Add photos</div>'+
    '<div class="ls-sheet-s">From your album, or straight from this device.</div>'+
    '<div class="ls-drop" ondragover="LS.hot(this,1,event)" ondragleave="LS.hot(this,0)" '+
      'ondrop="LS.hot(this,0,event);LS.say(\'2 files ready\')" onclick="LS.say(\'File picker opens\')">'+
      '<div class="ls-dropt">Drop files here</div>'+
      '<div class="ls-drops">Or tap to choose from this device · JPG, PNG, MP4, MOV</div></div>'+
    '<div class="ls-lbl">Your album</div><div class="ls-alb">'+g+'</div>'+
    '<div style="display:flex;align-items:center;gap:14px;margin-top:20px">'+
      '<span class="ls-sheet-s" id="ls-pickn" style="margin:0">Nothing selected</span>'+
      '<span style="margin-left:auto;display:flex;gap:14px;align-items:center">'+
        '<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.openM(\''+id+'\')">Cancel</button>'+
        '<button class="ls-submit sm" id="ls-pickadd" disabled onclick="LS.confirmPick(\''+id+'\')">'+
          '<span class="ls-submit-l">Add</span><span class="ls-submit-d"></span>'+
          '<span class="ls-submit-c">'+arrow()+'</span></button></span></div>');
};
LS.tgPick=function(el,i){
  var on=el.getAttribute('aria-pressed')==='true';
  el.setAttribute('aria-pressed',String(!on));
  if(on) PICK=PICK.filter(function(x){return x!==i;}); else PICK.push(i);
  document.getElementById('ls-pickn').textContent = PICK.length?PICK.length+' selected':'Nothing selected';
  document.getElementById('ls-pickadd').disabled = !PICK.length;
};
LS.confirmPick=function(id){
  PICK.forEach(function(i){ MEDIA[id].push({k:'photo',g:i%G.length,cap:'',
    cover:!MEDIA[id].some(function(m){return m.cover;})}); });
  var n=PICK.length; LS.openM(id); LS.say(n+' added to the moment');
};

/* ── recorder ── */
var REC=0,RI=null,RSEC=0,RTIX=0,RID=null,RKIND=null,REDIT=null;
var RTXT='I still cannot describe the noise the rain made on that porch roof. We stood under it for maybe two minutes and neither of us said anything, and I remember thinking this is the bit I will keep.';
LS.openRec=function(id,kind,idx){
  RID=id; RKIND=kind; REDIT=(idx===undefined?null:idx);
  var ex = REDIT!==null ? MEDIA[id][REDIT] : null;
  var bars=''; for(var i=0;i<40;i++) bars+='<i style="height:4px"></i>';
  sheet('<div style="display:flex;align-items:baseline;gap:10px">'+
      '<div class="ls-sheet-t">'+(ex?'Edit this recording':(kind==='voice'?'Record your voice':'Record video'))+'</div>'+
      '<span class="ls-saved" id="ls-saved">Saved</span></div>'+
    '<div class="ls-sheet-s">Talk. The words appear underneath and you can fix them afterwards.</div>'+
    '<div class="ls-recbox">'+
      '<button class="ls-recdot" id="ls-recdot" onclick="LS.toggleRec()">'+
        (kind==='voice'
          ?'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3" stroke-linecap="round"/></svg>'
          :'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3z"/></svg>')+
      '</button>'+
      '<div class="ls-reclab" id="ls-reclab">'+(ex?'Tap to re-record — the old one is replaced':'Tap to start. Stop whenever you like.')+'</div>'+
      '<div class="ls-live" id="ls-live">'+bars+'</div>'+
      '<div class="ls-trans" id="ls-trans" contenteditable spellcheck="false" '+
        'data-ph="The words appear here as you speak." oninput="LS.mark()">'+(ex?(ex.txt||''):'')+'</div>'+
      '<div class="ls-origin">The original recording is always kept, even after you edit the text.</div></div>'+
    '<div class="ls-field"><div class="ls-fieldw"><input class="ls-fieldi" id="ls-reccap" value="'+
      (ex?(ex.cap||''):'')+'" placeholder="Me telling it, 2026"></div>'+
      '<div class="ls-fieldl">A short label for this recording</div></div>'+
    '<div style="display:flex;align-items:center;gap:14px;justify-content:flex-end;margin-top:20px;flex-wrap:wrap">'+
      (ex?'<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.rmMedia(\''+id+'\','+REDIT+');LS.openM(\''+id+'\')">Delete recording</button>':'')+
      '<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.stopRec();LS.openM(\''+id+'\')">Cancel</button>'+
      '<button class="ls-submit sm" id="ls-recsave" '+(ex?'':'disabled')+' onclick="LS.saveRec()">'+
        '<span class="ls-submit-l">Done</span><span class="ls-submit-d"></span>'+
        '<span class="ls-submit-c">'+arrow()+'</span></button></div>');
};
LS.toggleRec=function(){
  REC=!REC;
  var d=document.getElementById('ls-recdot'), l=document.getElementById('ls-reclab'),
      w=[].slice.call(document.getElementById('ls-live').children), t=document.getElementById('ls-trans');
  d.classList.toggle('on',REC);
  if(REC){
    RSEC=0; RTIX=t.textContent.length; l.textContent='Recording · 0:00';
    RI=setInterval(function(){
      RSEC+=.12; l.textContent='Recording · 0:'+String(Math.floor(RSEC)).padStart(2,'0');
      w.forEach(function(b,i){ b.style.height=(4+Math.random()*Math.pow(Math.sin(i*.3+Date.now()*.006),2)*28).toFixed(0)+'px'; });
      if(RTIX<RTXT.length){ RTIX+=2; t.textContent=RTXT.slice(0,RTIX); }
    },110);
  } else LS.stopRec();
};
LS.stopRec=function(){
  if(RI) clearInterval(RI); RI=null; REC=0;
  var d=document.getElementById('ls-recdot'); if(d) d.classList.remove('on');
  var w=document.getElementById('ls-live');
  if(w) [].slice.call(w.children).forEach(function(b){b.style.height='4px';});
  var l=document.getElementById('ls-reclab');
  if(l&&RSEC>1){ l.textContent='Stopped · 0:'+String(Math.floor(RSEC)).padStart(2,'0')+' recorded. Tap the text to fix anything.';
    var b=document.getElementById('ls-recsave'); if(b) b.disabled=false; }
};
LS.saveRec=function(){
  LS.stopRec();
  var txt=document.getElementById('ls-trans').textContent.trim();
  var cap=document.getElementById('ls-reccap').value.trim();
  var dur='0:'+String(Math.max(4,Math.floor(RSEC))).padStart(2,'0');
  var item={k:(RKIND==='voice'?'audio':'video'),dur:dur,cap:cap,txt:txt,g:2};
  if(REDIT!==null) Object.assign(MEDIA[RID][REDIT],item); else MEDIA[RID].push(item);
  var id=RID; LS.openM(id);
  LS.say(REDIT!==null?'Recording updated':'Recording added under the moment');
};

/* ── new moment ── */
LS.newMoment=function(){
  sheet('<div style="display:flex;align-items:baseline;gap:10px">'+
      '<div class="ls-sheet-t">New moment</div><span class="ls-saved" id="ls-draft">Draft saved</span></div>'+
    '<div class="ls-sheet-s">A title is enough. The story can come in a month, or never.'+
      '<button class="ls-i" aria-label="Why so little is asked for" onclick="LS.info(event,\'Why we ask for so little\',\'Most life stories die on the first screen, because people believe they have to write something worthy. A date and six words is a real entry.\')">i</button></div>'+
    '<div class="ls-field"><div class="ls-fieldw"><input class="ls-fieldi" id="ls-nt" placeholder="The day we married" oninput="LS.chk()"></div>'+
      '<div class="ls-fieldl">What happened</div></div>'+
    '<div class="ls-field"><div class="ls-fieldw"><input class="ls-fieldi" id="ls-nd" placeholder="14 September 1997" oninput="LS.chk()"></div>'+
      '<div class="ls-fieldl">When · \u201c1997\u201d or \u201csometime that autumn\u201d both work</div></div>'+
    '<div class="ls-field"><div class="ls-fieldw" style="align-items:flex-start;padding-top:12px">'+
      '<textarea class="ls-fieldi" rows="4" style="font-weight:400" oninput="LS.chk()" placeholder="However it comes out. Nobody is marking this."></textarea></div>'+
      '<div class="ls-fieldl">What happened · you can leave this for later</div></div>'+
    '<div class="ls-chips">'+
      '<button class="ls-chip plain" onclick="LS.say(\'Recording \\u2014 the transcript fills the field\')">Say it instead</button>'+
      '<button class="ls-chip plain" onclick="LS.say(\'Album opens\')">Add photos</button></div>'+
    '<div class="ls-lbl">Who else was there</div>'+
    '<div class="ls-chips" style="margin-top:0">'+
      askKeys(5).map(function(k){
        return '<button class="ls-chip" aria-pressed="false" onclick="LS.pick(this)">'+
          '<span class="ls-face" style="background:'+P[k][2]+'">'+k+'</span>'+P[k][0].split(' ')[0]+'</button>';
      }).join('')+'</div>'+
    '<div class="ls-credit" style="margin-top:12px">Each gets one question \u2014 not an invitation to join anything. '+
      'Their answer lands under this moment, and only you decide whether it stays.</div>'+
    '<div style="display:flex;justify-content:flex-end;margin-top:22px">'+
      '<button class="ls-submit" id="ls-nsave" disabled onclick="LS.close();LS.say(\'Saved. It is in the story now.\')">'+
        '<span class="ls-submit-l">Save</span><span class="ls-submit-d"></span>'+
        '<span class="ls-submit-c">'+arrow()+'</span></button></div>');
  setTimeout(function(){ var n=document.getElementById('ls-nt'); if(n) n.focus(); },350);
};
var DT=null;
LS.chk=function(){
  var nt=document.getElementById('ls-nt'), ns=document.getElementById('ls-nsave');
  if(!nt||!ns) return;
  ns.disabled=!nt.value.trim();
  var d=document.getElementById('ls-draft'); if(!d) return;
  clearTimeout(DT); DT=setTimeout(function(){ d.classList.add('on');
    setTimeout(function(){d.classList.remove('on');},1600); },700);
};

/* ── ask someone ── */
LS.openAsk=function(id,who){
  var e=byId(id);
  sheet('<div class="ls-sheet-t">Ask for a memory</div>'+
    '<div class="ls-sheet-s">About <b>'+e.t+'</b>'+(e.d?' · '+e.d+' '+e.m+' '+e.y:' · '+e.y)+'</div>'+
    '<div class="ls-lbl">Who was there</div>'+
    '<div class="ls-chips" style="margin-top:0">'+
      askKeys(4).map(function(k){
        return '<button class="ls-chip" aria-pressed="'+(k===who)+'" onclick="LS.pick(this)">'+
          '<span class="ls-face" style="background:'+P[k][2]+'">'+k+'</span>'+
          P[k][0].split(' ')[0]+' · '+P[k][1].toLowerCase()+'</button>';
      }).join('')+
      '<button class="ls-chip plain" onclick="LS.say(\'Contacts open\')">Someone else</button></div>'+
    '<div class="ls-lbl">The question · written for you</div>'+
    '<div class="ls-field" style="margin-top:0"><div class="ls-fieldw" style="align-items:flex-start;padding-top:12px">'+
      '<textarea class="ls-fieldi" rows="2" style="font-weight:400">What do you remember about '+
      e.t.toLowerCase()+'? Anything at all \u2014 even the small things.</textarea></div>'+
      '<div class="ls-fieldl">We wrote this one. Change it if it sounds like us instead of you.</div></div>'+
    '<div class="ls-credit" style="margin-top:16px">They answer by replying to the email. '+
      'No account, no password, nothing to install.</div>'+
    '<div style="display:flex;align-items:center;gap:16px;justify-content:flex-end;margin-top:20px;flex-wrap:wrap">'+
      '<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.say(\'Link copied \\u2014 paste it in the family chat\')">Copy a link</button>'+
      '<button class="ls-submit" onclick="LS.close();LS.say(\'Sent. The answer comes to them, not to you.\')">'+
        '<span class="ls-submit-l">Send</span><span class="ls-submit-d"></span>'+
        '<span class="ls-submit-c">'+arrow()+'</span></button></div>');
};
LS.pick=function(e){ e.setAttribute('aria-pressed', e.getAttribute('aria-pressed')==='true'?'false':'true'); };

/* ── a dream that came true ── */
LS.happened=function(id){
  var e=byId(id);
  sheet('<div class="ls-sheet-t">It happened</div>'+
    '<div class="ls-sheet-s">\u201c'+e.t+'\u201d stops being something ahead of you and takes its real place.</div>'+
    '<div class="ls-field"><div class="ls-fieldw"><input class="ls-fieldi" placeholder="When exactly?"></div>'+
      '<div class="ls-fieldl">The real date · it moves to that year in the story</div></div>'+
    '<div class="ls-field"><div class="ls-fieldw" style="align-items:flex-start;padding-top:12px">'+
      '<textarea class="ls-fieldi" rows="3" style="font-weight:400" placeholder="How was it, next to how you imagined it?"></textarea></div>'+
      '<div class="ls-fieldl">What you wrote while you were only hoping stays underneath</div></div>'+
    footer('Move it in', "LS.say('Moved into the story. The old wish is kept under it.')"));
};

/* ── delete with undo ── */
var removed=null, TT=null;
LS.del=function(id){
  var i=E.findIndex(function(x){return x.id===id;}); if(i<0) return;
  removed={item:E[i],index:i}; E.splice(i,1);
  var j=ENT.findIndex(function(x){return x.id===id;}); if(j>-1) ENT.splice(j,1);
  LS.close(); LS.render();
  var t=document.getElementById('ls-toast');
  t.className='ls-toast on';
  t.innerHTML='Moment deleted<span class="ls-undob" onclick="LS.undo()">Undo</span>';
  clearTimeout(TT); TT=setTimeout(function(){t.className='ls-toast';},7000);
};
LS.undo=function(){
  if(!removed) return;
  E.splice(removed.index,0,removed.item); ENT.push(removed.item);
  removed=null; LS.render();
  document.getElementById('ls-toast').className='ls-toast'; LS.say('Restored');
};

/* ── sheet plumbing ── */
var lastFocus=null;
function arrow(){ return '<svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="#000" '+
  'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l7 7-7 7"/></svg>'; }
function footer(label,fn){
  return '<div style="display:flex;gap:16px;align-items:center;justify-content:flex-end;margin-top:20px">'+
    '<button style="font:400 13.5px/20px \'Inter\',sans-serif;opacity:.5" onclick="LS.close()">Cancel</button>'+
    '<button class="ls-submit sm" onclick="LS.close();'+fn+'">'+
      '<span class="ls-submit-l">'+label+'</span><span class="ls-submit-d"></span>'+
      '<span class="ls-submit-c">'+arrow()+'</span></button></div>';
}
function sheet(inner){
  lastFocus=document.activeElement;
  document.getElementById('ls-modals').innerHTML=
    '<div class="ls-scrim" onclick="if(event.target===this)LS.close()">'+
      '<div class="ls-sheet" role="dialog" aria-modal="true">'+
        '<button class="ls-grab" aria-label="Close" onclick="LS.close()"></button>'+
        '<div class="ls-sp">'+inner+'</div></div></div>';
  document.body.style.overflow='hidden';
  [].slice.call(document.querySelectorAll('.ls-wav')).forEach(function(w){
    if(w.children.length) return;
    for(var i=0;i<40;i++){ var b=document.createElement('i');
      b.style.height=(4+Math.abs(Math.sin(i*.72))*14+Math.random()*3).toFixed(0)+'px'; w.appendChild(b); }
  });
}
LS.close=function(){
  document.getElementById('ls-modals').innerHTML='';
  document.body.style.overflow='';
  if(lastFocus&&document.contains(lastFocus)) lastFocus.focus();
  lastFocus=null;
};
var MT=null;
LS.mark=function(){
  var s=document.getElementById('ls-saved'); if(!s) return;
  s.classList.add('on'); clearTimeout(MT);
  MT=setTimeout(function(){ s.classList.remove('on'); },1400);
};
LS.playWav=function(btn){
  var bars=[].slice.call(btn.parentNode.querySelector('.ls-wav').children), i=0;
  var t=setInterval(function(){
    bars.forEach(function(b,n){ b.classList.toggle('on', n<=i); });
    if(++i>=bars.length){ clearInterval(t);
      setTimeout(function(){ bars.forEach(function(b){b.classList.remove('on');}); },700); }
  },55);
};
LS.lightbox=function(bg,t,sub){
  var d=document.createElement('div'); d.className='ls-lb'; d.id='ls-lb';
  d.innerHTML='<button class="ls-lbx" onclick="LS.closeLB()">'+
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>'+
    '<div style="position:relative"><div class="ls-lbimg" style="background:'+bg+'"></div>'+
    '<div class="ls-lbc"><div class="ls-lbt">'+t+'</div><div class="ls-lbs">'+sub+'</div></div></div>';
  d.onclick=function(ev){ if(ev.target===d) LS.closeLB(); };
  document.body.appendChild(d);
};
LS.closeLB=function(){ var l=document.getElementById('ls-lb'); if(l) l.remove(); };
LS.info=function(ev,title,body){
  ev.stopPropagation(); ev.preventDefault(); LS.closeInfo();
  var d=document.createElement('div'); d.className='ls-pop'; d.id='ls-pop';
  d.innerHTML='<b>'+title+'</b>'+body;
  document.body.appendChild(d);
  var r=ev.currentTarget.getBoundingClientRect();
  var x=Math.min(innerWidth-d.offsetWidth-14, Math.max(14, r.left-10));
  var y=r.bottom+10;
  if(y+d.offsetHeight>innerHeight-14) y=Math.max(14, r.top-d.offsetHeight-10);
  d.style.left=x+'px'; d.style.top=y+'px';
  setTimeout(function(){ document.addEventListener('click', LS.closeInfo, {once:true}); },10);
};
LS.closeInfo=function(){ var p=document.getElementById('ls-pop'); if(p) p.remove(); };
LS.say=function(m){
  var t=document.getElementById('ls-toast');
  t.className='ls-toast on'; t.textContent=m;
  clearTimeout(TT); TT=setTimeout(function(){ t.className='ls-toast'; },2600);
};

/* ── CALENDAR ── */
var MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var CY=1997;
function drawCal(){
  var inY=ENT.filter(function(e){return e.y===CY;}), idx=YEARS.indexOf(CY);
  var h='<div class="ls-pad"><div class="ls-in"><div class="ls-caln">'+
    '<span class="ls-caly">'+CY+'</span>'+
    '<span class="ls-sec-s" style="margin:0">'+inY.map(function(e){return e.t;}).join(' · ')+'</span>'+
    '<span style="margin-left:auto;display:flex;gap:8px">'+
      '<button class="ls-cala" '+(idx===0?'disabled':'')+' onclick="LS.shiftY(-1)">'+
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>'+
      '<button class="ls-cala" '+(idx===YEARS.length-1?'disabled':'')+' onclick="LS.shiftY(1)">'+
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg></button>'+
    '</span></div><div class="ls-months">';
  for(var m=0;m<12;m++){
    h+='<div class="ls-month"><div class="ls-monthn">'+MO[m]+'</div>'+
      '<div class="ls-dw"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div><div class="ls-grid">';
    var first=(new Date(CY,m,1).getDay()+6)%7, days=new Date(CY,m+1,0).getDate();
    for(var x=0;x<first;x++) h+='<span class="ls-cell empty"></span>';
    for(var dd=1;dd<=days;dd++){
      var hit=inY.filter(function(e){return e.mo===m&&e.day===dd;})[0];
      h+= hit
        ? '<span class="ls-cell has" style="background:'+(hit.ph?G[hit.g]:C[hit.ty])+'" title="'+hit.t+'" onclick="LS.openM(\''+hit.id+'\')">'+dd+'</span>'
        : '<span class="ls-cell">'+dd+'</span>';
    }
    h+='</div></div>';
  }
  document.getElementById('ls-p-cal').innerHTML=h+'</div></div></div>';
}
LS.shiftY=function(n){ var i=YEARS.indexOf(CY);
  CY=YEARS[Math.max(0,Math.min(YEARS.length-1,i+n))]; drawCal(); };
drawCal();

/* ── MEDIA ── */
(function(){
  if (REAL) {
    /* THE WALL — not a media grid (the record's Album tab owns that).
       Titles live ON the pictures; a tile wakes on hover. The music is
       the user's own choice, kept on the record. */
    var MOODS = ['No music', 'Calm piano', 'Warm strings', 'Soft guitar'];
    function drawWall(){
      var mood = localStorage.getItem('paLsWallMood') || 'No music';
      /* The partner-proposal .mosaic pattern (the approved wall):
         photo tiles with the caption ON the picture, muted at rest,
         waking on hover; the strongest written moments become dark
         serif statement tiles; everything else lives in Timeline. */
      var wallable = ENT.filter(function(e){ return !e.locked && (e.img0 || e.ph || (e.x && String(e.x).length > 40)); });
      var pi = 0;
      var tiles = wallable.map(function(e, i){
        var voices = (e.mem||[]).filter(function(m){ return !m.waiting; }).length;
        var sub = e.y + (voices ? ' \u00b7 ' + voices + (voices===1?' voice':' voices') : '');
        if (e.img0 || e.ph) {
          var size = (pi % 5 === 2) ? ' tall' : (pi % 5 === 4) ? ' wide' : '';
          pi++;
          var inner = e.img0
            ? '<img src="'+e.img0.replace(/"/g,'&quot;')+'" alt="">'
            : '<span class="ls-mph-bg" style="background:'+G[e.g]+'"></span>';
          return '<button class="ls-mph'+size+'" onclick="LS.openM(\''+e.id+'\')">'+inner+
            '<span class="ls-mph-cap">'+e.t+' \u2014 '+sub+'</span></button>';
        }
        return '<button class="ls-msay" onclick="LS.openM(\''+e.id+'\')">'+
          '<span class="ls-msay-q">'+e.t+'</span>'+
          '<span class="ls-msay-a">'+String(e.x).slice(0,120)+(String(e.x).length>120?'\u2026':'')+' \u00b7 '+sub+'</span></button>';
      }).join('');
      document.getElementById('ls-p-med').innerHTML =
        '<div class="ls-wall-head">'+
          '<div><div class="ls-wall-t">The wall</div>'+
          '<div class="ls-sec-s">Your story in pictures and lines \u2014 it moves when you reach for it. Every tile opens its moment.</div></div>'+
        '</div>'+
        '<div class="ls-mood" role="radiogroup" aria-label="Music for the wall">'+
          '<span class="ls-mood-k">Music</span>'+
          MOODS.map(function(m){ return '<button class="ls-mood-c'+(m===mood?' on':'')+'" onclick="LS.setMood(\''+m+'\')">'+(m===mood&&m!=='No music'?'\u266a ':'')+m+'</button>'; }).join('')+
          (mood!=='No music' ? '<span class="ls-mood-note">kept on your record \u2014 it plays for every visitor</span>' : '')+
        '</div>'+
        '<div class="ls-mosaic">'+tiles+'</div>';
    }
    LS.setMood = function(m){ try{ localStorage.setItem('paLsWallMood', m); }catch(e){} drawWall(); };
    drawWall();
    return;
  }
  var byYear={};
  ENT.filter(function(e){return e.ph;}).forEach(function(e){ (byYear[e.y]=byYear[e.y]||[]).push(e); });
  var mh='<div class="ls-pad"><div class="ls-in"><div style="font:600 17px/22px \'Inter\',sans-serif">Media</div>'+
    '<div class="ls-sec-s">Every picture leads back to its moment.</div>';
  Object.keys(byYear).sort(function(a,b){return b-a;}).forEach(function(y){
    var es=byYear[y], n=es.reduce(function(s,e){return s+e.ph;},0);
    mh+='<div class="ls-mosh"><b>'+y+'</b><i></i><span>'+n+' photo'+(n>1?'s':'')+' · '+
      es.map(function(e){return e.t;}).join(', ')+'</span></div><div class="ls-mos">';
    es.forEach(function(e){ for(var i=0;i<e.ph;i++)
      mh+='<i style="background:'+G[(e.g+i)%G.length]+'" title="'+e.t+'" onclick="LS.openM(\''+e.id+'\')"></i>'; });
    mh+='</div>';
  });
  var OTH=[];
  ENT.forEach(function(e){ (e.mem||[]).forEach(function(m){
    if(m.ph) for(var i=0;i<m.ph;i++) OTH.push([e,m,(m.g+i)%G.length,0]);
    if(m.vid) OTH.push([e,m,m.g,1]);
  });});
  if(OTH.length){
    mh+='<div class="ls-mosh" style="margin-top:28px"><b>From others</b><i></i>'+
      '<span>'+OTH.length+' file'+(OTH.length>1?'s':'')+' · sent by people who were there</span></div><div class="ls-mos">';
    OTH.forEach(function(o){
      mh+='<i style="background:'+G[o[2]]+'" title="'+P[o[1].w][0]+' · '+o[0].t+'" onclick="LS.openM(\''+o[0].id+'\')">'+
        (o[3]?'<span class="ls-vb" style="left:6px;bottom:6px;padding:3px 7px">\u25B6</span>':'')+'</i>';
    });
    mh+='</div>';
  }
  document.getElementById('ls-p-med').innerHTML=mh+'</div></div>';
})();

/* ── PEOPLE ── */
(function(){
  var silent=Object.keys(ppl).filter(function(k){return ppl[k].w;});
  var spoken=Object.keys(ppl).filter(function(k){return ppl[k].n;})
    .sort(function(a,b){return ppl[b].n-ppl[a].n;});
  var h='<div class="ls-pad"><div class="ls-in"><div style="font:600 17px/22px \'Inter\',sans-serif">Asked, and still quiet</div>'+
    '<div class="ls-sec-s" style="margin-bottom:10px">All of these people run through your story and have never been asked.</div>';
  silent.forEach(function(k){
    h+='<button class="ls-pr" onclick="LS.say(\'Nudge sent to '+P[k][0]+'\')">'+
      '<span class="ls-face wait">'+k+'</span><span><span class="ls-prn">'+P[k][0]+'</span>'+
      '<span class="ls-prr">'+P[k][1]+'</span></span>'+
      '<span class="ls-prs"><em>waiting on '+ppl[k].w+' question</em></span></button>';
  });
  h+='</div></div><div class="ls-pad"><div class="ls-in"><div style="font:600 17px/22px \'Inter\',sans-serif;margin-bottom:10px">Have told you something</div>';
  spoken.forEach(function(k){
    h+='<button class="ls-pr" onclick="LS.say(\'Opens '+P[k][0]+'\\u2019s memories\')">'+
      '<span class="ls-face" style="background:'+P[k][2]+'">'+k+'</span>'+
      '<span><span class="ls-prn">'+P[k][0]+'</span><span class="ls-prr">'+P[k][1]+'</span></span>'+
      '<span class="ls-prs"><b>'+ppl[k].n+' memor'+(ppl[k].n>1?'ies':'y')+'</b></span></button>';
  });
  document.getElementById('ls-p-ppl').innerHTML=h+'</div></div>';
})();

/* ── scroll chrome + keyboard ── */
addEventListener('scroll', function(){
  var y=scrollY;
  var t=document.getElementById('ls-tools'); if(t) t.classList.toggle('stuck', y>140);
  document.getElementById('ls-totop').classList.toggle('on', y>900);
  LS.closeInfo();
},{passive:true});
addEventListener('keydown', function(e){
  if(e.key==='Escape'){ if(document.getElementById('ls-lb')) LS.closeLB(); else LS.close(); return; }
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){ e.preventDefault();
    var q=document.getElementById('ls-q'); q.focus(); q.select(); return; }
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='n'){ e.preventDefault(); LS.newMoment(); return; }
  if(!document.getElementById('ls-p-cal').hidden && !document.getElementById('ls-modals').innerHTML){
    if(e.key==='ArrowLeft') LS.shiftY(-1);
    if(e.key==='ArrowRight') LS.shiftY(1);
  }
  if(e.key==='Tab'){
    var sh=document.querySelector('.ls-sheet'); if(!sh) return;
    var f=[].slice.call(sh.querySelectorAll('a,button,input,textarea,[contenteditable]'))
      .filter(function(x){ return !x.disabled && x.offsetParent!==null; });
    if(!f.length) return;
    if(e.shiftKey && document.activeElement===f[0]){ e.preventDefault(); f[f.length-1].focus(); }
    else if(!e.shiftKey && document.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); }
  }
});

/* first paint */
document.getElementById('ls-p-tl').innerHTML='<div class="ls-sk"></div><div class="ls-sk" style="height:200px"></div>';
setTimeout(LS.render, 420);

/* ── CANONICAL FORMS (platform mount only) ──────────────────────
   In the tab the concept's demo sheets step aside for the REAL,
   canonical forms — they persist to the platform store:
   · New moment  → the canonical ANEF entry form (cardKey 'lifestory')
   · Ask someone → the canonical contributor invite modal; the request
     is filed through the same store the platform uses, so the
     awaiting chip is real
   After either succeeds the page re-reads the store and returns to
   this tab (sessionStorage flag). */
if (REAL) (function(){
  LS.newMoment = function(){
    if (document.getElementById('lifestoryEntryForm') && typeof window.openEntryForm === 'function') {
      window.openEntryForm('lifestory');
      var f = document.getElementById('lifestoryEntryForm');
      if (f) setTimeout(function(){ f.scrollIntoView({block:'center',behavior:'smooth'}); }, 120);
    } else LS.say('The moment form is not on this page');
  };
  LS.openAsk = function(id, who){
    var pid = who && REAL.keyToPid ? REAL.keyToPid[who] : null;
    if (!pid && REAL.ask && REAL.ask.length) pid = REAL.keyToPid[REAL.ask[0].ini];
    var person = (window.peopleStore || []).filter(function(p){ return p && p.id === pid; })[0];
    if (!person || typeof window.paOpenInviteModal !== 'function') { LS.say('Contacts open'); return; }
    var e = byId(id);
    window.paOpenInviteModal({
      person: person,
      eventTitle: e ? e.t : '',
      title: 'Ask for a memory',
      subtitle: e ? ('About \u201c' + e.t + '\u201d \u00b7 ' + e.y) : '',
      onSend: function(){
        var ok = window.paLsAddAskRequest && e ? window.paLsAddAskRequest(e.id, pid,
          'What do you remember about ' + (e ? e.t.toLowerCase() : 'this') + '? Anything at all \u2014 even the small things.') : false;
        try { sessionStorage.setItem('paOpenLifeStoryTab', '1'); } catch (err) {}
        if (window.showToast) window.showToast(ok ? 'Request sent to ' + person.firstName : 'Request sent');
        setTimeout(function(){ location.reload(); }, 700);
      }
    });
  };
})();

/* ── CANONICAL AVATAR PASS (platform mount only) ─────────────────
   The platform rule: a face with a photo on its record renders the
   PHOTO; only photo-less people get initials. P[k][3] carries the
   photo from the bridge. A MutationObserver upgrades every .ls-face
   the engine draws, no matter which view drew it. */
if (REAL) (function(){
  function upgrade(root){
    [].slice.call(root.querySelectorAll ? root.querySelectorAll('.ls-face') : []).forEach(function(f){
      if (f.querySelector('img,.ls-face-mono')) return;
      var k = (f.textContent || '').trim();
      var rec = P[k];
      // Canonical rule: the record's photo wins; no photo => the canonical
      // monogram (Source Serif 4 600 on rgba(0,0,0,.08)).
      if (rec && rec[3]) f.innerHTML = '<img src="' + rec[3] + '" alt="">';
      else f.innerHTML = '<span class="ls-face-mono">' + (k.replace(/\u00b7/g, '').slice(0, 2) || '?') + '</span>';
      if (rec && !f.getAttribute('title')) f.setAttribute('title', rec[0] + (rec[1] ? ' \u00b7 ' + rec[1] : ''));
    });
  }
  var host = document.getElementById('lifeStoryWrap') || document.body;
  upgrade(host);
  new MutationObserver(function(muts){
    muts.forEach(function(m){ [].slice.call(m.addedNodes).forEach(function(n){
      if (n.nodeType === 1) upgrade(n);
    }); });
  }).observe(host, { childList: true, subtree: true });
  var modals = document.getElementById('ls-modals');
  if (modals) new MutationObserver(function(){ upgrade(modals); })
    .observe(modals, { childList: true, subtree: true });
})();

})();
