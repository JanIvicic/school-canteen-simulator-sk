import { translations } from './translations.js';
import { meals, evaluate } from './rules.js';

const root=document.querySelector('#app');
const banner=document.querySelector('#cookie-banner');
const languages={sk:'Slovenčina',en:'English',de:'Deutsch',es:'Español',it:'Italiano',fr:'Français',uk:'Українська'};
const kinds=['soup','main','drink'];
const standardsUrl='https://www.minedu.sk/materialno-spotrebne-normy-a-receptury-pre-skolske-stravovanie-revizia-2024-s-ucinnostou-od-1-9-2024/';
const store={
  read(area,key,fallback) { try {const v=window[area].getItem(key);return v===null?fallback:JSON.parse(v);} catch {return fallback;} },
  write(area,key,value) { try {window[area].setItem(key,JSON.stringify(value));} catch {} }
};
let lang=store.read('localStorage','canteen.language','sk');
if (!languages[lang]) lang='sk';
let noticeDismissed=store.read('sessionStorage','canteen.storageNotice',false);
let state=store.read('sessionStorage','canteen.game',null);
const empty=()=>({soup:Array(5).fill(null),main:Array(5).fill(null),drink:Array(5).fill(null)});
if (!state || !kinds.every(k=>Array.isArray(state[k]) && state[k].length===5 &&
    state[k].every(i=>i===null || (Number.isInteger(i) && meals[i]?.type===k)))) state=empty();
let selectedDay=0;
let animation=null;
const t=k=>translations.ui[k]?.[lang] ?? translations.ui[k]?.sk ?? k;
const mealName=i=>translations.meals[i]?.[lang] ?? meals[i]?.name ?? '';
const days=()=>t('days').split(',');

