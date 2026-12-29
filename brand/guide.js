(()=>{
'use strict';
const search=['.p-head .p-kit-search,.p-head input','Поиск','Введите часть имени, номера телефона или названия заказа.'];
const period=['@Выбрать период','Период','Выберите даты, за которые хотите посмотреть результаты.'];
const card=['.p-kit-bcard','Карточка заказа','Откройте карточку, чтобы увидеть детали заказа и срок.'];
const stages=['.p-kit-col-head','Этапы','Каждая колонка показывает один этап. Листайте доску вправо, чтобы увидеть следующие этапы.'];
const guides={
'Сделки':[
 ['@Новая сделка','Создайте сделку','Начните с телефона. Если клиент уже есть в базе, CRM подставит его данные.'],
 search,['@Фильтр','Найдите срочные заказы','В фильтре можно оставить только срочные или просроченные сделки.'],stages,card],
'Новая сделка':[
 ['.dlv-nd input','Телефон клиента','Введите номер с кодом страны. Если клиент найден, проверьте имя и фирму.'],
 ['.dlv-nd-row:has(input[placeholder*="Ирина"])','Фирма и имя','Укажите имя нового клиента. Название фирмы можно пропустить.'],
 ['#dlv-nd-title','Что заказали','Напишите изделие и тираж. Например, «Визитки, 500 штук».'],
 ['.dlv-nd-row:has(#dlv-nd-est)','Сумма и срок','Укажите ориентировочную цену и дату сдачи, если они известны. Оценка не создаёт долг.'],
 ['.es-options summary','Дополнительные поля','Здесь можно изменить источник, этап и менеджера. Затем нажмите «Создать и открыть».']],
'Карточка сделки':[
 ['.dlv-w-due','Срок сдачи','Выберите день, когда заказ нужно передать клиенту.'],
 ['.dlv-w-steps','Этап сделки','Выберите новый этап, когда заказ перейдёт к следующему шагу.'],
 ['.dlv-w-foot','Следующее действие','Внизу карточки CRM подсказывает, что сделать дальше.'],
 ['.es-toggle','Данные клиента','Эта кнопка скрывает и возвращает панель с контактами, командой и задачами.']],
'Дизайн':[['.p-head .p-kit-search,.p-head input','Найдите макет','Введите клиента или название макета.'],stages,['.p-kit-bcard','Работа с макетом','Откройте задание, прочитайте требования и добавьте версию макета.'],['.dz-paytile','Выплаты','Нажмите на сумму для просмотра начислений за макеты.']],
'Производство':[['.p-head .p-kit-search,.p-head input','Найдите заказ','Введите название изделия или имя клиента.'],['@в работе','Очередь','Выберите вид печати, чтобы оставить в очереди только нужные позиции.'],stages,card],
'Клиенты':[['.p-head .p-kit-search,.p-head input','Найдите клиента','Ищите по имени, телефону или названию фирмы.'],['.cl2-list-head','Люди и фирмы','Переключайтесь между контактами и компаниями.'],['.cl2-row','Карточка клиента','Выберите клиента, чтобы увидеть историю заказов и начать новую сделку.'],['.es-actions','Повторный заказ','Нажмите «Новая сделка». Контакты уже будут заполнены.'],['.cl2-stats','Оплаты','Здесь видны заказы и оплаченная сумма.'],['@Новый клиент','Добавьте клиента','Если поиск ничего не дал, создайте карточку клиента.']],
'Финансы':[period,['.fin-acc,.fn-acc','Выберите счёт','Нажмите на счёт для просмотра его операций. «Все счета» показывает общую картину.'],['.ef-summary,.ef-overview','Итоги','Сравните приход и расход. Разница показывает движение денег за выбранный период.'],['.fin-feed__tools,.fn-feed-tools','Найдите операцию','Выберите тип операции или введите сумму в поиск.'],['@Операция','Добавьте операцию','Выберите приход, расход или перевод между своими счетами.']],
'Зарплаты':[['.sal-month','Месяц','Стрелками переключайте расчётный месяц.'],['.pay-summary','Сколько осталось выдать','В начисления уже включены бонусы и удержания. Расшифровка доступна в подробностях.'],['.sal-pill.is-due','Кто ждёт выплату','Нажмите, чтобы увидеть только сотрудников с остатком к выплате.'],['.sal-row','Проверьте расчёт','Нажмите на имя для просмотра начислений. Кнопка «Выдать» открывает форму выплаты.'],['@Табель','Рабочее время','Откройте табель, чтобы проверить часы и смены.']],
'Склад':[['.p-head .p-kit-search,.p-head input','Найдите материал','Введите название материала или поставщика.'],['[data-ep-new]','Первый материал','Выбери категорию и заполни название. Укажи, сколько уже есть на складе.'],['@Оформить приход','Пополните склад','Укажите материал, количество и цену закупки.'],['@Ещё: списать','Списание и история','Здесь можно списать материалы или проверить движения по складу.'],['@Оборудование','Оборудование','Перейдите сюда для просмотра оборудования и его параметров.']],
'Калькуляция':[['.p-head__slot button','Вид печати','Выберите нужный тип продукции в верхнем меню.'],['.cc-chips__row','Параметры заказа','Выберите подходящий вариант для вашего изделия.'],['.cc-stepper','Количество','Укажите количество вручную или измените его кнопками.'],['.cc-mat','Материал','Уточните материал для расчёта стоимости.'],['.cc-plate__sum','Итог','Проверьте сумму после выбора всех параметров.']],
'База знаний':[['.p-head .p-kit-search,.p-head input','Поиск инструкции','Введите ключевое слово, например «плоттер».'],['@Списком','Вид материалов','Переключайтесь между списком и плитками.'],['@Добавить файл','Новый материал','Добавьте памятку, файл или ссылку для команды.']],
'Аналитика':[period,['@План продаж','План продаж','Сравните результаты с планом.'],['@Отчёт за месяц','Месячный отчёт','Откройте сводку за месяц.'],['@Скачать отчёт','Экспорт','Сохраните отчёт для дальнейшей работы.']],
'Настройки':[['.adm-nav__search input','Найдите настройку','Введите название, например «оплата».'],['[data-adm-nav="team"]','Сотрудники','Здесь можно добавить сотрудника или изменить его данные.'],['[data-adm-nav="access"]','Права','Выберите роль и проверьте доступные ей разделы.'],['[data-adm-nav="designer-pay"]','Оплата дизайнеров','Укажите процент и выберите, от чего его считать. Для каждого дизайнера можно задать свои условия.']]
};
const visible=el=>el&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&!el.closest('[hidden],[inert],[aria-hidden=true]')&&getComputedStyle(el).visibility!=='hidden';
const find=selector=>{
 if(selector.startsWith('@'))return [...document.querySelectorAll('.p-head button')].find(el=>visible(el)&&[el.title,el.getAttribute('aria-label'),el.textContent].some(v=>v?.includes(selector.slice(1))));
 return [...document.querySelectorAll(selector)].find(visible)
};
const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11v5q6 5 12 0v-5M22 9v7"/></svg>';
guides['Склад'].push(
 ['.wh2-tiles .p-glow:nth-child(1)','На складе','Стоимость всех остатков по цене закупки.'],
 ['.wh2-tiles .p-glow:nth-child(2)','Что докупить','Проверьте, какие материалы заканчиваются, перед заказом у поставщика.'],
 ['.wh2-tiles .p-glow:nth-child(3)','Ушло в работу','Здесь учтены материалы для заказов, брак и списания за месяц.'],
 ['.wh2-tiles .p-glow:nth-child(4)','Поставки','Стоимость поступивших материалов за месяц.'],
 ['.wh2-chips','Категории','Выберите, например, бумагу. Чтобы вернуть весь список, нажмите «Все».'],
 ['.wh2-row .wh2-stock','Остаток','Сравните запас с минимумом. Если осталось меньше, пора пополнить склад.'],
 ['.wh2-row .wh2-run','На сколько хватит','Срок рассчитан по расходу за последние 30 дней.'],
 ['.wh2-row .wh2-acts','Действия с материалом','Плюс добавляет приход, минус открывает списание. Остальные действия находятся в меню с тремя точками.']
);
let session=null, enabled=false;
function close(){
 if(!session)return;
 const {layer,button,tools}=session;
 session=null;layer.remove();tools.remove();button.setAttribute('aria-pressed','false');
 button.title='Включить обучение'
}
function targets(button,name){
 const defs=[...guides[name],[button,'Режим обучения','Нажмите на номер или выберите «По шагам». Чтобы убрать все номера, нажмите на шапочку ещё раз.']];
 if(button.closest('.p-head')){
  defs.push(['.p-nav__list','Меню разделов','Здесь можно перейти в другой раздел. Доступные пункты зависят от вашей роли.'],['.p-nav__me','Ваш профиль','Здесь указаны имя и роль сотрудника, который сейчас работает в CRM.']);
 }
 return defs.map(([key,title,body])=>({el:typeof key==='string'?find(key):key,title,body}))
 .filter(({el})=>visible(el)&&(!el.closest('.p-nav')||el.getBoundingClientRect().right>30));
 }
function start(button,name){
 close();
 const steps=targets(button,name);
 const layer=document.createElement('div');layer.className='eg-layer';layer.setAttribute('popover','manual');
 layer.innerHTML='<div class="eg-outline" hidden></div><section role="dialog" aria-label="Обучение" class="eg-card" hidden><button class="eg-close" aria-label="Закрыть подсказку">×</button><div aria-live="polite" aria-atomic="true"><small></small><h3></h3><p></p></div><footer><button class="eg-back">← Назад</button><button class="eg-next"></button></footer></section>';
 const tools=document.createElement('span');tools.className='eg-tools';
 const n=steps.length,word=n===1?'подсказка':n>1&&n<5?'подсказки':'подсказок';
 tools.innerHTML='<span>'+n+' '+word+'</span><button type="button">По шагам</button>';
 button.before(tools);button.setAttribute('aria-pressed','true');button.title='Выключить обучение';
 const head=button.closest('.p-head');
 if(!head||head.scrollWidth>head.clientWidth)tools.classList.add('compact');
 if(head&&head.scrollWidth>head.clientWidth)tools.classList.add('float');
 document.body.append(layer);layer.showPopover?.();
 const get=sel=>layer.querySelector(sel),box=get('section'),ring=get('.eg-outline'),next=get('.eg-next'),back=get('.eg-back');
 const state=session={layer,button,tools,name,steps,index:-1,show,position};
 steps.forEach((s,i)=>{
  const dot=s.dot=document.createElement('button');dot.type='button';dot.className='eg-dot';
  dot.textContent=i+1;dot.title=s.title;dot.setAttribute('aria-label','Подсказка '+(i+1)+': '+s.title);
  dot.onclick=()=>show(i);layer.append(dot)
 });
 function position(){
  if(session!==state)return;
  const w=innerWidth,h=innerHeight,used=[];
  let active;
  steps.forEach(({el,dot},i)=>{
   const r=el.getBoundingClientRect();
   const x0=Math.max(5,r.left-4),y0=Math.max(5,r.top-4),x1=Math.min(w-5,r.right+4),y1=Math.min(h-5,r.bottom+4);
   const area=el.closest('.p-content,.ui-modal__body')?.getBoundingClientRect();
   dot.hidden=!visible(el)||x1<=x0||y1<=y0||!!(area&&(r.top<area.top-5||r.top>=area.bottom||r.left>=area.right||r.right<=area.left));
   if(dot.hidden)return;
   let x=Math.max(13,Math.min(w-13,el.matches('.p-nav__list')?x0:x1)),y=Math.max(13,Math.min(h-13,y0));
   while(used.some(([a,b])=>Math.abs(a-x)<25&&Math.abs(b-y)<25)&&x>40)x-=26;
   used.push([x,y]);dot.style.left=x+'px';dot.style.top=y+'px';
   if(state.index===i)active={x0,y0,x1,y1}
  });
  ring.hidden=box.hidden=!active;
  if(!active)return;
  const {x0,y0,x1,y1}=active;
  Object.assign(ring.style,{left:x0+'px',top:y0+'px',width:x1-x0+'px',height:y1-y0+'px'});
  const bw=box.offsetWidth,bh=box.offsetHeight;
  let x=(x0+x1-bw)/2,y=y1+12;
  if(y+bh>h-10){
   if(y0>=bh+22)y=y0-bh-12;
   else{x=x1+bw+22<w?x1+12:x0-bw-12;y=y0+14}
  }
  box.style.left=Math.max(10,Math.min(x,w-bw-10))+'px';box.style.top=Math.max(10,Math.min(y,h-bh-10))+'px'
 }
 function show(i){
  if(session!==state)return;
  state.index=i>=n?-1:i;
  steps.forEach(({dot},j)=>dot.setAttribute('aria-pressed',String(j===state.index)));
  if(state.index<0){position();button.focus({preventScroll:true});return}
  const {el,title,body}=steps[i];
  get('small').textContent=(i+1)+' из '+n;get('h3').textContent=title;get('p').textContent=body;
  back.hidden=!i;next.textContent=i===n-1?'Готово':'Дальше →';
  el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});position();next.focus({preventScroll:true})
 }
 tools.querySelector('button').onclick=()=>show(0);
 next.onclick=()=>show(state.index+1);back.onclick=()=>show(state.index-1);get('.eg-close').onclick=()=>show(-1);position()
}
window.addEventListener('keydown',ev=>{
 if(!session)return;
 if(ev.key==='Escape'&&session.index>=0){
  ev.preventDefault();ev.stopPropagation();
  session.show(-1)
 }else if(session.index>=0&&['ArrowRight','ArrowLeft'].includes(ev.key)&&session.layer.contains(ev.target)){
  ev.preventDefault();ev.stopPropagation();session.show(Math.max(0,session.index+(ev.key==='ArrowRight'?1:-1)))
 }
},true);
document.addEventListener('pointerdown',e=>{
 if(session?.index>=0&&!session.layer.contains(e.target))session.show(-1)
},true);
for(const event of ['scroll','resize'])window.addEventListener(event,()=>session?.position(),true);
function mount(host,name){
 if(!host)return;
 let btn=host.querySelector(':scope > .eg-start');
 if(!guides[name]){btn?.remove();return}
 if(!btn){btn=document.createElement('button');btn.type='button';btn.className='eg-start';btn.title='Обучение по шагам';btn.setAttribute('aria-label','Обучение');btn.setAttribute('aria-pressed','false');btn.innerHTML=icon+'<span>Обучение</span>';btn.onclick=()=>{enabled=!enabled;sync()};host.append(btn)}
 btn.dataset.guide=name
}
function sync(){
 const head=document.querySelector('.p-head');mount(head,head?.querySelector('.p-head__title')?.textContent.trim());
 mount(document.querySelector('.dlv-nd')?.closest('.ui-modal')?.querySelector('.ui-modal__title'),'Новая сделка');
 mount(document.querySelector('.dlv-w-tools'),'Карточка сделки');
 const button=document.querySelector('.ui-modal__title .eg-start,.dlv-w-tools .eg-start')||head?.querySelector('.eg-start');
 if(!head&&!button)enabled=false;
 if(!enabled||!button){close();return}
 if(session?.button!==button||session.name!==button.dataset.guide)start(button,button.dataset.guide);
 else {
  const fresh=targets(button,session.name);
  if(fresh.length!==session.steps.length||fresh.some((s,i)=>s.el!==session.steps[i].el))start(button,session.name);
  else session.position()
 }
}
document.addEventListener('transitionend',e=>{if(enabled&&e.target.matches('.p-nav,.p-navx,.p-nav-handle,.p-nav__list'))sync()},true);
let scheduled=false;
new MutationObserver(records=>{
 if(scheduled||records.every(r=>r.target.closest?.('.eg-layer')))return;
 scheduled=true;requestAnimationFrame(()=>{scheduled=false;sync()})
}).observe(document.body,{childList:true,subtree:true});sync()
})();
