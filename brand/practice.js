const key='esalla.practice.v1';
const list=()=>JSON.parse(localStorage.getItem(key)||'[]');
let all=list();
if(!all.length){
 all=[{id:'start',title:'Первая воронка'}];
 localStorage.setItem(key,JSON.stringify(all))
}
const current=all.find(x=>x.id===localStorage.getItem(key+'.selected'))||all[0];
export const scope=key+'.'+current.id;
export function emptyStudio(roles,now,stages){
 const created_at=now.toISOString();
 const profiles=roles.map(({id,role,email,full_name})=>({id,role,email,full_name,created_at,is_active:true,is_remote:false,monthly_plan:0}));
 const accounts=['Расчётный счёт','Касса'].map((name,i)=>({name,id:i?'a-cash':'a-rs',kind:i?'cash':'bank',sort_order:i,initial_balance:0,initial_balance_date:created_at.slice(0,10)}));
 const salary_employees=[{id:'se-u-d1',name:'Дизайнер',profile_id:'u-d1',grp:'designer',source:'design',pay_type:'percent',percent:45,fixed_amount:0,bonus_amount:0,active:true,created_at}];
 const cats=[['Бумага','file','sheet'],['Плёнка','film','meter'],['Тишью','layers','roll'],['Ленты','ribbon','meter'],['Расходники','tools','piece'],['Упаковка','bag','piece']].map(([cat,icon,unit])=>({cat,icon,unit}));
 return {tables:{profiles,accounts,salary_employees,app_settings:[
 {key:'warehouse_material_cats',value:cats},
 {key:'workshop_categories',value:{'u-w1':['print_paper','print_film','print_lenta','print_tissue']}},
 {key:'stages',value:stages.map(s=>({...s,label:current.labels?.[s.key]||s.label}))},{key:'company',value:{name:'Esalla'}},{key:'tax',value:{mode:'none',regime:'none',default_mode:'none',rate:0}}]},meta:{generated_at:created_at}}
}
function el(tag,content,cls){
 const a=document.createElement(tag);if(content)a.textContent=content;if(cls)a.className=cls;return a
}
function action(title,fn,cls){
 const a=el('button',title,cls);a.type='button';a.onclick=fn;return a
}
async function openFlow(id){
 await window.__print360Demo?.flush?.();
 localStorage.setItem(key+'.selected',id);location.reload()
}
function panel(title){
 const d=el('dialog',null,'ep-panel'),h=el('header');
 h.append(el('h2',title),action('×',()=>d.close(),'ep-close'));d.append(h);
 document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d
}
function flows(){
 const d=panel('Мои воронки');
 d.append(el('p','У каждой воронки свои сделки, склад, деньги и настройки. Сохраняются только в этом браузере. Используй тестовые данные.'));
 for(const item of list()){
 const a=action(item.title,()=>openFlow(item.id),'ep-item');a.disabled=item.id===current.id;
 a.append(el('small',a.disabled?'Открыта':'Открыть →'));d.append(a)
 }
 const form=el('form'),inp=el('input');inp.placeholder='Название, например «Печать визиток»';inp.maxLength=48;inp.required=true;
 const submit=el('button','Создать пустую воронку','ep-main');
 const steps=el('details',null,'ep-specs');steps.append(el('summary','Названия этапов'));
 const names=['Лид','Консультация','Ожидание оплаты','Дизайн','Производство','Заказ готов','Успешно сдан','Провален'];
 const fields=names.map(name=>{const field=el('input');field.placeholder=name;field.setAttribute('aria-label',name);field.maxLength=32;steps.append(field);return field});
 form.append(inp,steps,submit);d.append(form);
 form.oninput=()=>inp.setCustomValidity("");form.onsubmit=e=>{
 e.preventDefault();const title=inp.value.trim(),items=list();
 if(!title||items.some(x=>x.title.toLowerCase()===title.toLowerCase())){inp.setCustomValidity('Введи новое название');inp.reportValidity();return}
 const labels=Object.fromEntries(names.map((k,i)=>[k,fields[i].value.trim()||k]));if(new Set(Object.values(labels).map(v=>v.toLowerCase())).size!==names.length){steps.open=true;inp.setCustomValidity("У этапов должны быть разные названия");inp.reportValidity();return}const id=crypto.randomUUID();localStorage.setItem(key,JSON.stringify([...items,{id,title,labels}]));submit.disabled=true;openFlow(id)
 };inp.oninput=()=>inp.setCustomValidity('');
 d.append(el('p','Прежняя воронка останется в списке. Этапы можно переименовать в настройках. Их порядок общий для всех воронок.'))
}
function sync(){
 for(const host of document.querySelectorAll('.p-auth__head,.p-nav__brand,.adm-demo__plate')){
 if(host.querySelector('.ep-switch'))continue;
 const btn=action(current.title+'  ▾',flows,'ep-switch');btn.title='Выбрать или создать воронку';host.append(btn)
 }
}
new MutationObserver(sync).observe(document.body,{subtree:true,childList:true});
const active=e=>e.offsetWidth&&!e.closest('details:not([open])')&&!e.disabled&&!e.readOnly&&!e.closest('.ep-tools');
function formFields(host){
 const inputs=[...host.querySelectorAll('input,textarea')].filter(e=>active(e)&&['text','tel','email','number','textarea','url'].includes(e.type)&&!e.closest('[role=combobox]')&&!e.hasAttribute('aria-autocomplete'));
 const deal=host.querySelector('.dlv-nd'),client=host.querySelector('.cl2-form'),stock=host.querySelector('.wh2-form');
 if(deal&&deal.querySelector('#dlv-nd-title'))return ['Телефон','Фирма','Имя','Заказ','Сумма'].map((name,i)=>[name,deal.querySelector(['input','input[placeholder*="Зерно"]','input[placeholder*="Ирина"]','#dlv-nd-title','#dlv-nd-est'][i])]);
 if(client&&client.querySelector('input[placeholder*="900"]'))return ['Телефон','Имя','Фирма','Город','Заметка'].map((name,i)=>[name,client.querySelector(['input[placeholder*="900"]','input[placeholder*="фамилия"]','input[placeholder*="Зерно"]','input[placeholder="Казань"]','textarea'][i])]);
 if(stock&&stock.querySelector('input[aria-label="Остаток сейчас"]'))return ['Материал','Остаток','Минимум','Цена','Поставщик'].map((name,i)=>[name,stock.querySelector(['input[placeholder*="Меловка"]','input[aria-label="Остаток сейчас"]','input[aria-label="Минимальный остаток"]','input[aria-label="Цена закупки"]','input[placeholder*="обычно берём"]'][i])]);
 return inputs.map(e=>[e.getAttribute('aria-label')||e.labels?.[0]?.textContent?.trim()||e.placeholder,e]).filter(([n,e])=>n&&n.length<55&&n!=='0'&&!e.value)
}
function quick(host){
 if(host.querySelector('.ep-tools'))return;
 
 const fields=formFields(host).filter(([,e])=>e);
 if(host.querySelector('.dlv-nd')&&fields[0]?.[1]?.value&&fields.length===3)fields.shift();
 if(host.querySelector('input[type=password]')||fields.length<2||!host.querySelector('.ui-modal__body'))return;
 const details=el('details',null,'ep-tools'),area=el('textarea'),msg=el('p','','ep-error');
 area.rows=2;area.placeholder=fields.map(([n])=>n).join(' ; ');area.setAttribute('aria-label','Строка из таблицы');
 const apply=action('Заполнить поля',async()=>{
  msg.textContent="";const raw=area.value.replace(/[\r\n]+$/,'');
  const parts=raw.split(raw.includes('\t')?'\t':';').map(v=>v.trim());
  if(!raw.trim()||/[\r\n]/.test(raw)||parts.length<2||parts.length>fields.length){msg.textContent='Вставь одну строку по образцу. Разделяй поля точкой с запятой или табуляцией.';return}
  for(const [i,v] of parts.entries()){
   if(!v)continue;
   const [name,input]=fields[i];
   if(name==='Телефон'&&!/^(?:7|8)?\d{10}$/.test(v.replace(/\D/g,''))){msg.textContent='Проверь телефон. После +7 нужно 10 цифр.';return}
   if(['Цена','Минимум','Остаток','Сумма'].includes(name)&&!/^\d+([,.]\d{1,2})?$/.test(v.replace(/\s/g,''))){msg.textContent=name+' - введи число без единиц измерения.';return}
   if(input.value&&input.value.trim()!==v&&input.value!=='+7'&&input.value!=='0'){msg.textContent='Поле «'+name+'» уже заполнено. Проверь его перед заменой.';return}
  }
  apply.disabled=true;
  for(const [i,v] of parts.entries()){
   if(!v)continue;
   const [name,input]=fields[i];
   if(!input.isConnected||input.disabled||input.readOnly)continue;
   if(input.value&&input.value!=='+7'&&input.value!=='0')continue;
   input.closest('details:not([open])')?.setAttribute('open','');
   const proto=input instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
   Object.getOwnPropertyDescriptor(proto,'value').set.call(input,v);
   input.dispatchEvent(new Event('input',{bubbles:true}));
   await new Promise(r=>setTimeout(r,name==='Телефон'?180:20))
  }
  apply.disabled=false;area.value='';details.open=false;details.querySelector('summary').textContent='Проверь заполненные поля';
 });
 msg.setAttribute('role','status');
 details.append(el('summary','Вставить строку из таблицы'),el('p',area.placeholder),area,apply,msg);
 host.querySelector('.ui-modal__body').prepend(details)
}
function enhance(){
 for(const host of document.querySelectorAll('.ui-modal')){
  const stock=host.querySelector('.wh2-form');
  if(stock)for(const input of stock.querySelectorAll('input[aria-label]')){
   const name=input.getAttribute('aria-label');
   if(/^(Остаток|Минимальный|Цена)/.test(name))input.placeholder=name.startsWith('Цена')?'Цена, 15':name.startsWith('М')?'Минимум, 10':'Остаток, 100'
  }
  quick(host)
 }
 const add=[...document.querySelectorAll('.wh2-root button')].find(x=>x.textContent.trim()==='Новый материал');
 if(add)add.dataset.epNew='';
}
let frame=0;
new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;enhance()})}).observe(document.body,{subtree:true,childList:true});
function welcome(){
 const d=panel('Первый заказ'),ol=el('ol');
 for(const [name,body] of [
 ['Подготовь склад','В «Складе» добавь бумагу. Для пробы укажи 100 листов.'],
 ['Прими заказ','В «Сделках» нажми «Новая сделка». Введи тестовый телефон, имя и заказ. При повторном обращении хватит номера и заказа.'],
 ['Выставь счёт','В строке «Добавить позицию» напиши «Визитки» и нажми Enter. Введи 100 шт. по 10 ₽. Проверь итог 1 000 ₽. Оценка в заявке сама счёт не создаёт.'],
 ['Запиши оплату','Нажми «Принять оплату», проверь сумму и счёт. Подтверди приход. Для практики банк не нужен.'],
 ['Если нужен макет','Добавь в счёт отдельную позицию «Дизайн». Назначь дизайнера. В меню рядом с ролью переключись на него, загрузи макет, затем отметь решение клиента.'],
 ['Передай в цех','Переведи заказ в производство. В роли производственника начни печать, выбери бумагу и спиши 5 листов на сборку. Подтверди готовность.'],
 ['Выдай заказ','Вернись в роль владельца. Проверь оплату и нажми «Успешно сдан». На складе должно остаться 95 листов.'],
 ['Проверь деньги','В «Финансах» проверь приход. Расчёт за макет начни в «Дизайне», затем открой «Зарплаты» для выплаты. Ставка меняется в настройках.']
 ]){const li=el('li');li.append(el('b',name),body);ol.append(li)}
 d.append(el('p','Пример для тренировки. Используй вымышленные контакты. Данные остаются в этом браузере.'),ol,action('Понятно',()=>d.close(),'ep-main'))
}
function entry(){
 const head=document.querySelector('.p-head');
 if(!head)return;
 let b=head.querySelector('.ep-begin');
 if(head.querySelector('.p-head__title')?.textContent.trim()!=='Сделки'){b?.remove();return}
 if(!b){b=action('Как начать',welcome,'ep-begin');b.title='Как провести первый заказ';b.setAttribute('aria-label',b.title);head.append(b)}
}
new MutationObserver(entry).observe(document.body,{childList:true,subtree:true});
// Move through simple fields without submitting a partially completed form.
document.addEventListener('keydown',event=>{
 if(event.defaultPrevented||event.key!=='Enter'||event.isComposing||event.ctrlKey||event.metaKey||event.altKey)return;
 const input=event.target;
 if(!(input instanceof HTMLInputElement)||input.closest('[role=combobox],.ep-panel')||input.list||input.getAttribute('aria-expanded')==='true')return;
 const form=input.closest('.ui-modal__body,.adm-page form');
 if(!form||form.querySelector('[role=listbox]'))return;
 const fields=[...form.querySelectorAll('input,textarea')].filter(el=>active(el)&&['text','tel','number','url','email','textarea'].includes(el.type));
 const i=fields.indexOf(input),next=fields[i+(event.shiftKey?-1:1)];
 if(i>=0&&next&&!/найти|поиск|добавить позицию/i.test(input.placeholder)){
  event.preventDefault();next.focus()
 }
});