function el(tag,attrs={},...children) {
  const node=document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) {
    if(k==='class') node.className=v;
    else if(k.startsWith('on') && typeof v==='function') node.addEventListener(k.slice(2),v);
    else if(v!==null && v!==false) node.setAttribute(k,v===true?'':String(v));
  }
  for(const child of children.flat(Infinity)) if(child!==null && child!==undefined)
    node.append(child instanceof Node?child:document.createTextNode(String(child)));
  return node;
}
const button=(label,fn,cls='button')=>el('button',{type:'button',class:cls,onclick:fn},label);
const link=(label,route,cls='')=>el('a',{href:'#'+route,class:cls},label);
const ext=(label,url)=>el('a',{href:url,target:'_blank',rel:'noopener noreferrer'},label);
function go(route) {if(location.hash==='#'+route) render(); else location.hash=route;}
function persist() {store.write('sessionStorage','canteen.game',state);}
function stopAnimation() {if(animation?.timer) clearInterval(animation.timer); animation=null;}
function start() {stopAnimation();state=empty();persist();selectedDay=0;go('intro');}
function icon() {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const p=document.createElementNS(svg.namespaceURI,'path');
  p.setAttribute('d','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c5 5 5 15 0 20M12 2c-5 5-5 15 0 20');
  svg.append(p);return svg;
}
function dismissNotice() {
  noticeDismissed=true;store.write('sessionStorage','canteen.storageNotice',true);renderNotice();
}
function renderNotice() {
  banner.replaceChildren();banner.hidden=noticeDismissed;
  if(!banner.hidden) banner.append(el('div',{class:'cookie-inner'},
    el('div',{},el('strong',{},t('storageTitle')),
      el('p',{},t('storageText'),' ',link(t('privacy'),'privacy'))),
    button(t('acknowledge'),dismissNotice)));
}
function chrome() {
  const select=el('select',{'aria-label':t('language'),onchange:e=>{
    lang=e.target.value;store.write('localStorage','canteen.language',lang);render();
  }});
  for(const [code,label] of Object.entries(languages)) select.append(el('option',{value:code,selected:code===lang},label));
  const header=el('header',{class:'topbar'},el('div',{class:'top-inner'},
    el('a',{href:'#home',class:'brand'},el('span',{},t('title'))),
    el('label',{class:'language'},icon(),select)));
  const footer=el('footer',{class:'site-footer'},el('div',{class:'footer-inner'},
    el('div',{class:'footer-note'},
      el('p',{},t('footerPrefix'),' ',ext(t('footerLink'),standardsUrl),' ',t('footerIssuer'),el('br'),t('footerNote'))),
    el('nav',{'aria-label':t('home'),class:'footer-nav'},link(t('about'),'about'),link(t('contact'),'contact'),
      link(t('privacy'),'privacy')),
    el('div',{class:'footer-bottom'},
      el('span',{},'© 2026 - 2027 ',ext('Ján Ivičič','https://janivicic.github.io'),' · v2.0'),
      el('span',{class:'footer-source'},ext(t('sourceCode'),'https://github.com/JanIvicic/school-canteen-simulator-sk'),
        ' ('+t('licensePrefix')+' ',ext(t('licenseName'),'https://github.com/JanIvicic/school-canteen-simulator-sk/blob/main/LICENSE'),')'))));
  return {header,footer};
}
function panel(title,...content) {return el('section',{class:'panel'},el('h1',{},title),...content);}
function actions(...items) {return el('div',{class:'actions'},items);}
function home() {
  return el('section',{class:'hero'},
    el('div',{class:'hero-copy'},el('h1',{},t('title')),el('p',{class:'lead'},t('tagline')),
      actions(button(t('start'),start),link(t('about'),'about','button secondary'))),
    el('div',{class:'hero-art'},el('img',{src:new URL('./food.svg',import.meta.url).href,alt:''})));
}
function intro() {
  return panel(t('title'),el('p',{class:'lead'},t('intro')),el('p',{},t('intro2')),
    el('p',{class:'muted'},t('landscape')),
    actions(button(t('back'),()=>go('home'),'button secondary'),button(t('next'),()=>go('soup'))));
}
function choose(kind) {
  const index=kinds.indexOf(kind);
  const items=meals.map((m,i)=>({m,i})).filter(x=>x.m.type===kind);
  const page=el('section',{class:'game-panel'});
  function update(day,item) {
    if(item!==null && !items.some(x=>x.i===item)) return;
    state[kind][day]=item;persist();stopAnimation();
    const next=state[kind].findIndex(x=>x===null);
    selectedDay=next<0?day:next;draw();
  }
  function draw() {
    page.replaceChildren();
    const dayCards=el('div',{class:'day-grid'});
    days().forEach((day,d)=>{
      const select=el('select',{'aria-label':day+' · '+t(kind),onchange:e=>update(d,e.target.value===''?null:Number(e.target.value))},
        el('option',{value:'',selected:state[kind][d]===null},t('select')));
      items.forEach(({i})=>select.append(el('option',{value:i,selected:state[kind][d]===i},mealName(i))));
      dayCards.append(el('div',{class:'day-card'+(selectedDay===d?' active':''),
        ondragover:e=>e.preventDefault(),ondrop:e=>{e.preventDefault();const raw=e.dataTransfer.getData('text/plain');if(raw!=='')update(d,Number(raw));}},
        button(day,()=>{selectedDay=d;draw();},'day-label'),select));
    });
    const list=el('div',{class:'meal-list'});
    items.forEach(({i})=>list.append(el('button',{type:'button',class:'meal-option',draggable:true,
      ondragstart:e=>e.dataTransfer.setData('text/plain',String(i)),onclick:()=>update(selectedDay,i)},mealName(i))));
    const complete=state[kind].every(x=>x!==null);
    page.append(el('div',{class:'step-head'},el('span',{class:'eyebrow'},(index+1)+' / 3'),el('h1',{},t(kind))),
      el('h2',{},t('choose')),dayCards,el('h2',{},t('select')),list,
      actions(button(t('back'),()=>{selectedDay=0;go(index===0?'intro':kinds[index-1]);},'button secondary'),
        el('button',{type:'button',class:'button',disabled:!complete,onclick:()=>{selectedDay=0;go(index===2?'summary':kinds[index+1]);}},t('next'))));
  }
  draw();return page;
}
function validMenu() {return kinds.every(k=>state[k].every(i=>Number.isInteger(i) && meals[i]?.type===k));}
function summary() {
  if(!validMenu()) return panel(t('summary'),button(t('back'),()=>go('soup')));
  const grid=el('div',{class:'summary-grid'});
  days().forEach((day,d)=>grid.append(el('article',{class:'summary-card'},el('h2',{},day),
    kinds.map(k=>el('p',{},el('strong',{},t(k)+': '),mealName(state[k][d]))))));
  return panel(t('summary'),grid,actions(button(t('back'),()=>go('drink'),'button secondary'),button(t('check'),()=>go('result'))));
}
function beginAnimation() {
  if(animation) return;
  const results=evaluate(state);
  animation={results,count:0,timer:null};
  animation.timer=setInterval(()=>{
    if(location.hash!=='#result') {stopAnimation();return;}
    const current=animation;
    if(!current) return;
    current.count++;
    const row=document.querySelector('#rule-'+(current.count-1));
    if(row) {
      const passed=current.results[current.count-1].passed;
      row.className='rule '+(passed?'passed':'failed');
      row.firstElementChild.textContent=passed?'✓':'×';
      const list=row.parentElement;if(list) list.scrollTop=Math.max(0,row.offsetTop-list.offsetTop-list.clientHeight+row.offsetHeight);
    }
    const progress=document.querySelector('#check-progress');
    if(progress) progress.value=current.count;
    const label=document.querySelector('#check-progress-label');
    if(label) label.textContent=t('checkingProgress')+' · '+current.count+' / '+current.results.length;
    if(current.count>=current.results.length) {
      clearInterval(current.timer);current.timer=null;render();
    }
  },250);
}
function result() {
  if(!validMenu()) return panel(t('result'),button(t('back'),()=>go('soup')));
  beginAnimation();
  const {results,count}=animation;
  const complete=count>=results.length;
  const list=el('div',{class:'rule-list','aria-label':t('score')});
  results.forEach((r,i)=>{
    const done=i<count;
    list.append(el('div',{id:'rule-'+i,class:'rule '+(done?(r.passed?'passed':'failed'):'pending')},
      el('span',{'aria-hidden':'true'},done?(r.passed?'✓':'×'):'○'),
      el('span',{},translations.norms[r.id]?.[lang] ?? translations.norms[r.id].sk)));
  });
  if(!complete) return panel(t('checking'),
    el('p',{id:'check-progress-label',class:'muted'},t('checkingProgress')+' · '+count+' / '+results.length),
    el('progress',{id:'check-progress',max:results.length,value:count,'aria-label':t('checkingProgress')}),list);
  const passed=results.filter(r=>r.passed).length;
  const percent=Math.round(passed/results.length*100);
  return panel(t('result'),el('div',{class:'score'},el('strong',{},percent+'%'),el('span',{},t('score')+' · '+passed+' / '+results.length)),
    el('p',{class:'lead'},t(passed===results.length?'allGood':'tryAgain')),list,
    actions(button(t('retry'),()=>go('soup'),'button secondary'),button(t('finish'),()=>go('end'))));
}
function authorCredit() {
  const credit=t('credits');
  const name=credit.includes('Ján Ivičič')?'Ján Ivičič':'Ян Івичич';
  const position=credit.indexOf(name);
  if(position<0) return el('p',{},credit);
  return el('p',{},credit.slice(0,position),ext(name,'https://janivicic.github.io'),credit.slice(position+name.length));
}
function about() {
  return panel(t('about'),el('p',{class:'lead'},t('aboutBody')),
    ...['aboutDetail','aboutMore','aboutExample','aboutReflection'].map(k=>el('p',{},t(k))),authorCredit(),
    actions(link(t('home'),'home','button')));
}
function privacy() {
  return panel(t('privacy'),el('p',{class:'lead'},t('privacyIntro')),
    el('p',{},el('strong',{},t('controller')+': '),'Ján Ivičič · ',el('a',{href:'mailto:ivicic.dev@gmail.com'},'ivicic.dev@gmail.com')),
    ...['privacyData','privacyPurpose','privacyBasis','privacyHost','privacyRetention','privacyRights'].map(k=>el('p',{},t(k))),
    el('p',{},ext(t('authority'),'https://dataprotection.gov.sk/'),' · ',
      ext('Firebase / Google','https://firebase.google.com/support/privacy/'),' · ',
      ext('GitHub','https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement')),
    actions(link(t('home'),'home','button')));
}
function contact() {
  return panel(t('contact'),el('p',{class:'lead'},t('contactText')),
    el('p',{},el('a',{href:'mailto:ivicic.dev@gmail.com'},'ivicic.dev@gmail.com')),
    actions(link(t('home'),'home','button secondary')));
}
function render() {
  const route=location.hash.slice(1)||'home';
  if(route!=='result' && animation) stopAnimation();
  document.querySelector('.skip-link').textContent=t('skip');
  document.documentElement.lang=lang;document.title=t('title')+' · v2.0';
  const {header,footer}=chrome();
  let view;
  if(route==='home') view=home();
  else if(route==='about') view=about();
  else if(route==='intro') view=intro();
  else if(kinds.includes(route)) view=choose(route);
  else if(route==='summary') view=summary();
  else if(route==='result') view=result();
  else if(route==='end') view=panel(t('title'),el('p',{class:'lead'},t('endFirst')),el('p',{},t('endSecond')),
    actions(button(t('finish'),()=>go('home'))));
  else if(route==='privacy') view=privacy();
  else if(route==='contact') view=contact();
  else view=home();
  root.replaceChildren(header,el('main',{id:'main-content',class:'main-content',tabindex:'-1'},view),footer);
  renderNotice();
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();
document.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();document.querySelector('#main-content').focus();});