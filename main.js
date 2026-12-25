const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const galleries={
 seasons:[
  ['春','spring','三月 · 春回中原','平原返青，城旗沿河排开。地图随游戏月份自动换季，这里可以对照同一片山河的四季。'],
  ['夏','summer','六月 · 盛夏行军','江河穿过青山，绿意压到城边。沿着城池间的路线，找一座能接应前军的城。'],
  ['秋','autumn','九月 · 秋染关山','看层林转黄、群山染赤。开战之前，先回城里点点手上的兵马和粮草。'],
  ['冬','winter','正月 · 雪覆九州','白雪压住山脊，战旗依旧醒目。新岁正月，看看还有哪一座城没插上你的旗。']
 ],
 civil:[
  ['城镇','govern','洛阳城里，六件要事','开发城镇、调动武将、搜集情报、研究技术，也可以用策略、听建言。下一枚命令书，留给谁？'],
  ['开发','develop','想打持久战，先治城','开垦土地、兴修防灾工程、鼓励工商、开发市集。洛阳有两千金和两千米，你会先投资哪一项？'],
  ['仓库','store','把好钢用在刀刃上','去装备库翻翻旧藏，赏给合适的武将。前线若是缺粮，还可以调运物资。'],
  ['市集','market','新兵器，还是一趟医馆？','进市集挑选装备、求学、看病或做买卖。城中有哪些店铺，以当地开放的项目为准。'],
  ['寺庙','temple','访隐、祈祷，静候下月','在寺庙访隐、祈祷。安排好城内事务后，选「结束本月」，把时间交给下一轮。']
 ],
 war:[
  ['战场迷雾','war','战场迷雾 · 默认开启','亮处是我军看得见的地方。暗处的敌军藏在雾中，贸然过河，可能迎头撞上伏兵。先侦察，再决定从哪里渡河。','部队基础视野为 3，侦察基础视野为 5，持续两天。山地侦察视野加 1，树林减 1。开局规则中可以关闭迷雾。']
 ],
 duels:[
  ['野战','plain','平原交锋，谁先破阵？','平地上没有城墙可依。让骑兵从侧翼逼近，还是留在弓手身前挡住第一波冲锋？'],
  ['攻城','gate','城门前，寸步必争','城墙截断两翼，通道挤在城门。守军居高列阵，攻方要在箭雨下找到突破口。'],
  ['攻太守府','hall','直取太守府','门内还有一道防线。绕过院墙、抢占通道，别让前排把自家的后队堵在门外。'],
  ['单挑','solo','关羽战吕布','两马交锋，胜负落在两员武将身上。关羽的「怒斩」能提高单挑暴击率，正是这时候用。']
 ],
 heroes:[
  ['潘凤','skill119','潘凤 · 上将','武力在本方排第一，哪怕是并列，潘凤也能再加 10 点武力。小战场上，这一招甚至能让武力突破 99。','升到 3 级解锁「恃武」，就能消耗 5 点机动力替队友打白刃战，每回合最多 3 次。'],
  ['关羽','skill25','关羽 · 怒斩','单挑暴击率提高 20%。击败敌将后，若己方武将仍比对方少，还能恢复 6 点机动力和 15 点体力。','再往后还有「义绝」「武圣」「水淹」等招式。'],
  ['曹仁','skill4','曹仁 · 虎骑','野战时，曹仁带来的虎骑兵基础减伤倍率增加 0.15，对敌兵的伤害增加 10。','守城同样拿手。解锁「据守」后，由他担任守方主将，可获得「坚守」和「溃围」。'],
  ['陆逊','skill337','陆逊 · 军略','躲进山里也未必安全。陆逊施展火计时，山地上的敌军也能成为目标。','解锁「谦逊」后，知力不足 98 的武将用主动技指定陆逊，技能会立即中止，仍算一次发动。']
 ],
 training:[
  ['刘备成长','level46','刘备练统率，带兵更有方','这一局，刘备的统率从 1 级的 81 逐级升到 6 级的 91。到了 7 级，政治又从 80 提高到 84。','成长页的红字会标出每一级增长的能力。'],
  ['张飞成长','level94','猛张飞，也能学治城','点开张飞的成长页，对照每一级的武力、知力、统率和政治。不同武将，各有值得培养的地方。','开局默认按剧本等级起步，升级正常提升属性。']
 ],
 start:[
  ['选剧本','scenario','选一段熟悉的三国往事','进入游戏，按「开始」选择时期。第一次玩，可以从「董卓弄权」开局。点一下选中，再点一次确认。','在规则页用 A、B 调整选项，按「开始」继续。'],
  ['开局规则','rules','从剧本等级开始练将','新局的开局方式为「默认」，武将成长为「正常」。武将从各自的起始等级出发，逐级提升能力。','新局默认开启战场迷雾，想看清全场可在这里关闭。'],
  ['定君主','lord','这回，换你坐镇','依次选好玩家人数、难度和「标准」模式。在君主列表中查看势力，再确认主公人选。','想看个人技能和典故，记得在规则页开启「技能系统」。'],
  ['入城','city','先下第一道命令','在大地图点选己方城池，再点一次确认。到城镇开发，去军队调兵，或去市集看看装备。','部分页面仍用虚拟手柄。方向键移动，A 确认，B 返回。']
 ]
};
const path=key=>'assets/shots/'+key+'.webp';
const svg=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
for(const a of $$('.over'))a.innerHTML=svg('orn')+a.textContent+svg('orn');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced)for(let i=0;i<44;i++){
 const p=document.createElement('i');
 p.style.cssText='left:'+Math.random()*100+'%;--sz:'+(2+Math.random()*6)+'px;--wait:-'+Math.random()*10+'s;--life:'+(5+Math.random()*7)+'s';
 $('.embers').append(p)
}
const nav=$('nav'),menu=$('.menu');
function toggleMenu(show){nav.classList.toggle('open',show);menu.setAttribute('aria-expanded',show);menu.setAttribute('aria-label',show?'收起导航':'展开导航')}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
let scheduled=false;
function current(){
 const list=$$('main>section').filter(s=>s.getBoundingClientRect().top<=innerHeight*.42);
 const section=list[list.length-1]||$('.hero');
 for(const link of $$('nav a')){
  const on=link.hash==='#'+section.id;
  link.classList.toggle('active',on);
  if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
 }scheduled=false;
}
window.addEventListener('scroll',()=>{if(!scheduled)requestAnimationFrame(current);scheduled=true},{passive:true});current();
function swipe(node,change){
 let start=null;
 node.addEventListener('touchcancel',()=>{start=null},{passive:true});
 node.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 node.addEventListener('touchend',e=>{if(!start)return;const end=e.changedTouches[0],delta=end.clientX-start.clientX;if(Math.abs(delta)>54&&Math.abs(delta)>Math.abs(end.clientY-start.clientY)*1.5)change(delta<0?1:-1);start=null},{passive:true});
}
const light=$('#light'),trial=$('#trial');
for(const d of [light,trial]){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;if(d===light){d.close();return;}let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()})
}
let series=[],index=0,loop;
const shotScroll=$('.shot-scroll'), zoomButton=$('[data-zoom]');
const compactShots=matchMedia('(max-width:900px) and (orientation:portrait)');
function setZoom(on){
 shotScroll.classList.toggle('detail',on);
 zoomButton.setAttribute('aria-pressed',String(on));
 zoomButton.textContent=on?'还原':'放大细看';
 if(on){
  play(false);
  shotScroll.scrollLeft=(shotScroll.scrollWidth-shotScroll.clientWidth)/2;
  shotScroll.scrollTop=(shotScroll.scrollHeight-shotScroll.clientHeight)/2;
 }
}
zoomButton.onclick=()=>setZoom(!shotScroll.classList.contains('detail'));
compactShots.addEventListener('change',()=>setZoom(false));
function showShot(step=0){
 setZoom(false);
 index=(index+step+series.length)%series.length;
 const [label,id,title]=series[index];
 $('.stage img').src=path(id);$('.stage img').alt=title;
 $('.caption span').textContent=title;$('.caption span:last-child').textContent=(index+1)+' / '+series.length;
 for(const el of $$('#light .controls,.caption span:last-child'))el.hidden=series.length===1;
 const preload=new Image();preload.src=path(series[(index+1)%series.length][1]);
}
function play(on){
 clearInterval(loop);loop=on?setInterval(()=>showShot(1),3700):null;
 $('[data-play]').textContent=on?'暂停播放':'自动播放'
}
function openShots(data,n,auto=false){
 series=data;index=n;showShot();light.showModal();play(auto)
}
function move(step){play(false);showShot(step)}
light.addEventListener('close',()=>play(false));
light.addEventListener('keydown',e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)});
$('[data-prev]').onclick=()=>move(-1);$('[data-next]').onclick=()=>move(1);$('[data-play]').onclick=()=>play(!loop);
swipe(shotScroll,step=>{if(!shotScroll.classList.contains('detail') && series.length>1)move(step)});
function tour(){openShots([...Object.values(galleries).flat()],0,true)}
$('#tour').onclick=tour;
const film=$('#film'),video=$('#film video'),chapters=$$('#film [data-time]');
// Some static servers return the full file even on byte-range requests.
// In that case seek within a local copy of this short recording.
let localFilm;
async function jumpTo(seconds){
 if(seconds && video.currentSrc && (!video.seekable.length || !video.seekable.end(0))){
  try{
   localFilm ||= fetch(video.currentSrc).then(r=>{
    if(!r.ok)throw Error('video unavailable');
    return r.blob();
   }).then(blob=>URL.createObjectURL(blob));
   const url=await localFilm;
   if(!film.open)return;
   if(video.src!==url)video.src=url;
  }catch{localFilm=null}
 }
 video.currentTime=seconds;
 video.play().catch(()=>{ /* Native controls remain available if autoplay is restricted. */ });
}
for(const launch of $$('[data-film-launch]'))launch.onclick=()=>{
 if(!video.poster)video.poster=video.dataset.poster;
 film.showModal();
 jumpTo(0);
};
film.querySelector('.close').onclick=()=>film.close();
film.addEventListener('click',e=>{if(e.target===film)film.close()});
film.addEventListener('close',()=>video.pause());
for(const chapter of chapters)chapter.onclick=()=>jumpTo(Number(chapter.dataset.time));
video.addEventListener('timeupdate',()=>{
 const current=chapters.filter(c=>Number(c.dataset.time)<=video.currentTime).pop();
 for(const button of chapters)button.setAttribute('aria-current',button===current?'true':'false');
});
for(const block of $$('[data-gallery]')){
 const key=block.dataset.gallery,data=galleries[key],isMap=key==='seasons';let active=0;
 const choices=document.createElement('div');choices.className='choices';choices.role='group';choices.setAttribute('aria-label',block.closest('section').querySelector('h2').textContent);
 const frame=document.createElement('button');frame.className='frame';
 frame.innerHTML='<img loading="lazy" width="1400" height="630" style="height:auto"><i></i><i></i><span class="zoom">'+svg('expand')+'</span>';
 const info=document.createElement('div');info.className='info';
 const copy=document.createElement('div');copy.setAttribute('aria-live','polite');
 if(data.length===1)choices.hidden=true;
 if(isMap)block.append(choices,frame,info);else{block.append(frame,info);info.append(choices)}
 info.append(copy);
 function select(n){
  active=(n+data.length)%data.length;
  const [label,id,title,text,note]=data[active];
  const image=frame.querySelector('img');
  image.src=path(id);image.alt=title+' · 实机截图';
  frame.setAttribute('aria-label','放大查看'+label+'实机截图');
  if(!reduced)image.animate([{opacity:.3},{opacity:1}],{duration:360});
  copy.innerHTML='<h3>'+title+'</h3><p>'+text+'</p>'+(note?'<p class="note">'+note+'</p>':'');
  [...choices.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',active===i))
 }
 data.forEach(([name],n)=>{const btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>select(n);choices.append(btn)});
 frame.onclick=()=>openShots(data,active);swipe(frame,d=>select(active+d));select(0);
}

$$('[data-trial]').forEach(b=>b.onclick=()=>{$('#copied').textContent='';trial.showModal()});
$('.guide-link').onclick=()=>trial.close();
$('#copy').onclick=async()=>{
 const num=$('#qq'),feedback=$('#copied');
 try{await navigator.clipboard.writeText(num.textContent);feedback.textContent='已复制，请打开 QQ 添加好友。'}
 catch{
  const range=document.createRange();range.selectNodeContents(num);
  const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
  feedback.textContent='请长按或选中上方号码复制。';
 }
};

function element(tag,text,cls){
 const el=document.createElement(tag);
 if(text!==undefined)el.textContent=text;
 if(cls)el.className=cls;
 return el;
}
function buttons(root,labels,choose){
 const group=labels.map((label,i)=>{
  const button=element('button',label);
  button.onclick=()=>choose(i);
  root.append(button);
  return button;
 });
 return active=>group.forEach((button,i)=>button.setAttribute('aria-pressed',i===active));
}

const unitNames=['主将','骑兵','弓兵','伏骑弓兵','投石弓兵','步兵','象兵','弓骑兵','藤甲兵','标枪兵','侍婢','斧手','刀盾兵','象将','化身骑兵'];
const unitTabs=buttons($('#formations'),['兵种与变体 · 15','器械与障碍 · 14'],showUnits);
let unitSpritesReady=!('IntersectionObserver' in window);
function showUnits(tab){
 unitTabs(tab);
 const list=$('#unit-list'),detail=$('#unit-detail');
 list.replaceChildren();
 const units=tab?catalog.units.slice(15):catalog.units.slice(0,15);
 const select=buttons(list,units.map((unit,i)=>tab?unit.name:unitNames[i]),i=>{
  select(i);
  const {name,stats}=units[i];
  const lines=tab?['战场器械与障碍','仅在相应场景或规则下出现']:Object.entries(stats).map(([key,v])=>key+' '+(key==='受击免伤'?Math.round(v*100)+'%':v));
  detail.replaceChildren(element('b',name),...lines.map(line=>element('span',line)));
 });
 [...list.children].forEach((b,i)=>{
  const icon=element('span',undefined,'troop');
  icon.dataset.sprite='url("assets/index/'+units[i].icon+'.png")';
  if(unitSpritesReady)icon.style.backgroundImage=icon.dataset.sprite;
  b.prepend(icon);
 });
 list.children[tab?0:7].click();
}
// Reserve the whole grid now, but fetch sprites only near the viewport.
showUnits(0);
if(!unitSpritesReady){
 const nearby=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return;
  nearby.disconnect();
  unitSpritesReady=true;
  for(const icon of document.querySelectorAll('#unit-list .troop'))icon.style.backgroundImage=icon.dataset.sprite;
 },{rootMargin:'850px'});
 nearby.observe($('#units'));
}

