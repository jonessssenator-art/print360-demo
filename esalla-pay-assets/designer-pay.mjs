export const DEFAULT_PAY = { percent: 45, basis: 'design', overrides: {} };
const norm = value => String(value || '').trim().toLowerCase();
const amount = value => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;
export function validPercent(value) { return value !== '' && value != null && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 100; }
export function resolveRule(config, name, profiles = [], employees = []) {
  const profile = profiles.find(p => norm(p.full_name) === norm(name));
  const employee = employees.find(e => e.active !== false && (profile && e.profile_id === profile.id || norm(e.name) === norm(name)));
  const key = profile?.id || employee?.id || name;
  const own = config?.overrides?.[key];
  const fallback = config?.percent ?? 45;
  return { percent: Number(validPercent(own?.percent) ? own.percent : validPercent(fallback) ? fallback : 45), basis: (own?.basis || config?.basis) === 'order' ? 'order' : 'design', key };
}
function allocate(total, weights) {
  const sum = weights.reduce((s,n) => s+n,0), source = sum ? weights : weights.map(() => 1), divisor = sum || source.length;
  if (!divisor) return [];
  const raw = source.map(n => total*n/divisor), out = raw.map(Math.floor);
  let remainder = total-out.reduce((s,n)=>s+n,0);
  raw.map((n,i)=>({i,f:n-out[i]})).sort((a,b)=>b.f-a.f||a.i-b.i).forEach(({i})=>{if(remainder>0){out[i]++;remainder--;}});
  return out;
}
export function calculateJobs(jobs, context, index) {
  if (!context || typeof context !== 'object') return jobs;
  const groups = new Map();
  jobs.forEach(job => {const id=job.deal.id;if(!groups.has(id))groups.set(id,[]);groups.get(id).push(job);});
  const updated = [];
  for(const [id, group] of groups){
    const invoices=index?.byDeal?.get(id)||[];
    const total=invoices.length?invoices.reduce((s,r)=>s+amount(r.inv.total ?? r.items.reduce((a,i)=>a+amount(i.sum ?? amount(i.qty)*amount(i.price)),0)),0):amount(group[0].deal.order_total ?? group[0].deal.amount);
    const allocated=allocate(Math.round(total*100),group.map(j=>amount(j.price)));
    group.forEach((job,i)=>{
      const rule=resolveRule(context.config,job.designer,context.profiles,context.employees);
      const base=rule.basis==='order'?allocated[i]/100:amount(job.price);
      updated.push({...job,earn:Math.round(base*rule.percent/100),payRule:rule,payBase:base});
    });
  }
  return context.role==='Дизайнер'?updated.filter(j=>norm(j.designer)===norm(context.name)):updated;
}
export function basisLabel(basis) { return basis==='order'?'стоимости заказа':'стоимости дизайна'; }
