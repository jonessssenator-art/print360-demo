(()=>{
'use strict';
const search=['.p-head input','Поиск','Введите часть имени, номера телефона или названия заказа.'];
const period=['@Выбрать период','Период','Выберите даты, за которые хотите посмотреть результаты.'];
const card=['.p-kit-bcard','Карточка заказа','Откройте карточку, чтобы увидеть детали заказа и срок.'];
const stages=['.p-kit-col-head','Этапы','Каждая колонка показывает один этап. Листайте доску вправо, чтобы увидеть следующие этапы.'];
const guides={
'Сделки':[
 ['@Новая сделка','Создайте сделку','Начните с телефона. Если клиент уже есть в базе, CRM подставит его данные.'],
 search,['@Фильтр','Найдите срочные заказы','В фильтре можно оставить только срочные или просроченные сделки.'],stages,card],
'Новая сделка':[
 ['.dlv-nd input','Телефон клиента','Введите номер с кодом страны. Если клиент найден, проверьте имя и фирму.'],
 ['.dlv-nd-row:has(input[placeholder="Ирина"])','Фирма и имя','Укажите имя нового клиента. Название фирмы можно пропустить.'],
 ['#dlv-nd-title','Что заказали','Напишите изделие и тираж. Например, «Визитки, 500 штук».'],
 ['.dlv-nd-row:has(#dlv-nd-est)','Сумма и срок','Укажите ориентировочную цену и дату сдачи, если они известны. Оценка не создаёт долг.'],
 ['.es-options summary','Дополнительные поля','Здесь можно изменить источник, этап и менеджера. Затем нажмите «Создать и открыть».']],
'Карточка сделки':[
 ['.dlv-w-due','Срок сдачи','Выберите день, когда заказ нужно передать клиенту.'],
 ['.dlv-w-steps','Этап сделки','Выберите новый этап, когда заказ перейдёт к следующему шагу.'],
 ['.dlv-w-foot','Следующее действие','Внизу карточки CRM подсказывает, что сделать дальше.'],
 ['.es-toggle','Данные клиента','Эта кнопка скрывает и возвращает панель с контактами, командой и задачами.']],
'Дизайн':[['.p-head input','Найдите макет','Введите клиента или название макета.'],stages,['.p-kit-bcard','Работа с макетом','Откройте задание, прочитайте требования и добавьте версию макета.'],['.dz-paytile','Выплаты','Нажмите на сумму для просмотра начислений за макеты.']],
'Производство':[['.p-head input','Найдите заказ','Введите название изделия или имя клиента.'],['@в работе','Очередь','Выберите вид печати, чтобы оставить в очереди только нужные позиции.'],stages,card],
'Клиенты':[['.p-head input','Найдите клиента','Ищите по имени, телефону или названию фирмы.'],['.cl2-list-head','Люди и фирмы','Переключайтесь между контактами и компаниями.'],['.cl2-row','Карточка клиента','Выберите клиента, чтобы увидеть историю заказов и начать новую сделку.'],['.es-actions','Повторный заказ','Нажмите «Новая сделка». Контакты уже будут заполнены.'],['.cl2-stats','Оплаты','Здесь видны заказы и оплаченная сумма.'],['@Новый клиент','Добавьте клиента','Если поиск ничего не дал, создайте карточку клиента.']],
'Финансы':[period,['.fin-acc,.fn-acc','Выберите счёт','Нажмите на счёт для просмотра его операций. «Все счета» показывает общую картину.'],['.ef-summary,.ef-overview','Итоги','Сравните приход и расход. Разница показывает движение денег за выбранный период.'],['.fin-feed__tools,.fn-feed-tools','Найдите операцию','Выберите тип операции или введите сумму в поиск.'],['@Операция','Добавьте операцию','Выберите приход, расход или перевод между своими счетами.']],
'Зарплаты':[['.sal-month','Месяц','Стрелками переключайте расчётный месяц.'],['.pay-summary','Сколько осталось выдать','В начисления уже включены бонусы и удержания. Расшифровка доступна в подробностях.'],['.sal-pill.is-due','Кто ждёт выплату','Нажмите, чтобы увидеть только сотрудников с остатком к выплате.'],['.sal-row','Проверьте расчёт','Нажмите на имя для просмотра начислений. Кнопка «Выдать» открывает форму выплаты.'],['@Табель','Рабочее время','Откройте табель, чтобы проверить часы и смены.']],
'Склад':[['.p-head input','Найдите материал','Введите название материала или поставщика.'],['@Оформить приход','Пополните склад','Укажите материал, количество и цену закупки.'],['@Ещё: списать','Списание и история','Здесь можно списать материалы или проверить движения по складу.'],['@Оборудование','Оборудование','Перейдите сюда для просмотра оборудования и его параметров.']],
'Калькуляция':[['.p-head__slot button','Вид печати','Выберите нужный тип продукции в верхнем меню.'],['.cc-chips__row','Параметры заказа','Выберите подходящий вариант для вашего изделия.'],['.cc-stepper','Количество','Укажите количество вручную или измените его кнопками.'],['.cc-mat','Материал','Уточните материал для расчёта стоимости.'],['.cc-plate__sum','Итог','Проверьте сумму после выбора всех параметров.']],
'База знаний':[['.p-head input','Поиск инструкции','Введите ключевое слово, например «плоттер».'],['@Списком','Вид материалов','Переключайтесь между списком и плитками.'],['@Добавить файл','Новый материал','Добавьте памятку, файл или ссылку для команды.']],
'Аналитика':[period,['@План продаж','План продаж','Сравните результаты с планом.'],['@Отчёт за месяц','Месячный отчёт','Откройте сводку за месяц.'],['@Скачать отчёт','Экспорт','Сохраните отчёт для дальнейшей работы.']],
'Настройки':[['.adm-nav__search input','Найдите настройку','Введите название, например «оплата».'],['[data-adm-nav="team"]','Сотрудники','Здесь можно добавить сотрудника или изменить его данные.'],['[data-adm-nav="access"]','Права','Выберите роль и проверьте доступные ей разделы.'],['[data-adm-nav="designer-pay"]','Оплата дизайнеров','Укажите процент и выберите, от чего его считать. Для каждого дизайнера можно задать свои условия.']]
};
const visible=el=>el&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0&&!el.closest('[hidden],[inert],[aria-hidden=true]')&&getComputedStyle(el).visibility!=='hidden';
const find=selector=>{
 if(selector.startsWith('@'))return [...document.querySelectorAll('.p-head button')].find(el=>visible(el)&&[el.title,el.getAttribute('aria-label'),el.textContent].some(v=>v?.includes(selector.slice(1))));
 return [...document.querySelectorAll(selector)].find(visible)
};
const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5zM6 11v5q6 5 12 0v-5M22 9v7"/></svg>';
let session=null;
function close(restore=true){
 if(!session)return;
 const {layer,button}=session;session=null;layer.remove();button.setAttribute('aria-expanded','false');
 if(restore&&button.isConnected)button.focus({preventScroll:true})
}
function start(button,name){
 if(session){close();return}
 const steps=(guides[name]||[]).map(([target,title,text])=>[find(target),title,text]).filter(([el])=>el);
 if(!steps.length)steps.push([button,'Обучение','Вернитесь на основной экран раздела, чтобы посмотреть подсказки.']);
 const layer=document.createElement('div');layer.className='eg-layer';layer.setAttribute('popover','manual');
 layer.innerHTML='<div class="eg-outline"><span></span></div><section role="dialog" aria-label="Обучение" class="eg-card"><button class="eg-close" aria-label="Закрыть обучение">×</button><div aria-live="polite" aria-atomic="true"><small></small><h3></h3><p></p></div><footer><button class="eg-back">Назад</button><button class="eg-next"></button></footer></section>';
 document.body.append(layer);layer.showPopover?.();
 const get=sel=>layer.querySelector(sel), box=get('section'),ring=get('.eg-outline'),next=get('.eg-next'),back=get('.eg-back');
 const state=session={layer,button,index:0,name};button.setAttribute('aria-expanded','true');
 function position(){
  if(session!==state)return;
  const target=steps[state.index][0];if(!visible(target)||!button.isConnected||button.dataset.guide!==name){close(false);return}
  const r=target.getBoundingClientRect(),w=innerWidth,h=innerHeight;
  const left=Math.max(5,r.left-4),top=Math.max(5,r.top-4),right=Math.min(w-5,r.right+4),bottom=Math.min(h-5,r.bottom+4);
  if(right<=left||bottom<=top){close(false);return}
  Object.assign(ring.style,{left:left+'px',top:top+'px',width:right-left+'px',height:bottom-top+'px'});
  const bw=box.offsetWidth,bh=box.offsetHeight;
  let x=left,y=bottom+14;
  if(y+bh>h-12){if(top>bh+26)y=top-bh-14;else{x=left>bw+26?left-bw-14:right+14;y=top}}
  box.style.left=Math.max(12,Math.min(x,w-bw-12))+'px';box.style.top=Math.max(12,Math.min(y,h-bh-12))+'px'
 }
 function show(i){
  if(i>=steps.length){close();return}
  state.index=Math.max(0,i);const [target,title,body]=steps[state.index];
  get('small').textContent=(state.index+1)+' из '+steps.length;get('h3').textContent=title;get('p').textContent=body;get('.eg-outline span').textContent=state.index+1;
  back.hidden=!state.index;next.textContent=state.index===steps.length-1?'Готово':'Дальше →';
  target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});position();next.focus({preventScroll:true})
 }
 state.show=show;state.position=position;next.onclick=()=>show(state.index+1);back.onclick=()=>show(state.index-1);get('.eg-close').onclick=()=>close();layer.onclick=ev=>{if(ev.target===layer)close()};show(0)
}
window.addEventListener('keydown',ev=>{
 if(!session)return;
 if(!['Escape','ArrowRight','ArrowLeft','Tab'].includes(ev.key))return;
 ev.preventDefault();ev.stopPropagation();
 if(ev.key==='Escape')return close();
 if(ev.key==='Tab'){const list=[...session.layer.querySelectorAll('button:not([hidden])')],i=list.indexOf(document.activeElement);list[(i+(ev.shiftKey?-1:1)+list.length)%list.length].focus();return}
 session.show(session.index+(ev.key==='ArrowRight'?1:-1))
},true);
for(const event of ['scroll','resize'])window.addEventListener(event,()=>session?.position(),true);
function mount(host,name){
 if(!host)return;
 let btn=host.querySelector(':scope > .eg-start');
 if(!guides[name]){btn?.remove();return}
 if(!btn){btn=document.createElement('button');btn.type='button';btn.className='eg-start';btn.title='Обучение по шагам';btn.setAttribute('aria-label','Обучение');btn.setAttribute('aria-expanded','false');btn.innerHTML=icon+'<span>Обучение</span>';btn.onclick=()=>start(btn,btn.dataset.guide);host.append(btn)}
 btn.dataset.guide=name
}
function sync(){
 const head=document.querySelector('.p-head');mount(head,head?.querySelector('.p-head__title')?.textContent.trim());
 mount(document.querySelector('.dlv-nd')?.closest('.ui-modal')?.querySelector('.ui-modal__title'),'Новая сделка');
 mount(document.querySelector('.dlv-w-tools'),'Карточка сделки');
 if(session&&(!session.button.isConnected||session.button.dataset.guide!==session.name))close(false)
}
let scheduled=false;
new MutationObserver(()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;sync()})}}).observe(document.getElementById('root').parentNode,{childList:true,subtree:true});sync()
})();