const categories=['武器','防具','道具','坐骑'];
const query=$('#query'),sort=$('#sort'),order=$('#order'),rows=$('#rows');
const defaultSort=['攻击力','防御力','品质','马力'];
let group=0,page=0,descending=true;
const categoriesUI=buttons($('#categories'),categories.map(g=>g+' · '+catalog.items.filter(i=>i.group===g).length),n=>{
 group=n;query.value='';sort.value=defaultSort[n];descending=true;refresh();
});
function refresh(){page=0;renderItems()}
function score(item){
 if(sort.value==='原始顺序')return 0;
 if(sort.value==='品质')return item.rank==='S'?6:Number(item.rank);
 return item.stats[sort.value]??-1;
}
function itemRow(item){
 const row=element('details'),summary=element('summary');
 const icon=element('img');icon.loading='lazy';icon.src='assets/index/'+item.icon+'.png';icon.alt='';icon.width=46;icon.height=46;
 const name=element('div',undefined,'iname');
 name.append(element('b',item.name),element('small',item.kind+' · 品质 '+item.rank));
 const facts=Object.entries(item.stats).map(([k,v])=>k+'\u00a0'+v);
 const brief=element('span',undefined,'brief');
 if(item.group==='道具')brief.textContent=item.effects[0]||'';
 else {
  brief.classList.add('stats');
  for(const fact of facts)if(!fact.startsWith('持法'))brief.append(element('span',fact));
 }
 summary.append(icon,name,brief,element('span','详情','more'));
 const body=element('div',undefined,'features');
 body.append(element('p',facts.join('　')));
 for(const effect of item.effects)body.append(element('p',effect));
 if(item.description)body.append(element('p',item.description,'lore'));
 row.append(summary,body);
 row.ontoggle=()=>{summary.querySelector('.more').textContent=row.open?'收起':'详情'};
 return row;
}
function renderItems(){
 const q=query.value.trim();
 categoriesUI(q?-1:group);
 const items=catalog.items.filter(i=>q?[i.name,i.kind,i.group,i.description,...i.effects].some(v=>String(v).includes(q)):i.group===categories[group]);
 items.sort((a,b)=>(descending?1:-1)*(score(b)-score(a)));
 const total=Math.ceil(items.length/6);
 order.textContent=descending?'降序 ↓':'升序 ↑';
 order.disabled=sort.value==='原始顺序';
 rows.replaceChildren(...items.slice(page*6,page*6+6).map(itemRow));
 if(!items.length)rows.append(element('p','未找到藏品，试试「兵书」或「赤兔」。','empty'));
 $('#prev').disabled=page===0;$('#next').disabled=page+1>=total;
 $('#count').textContent=(q?'全库 · ':'')+items.length+' 件　'+(total?page+1:0)+' / '+total;
}
query.oninput=refresh;
sort.onchange=refresh;
order.onclick=()=>{descending=!descending;refresh()};
for(const [key,step] of [['#prev',-1],['#next',1]])$(key).onclick=()=>{
 page+=step;renderItems();
 if(rows.getBoundingClientRect().top<0)$('#categories').scrollIntoView({block:'start'});
};
renderItems();

// Dynamic galleries and typefaces can move the initial fragment during layout.
const entryHash=location.hash;
const initialSection=document.getElementById(entryHash.slice(1));
const entryEvents=['wheel','touchstart','pointerdown','keydown'];
let interacted=false;
function noteInteraction(){interacted=true}
for(const type of entryEvents)window.addEventListener(type,noteInteraction,{passive:true});
window.addEventListener('load',async()=>{
 await document.fonts.ready;
 for(const type of entryEvents)window.removeEventListener(type,noteInteraction);
 if(!interacted && location.hash===entryHash && initialSection?.matches('main > section')
    && performance.getEntriesByType('navigation')[0]?.type==='navigate'){
  initialSection.scrollIntoView({block:'start',behavior:'instant'});
 }
 document.documentElement.classList.add('ready');
},{once:true});
