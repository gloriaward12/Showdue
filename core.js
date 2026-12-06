
const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function btn(cmd,label,arg='',secondary=true){return `<button type="button" class="action${secondary?' secondary':''}" data-cmd="${E(cmd)}" data-arg="${E(arg)}">${E(label)}</button>`}
function jump(page,label){return btn('jump',label||pages[page][0],page)}
function tile(page,title,sub){return `<button class="tile" data-cmd="jump" data-arg="${E(page)}"><strong>${E(title)}</strong><span>${E(sub)}</span></button>`}
function panel(title,subtitle,body){return `<section class="panel section"><div class="pad"><h2>${E(title)}</h2>${subtitle?`<p class="sub">${E(subtitle)}</p>`:''}</div>${body}</section>`}
function table(head,rows){return `<div class="tablewrap"><table class="table"><thead><tr>${head.map(x=>`<th scope="col">${E(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</tbody></table></div>`}
function list(rows){return `<div class="rowlist">${rows.map(([heading,desc,end])=>`<div class="item"><div><b>${E(heading)}</b><p>${E(desc)}</p></div><div>${end||''}</div></div>`).join('')}</div>`}
function linkBtn(cmd,text,arg=''){return `<button class="rowbtn" data-cmd="${E(cmd)}" data-arg="${E(arg)}">${E(text)}</button>`}
function options(items,sel){return items.map(([v,n])=>`<option value="${E(v)}"${v===sel?' selected':''}>${E(n)}</option>`).join('')}
function samplePage(){return model.active==='essence'}
const mainKey='attest-cura-review-2027-v3';
const defaultRules=()=>({share:35,days:3,clock:'prime',holdLate:true,base:'orders'});
const baseEvent=()=>({city:'Atlanta',program:'Public event funding',name:'Lantern 2027',core:newState(),rules:defaultRules(),tasks:{},benefits:{},jobs:{},ingests:{},corrections:[],profile:null,uploads:[],passMode:'closed',redemptions:[],visitors:900,spend:80,nights:140,seal:null});
function initial(){return {active:'essence',events:{essence:baseEvent()},notes:{},view:'portfolio',role:'review'}}
let model=initial(), storageProblem=false;
try{const stored=JSON.parse(localStorage.getItem(mainKey));if(stored&&stored.events?.essence&&stored.events[stored.active]&&roles[stored.role]){
  const event=stored.events.essence;
  const oldName='Essence 2027', newName='Lantern 2027';
  if(event.name===oldName) event.name=newName;
  const renameHeader=text=>typeof text==='string'?text.replace(/^Event: Essence 2027(?=\r?$)/m,'Event: '+newName):text;
  if(event.contract){
    for(const field of ['text','appliedText']) if(event.contract[field]) event.contract[field]=renameHeader(event.contract[field]);
    if(event.contract.draft?.raw) event.contract.draft.raw=renameHeader(event.contract.draft.raw);
  }
  for(const record of event.fundingDecisions||[]){
    if(record.basis?.event===oldName) record.basis.event=newName;
    if(record.basis?.sourceText) record.basis.sourceText=renameHeader(record.basis.sourceText);
  }
  for(const entry of [...(event.core?.events||[]),...(event.directCase?.history||[])])
    if(entry.actor==='Essence back office') entry.actor='Organizer back office';
  model=stored;
}}catch{}
function ev(){return model.events[model.active]}
function rules(){return ev().rules}
function save(){try{localStorage.setItem(mainKey,JSON.stringify(model));storageProblem=false}catch{storageProblem=true}}
function setEvent(key){if(!model.events[key])return;model.active=key;s=ev().core;s.role=model.role;model.view=landing();filters={};render()}
let filters={};
s=ev().core;s.role=model.role;
const primeDates={A14:'2027-04-07',B21:'2027-04-07',C32:'2027-04-06',D45:'2027-04-05'};
const cats={A14:['MBE'],B21:['MBE','FBE'],C32:['SBE'],D45:[]};
function clockStart(v){return rules().clock==='prime'?primeDates[v.id]:v.start}
function dateAt(v){return v.id===focus.id&&s.candidate?bank(s.candidate).date:v.settled}
function tick(v){return days(clockStart(v),dateAt(v))}
function counts(){if(!samplePage())return {base:0,paid:0,credit:0,timely:0,count:0,share:0,orders:0};let orders=0,paid=0,credit=0,timely=0,count=0;for(const v of vendors){orders+=v.amount;if(proof(v)){paid+=v.amount;count++;if(qualified(v))credit+=v.amount;if(tick(v)<=rules().days)timely++}}const base=rules().base==='paid'?paid:orders;return {orders,base,paid,credit,timely,count,share:base?Math.round(credit/base*1000)/10:0}}
function gatePass(){const t=counts();return samplePage()&&!directStatus(model.active)?.blocked&&t.count===vendors.length&&t.share>=rules().share&&(!rules().holdLate||t.timely===vendors.length)}
function ledger(actor,title,info){s.events.push({at:new Date().toISOString(),actor,title,text:info});save()}
function landing(){return model.role==='funder'?'portfolio':model.role==='vendor'?'portal':model.role==='public'?'public':model.role==='agency'?'ready':'overview'}
function available(p){return rights[model.role].includes(p)}
function move(p){if(!pages[p])return;if(!available(p)){announce('This action is available in the design reviewer view.');return}model.view=p;render();window.scrollTo?.(0,0)}
function changeRole(r){if(!roles[r])return;model.role=r;s.role=r;model.view=landing();render()}
function roll(role,page){if(!rights[role]?.includes(page))return;model.role=role;s.role=role;model.view=page;render()}
function downloadFile(name,content,type='text/plain'){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)}
function modalClose(){if($('modal').open)$('modal').close()}
function openSimple(title,rows){dialog(title,`<div class="pad soft">${rows}</div>`)}
function renderNavigation(){
 $('role').innerHTML=options(Object.entries(roles),model.role);$('eventSelect').innerHTML=options(Object.entries(model.events).map(([id,v])=>[id,v.name]),model.active);
 renderConsoleNav();
}
function emptyModule(){return panel('No evidence for this event','Records stay with their city, program and event.',list([['Event',ev().name,''],['Evidence intake','Submit a sample profile or invoice in the vendor portal, or replay an example connector for this event.',available('partners')?jump('partners'):''],['Verification','Funding decisions require matched contracts and eligible transactions for this event.','']]))}
function overview(){
 const t=counts(),done=Object.values(model.notes).filter(x=>x.status!=='Open').length;
 const btn1=samplePage()&&available('desk')?jump('desk','Inspect first milestone'):available('register')?jump('register','View vendors'):'';
 const current=samplePage()?`Verified participation is ${money(t.credit)} of ${money(t.base)} (${t.share}%). The proposed target is ${rules().share}%.`:'No verified spending has been recorded for this event.';
 return `<div class="heroGrid"><section class="hero"><div class="eyebrow">Vendor mobilization · milestone 01</div><h2>${samplePage()?E(status()):'Awaiting source records'}</h2><p>${current}</p><div class="progressTrack"><i style="width:${Math.min(t.share,100)}%"></i><b style="left:${rules().share}%"></b></div><div class="legend"><span>${money(t.credit)} verified</span><span>Target ${rules().share}%</span></div><div class="controls">${btn1}</div></section><section class="panel pad"><div class="eyebrow">Delivery schedule · proposed</div><h2 style="margin-top:8px">Pilot milestones</h2><ul class="phaseList">${phaseData.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></section></div>
 <h2 class="sectionTitle">Review the platform</h2><div class="tiles">${[['requirements','Kerry’s requirements',`${done} of ${reqRows.length} reviewed. Open a requirement, try its screen and record a change.`],['pay','Follow a vendor payment','Start with a prime bank receipt and inspect the subcontractor’s proof.'],['ready','Rehearse event operations','Trace a field receipt, offline replay or partner dependency.'],['impact','Examine the return','Review observed transactions, estimates and the fall closeout.']].filter(([p])=>available(p)).map(a=>tile(...a)).join('')}</div>`+panel('Evidence behind the first milestone','Illustrative April records. Event-day and fall modules contain separate scenario fixtures.',samplePage()?list([['Qualifying disbursements',`${money(t.credit)} of ${money(t.base)} in the configured base.`,available('part')?jump('part','View calculation'):''],['Verified bank settlements',`${t.count} of four records matched, totaling ${money(t.paid)}.`,available('desk')?jump('desk','Inspect evidence'):''],['Pending reviewer decisions',`${reqRows.length-done} requirements still open across the platform.`,available('requirements')?jump('requirements','Review requirements'):'']]):list([['Source records','No contracts or bank payments supplied for this event.','']]));
}
function assumptionBlock(){const r=rules();return `<div class="policy"><strong>Proposed rule.</strong> Credit requires local eligibility, an active certification at award and payment, proof of actual work and a matched bank settlement. Target ${r.share}% of ${r.base==='paid'?'bank-matched payments':'signed work orders'}. Pay clock starts at ${r.clock==='prime'?'prime receipt of funds':'invoice acceptance'} and ends at bank settlement. The example calendar excludes weekends. Sponsor confirmation and a production holiday calendar are pending.</div>`}
function payPage(){
 const t=counts(), asof='2027-04-14'; const pending=vendors.filter(v=>!proof(v)), late=vendors.filter(v=>(proof(v)?tick(v):days(clockStart(v),asof))>rules().days);
 const f=filters.pay||'All';const visible=vendors.filter(v=>f==='All'||(f==='No proof'?!proof(v):late.includes(v)));
 return panel('Funded prime payments',`Example as of April 14, 2027. ${rules().days} business days from ${rules().clock==='prime'?'prime receipt':'invoice acceptance'}. Open a subcontractor to inspect the actual payment evidence.`, `<div class="pad soft">${late.length} outside the window · ${pending.length} without matched proof · ${t.timely} paid on time</div><div class="pad chips">${['All','Past window','No proof'].map(k=>`<button class="chip${k===f?' active':''}" data-cmd="payfilter" data-arg="${k}">${k}</button>`).join('')}</div>`+table(['Subcontractor / prime','Obligation','Prime funded','Bank settled','Business days','State'],visible.map(v=>[linkBtn('vendorPacket',v.name,v.id)+'<div class="smalltype">Prime Production Co.</div>',money(v.amount),dateLabel(primeDates[v.id]),proof(v)?dateLabel(dateAt(v)):'Awaiting proof',String(proof(v)?tick(v):days(clockStart(v),asof)),badge(proof(v)?tick(v)>rules().days?'Paid late':'Timely':late.includes(v)?'Past due · no proof':'Open',!proof(v)||tick(v)>rules().days?'warn':'ok')]))+(visible.length?'':'<p class="noRows">No records meet this filter.</p>')+assumptionBlock())
}
function certPage(){return panel('Registry and field checks','Award lookup, payment-event recheck and commercially useful function are separate evidence points.',table(['Vendor','Award snapshot','Payment check','Function evidence','Review'],vendors.map(v=>{const a=v.id===focus.id?s.eligibility:'current';return [E(v.name),v.cert?'Active · Mar 15':'No claim',v.cert?(a==='expired'?'Expired before payment':'Active in fixture'):'No claim',a==='missing'?'Receipt missing':'Field receipt on file',linkBtn('vendorPacket','Inspect file',v.id)]}))+`<div class="pad">${btn('recheck','Run sample registry recheck','',false)}</div>`+assumptionBlock())}
function participation(){
 const t=counts();return panel('Claimed and supported participation','In this example $42,000 is claimed under the proposed local-and-minority rule. Duplicate category memberships count once in the event total.',table(['Measure','Amount','Evidence'],[['Goal',money(t.base*rules().share/100),`${rules().share}% × ${money(t.base)}`],['Plan claims',money(42000),'Juniper and Southline work orders'],['Verified disbursement',money(t.credit),`${t.share}% of the selected base`],['Claim awaiting support',money(42000-t.credit),'Claimed participation less verified qualifying payments']])+assumptionBlock())+panel('By supplier category','Categories can overlap. Southline is in both MBE and FBE. Category subtotals should never be added together.',table(['Category','Work orders','Bank-paid','Counts toward combined target'],[['MBE','Minority business enterprise'],['FBE','Female business enterprise'],['SBE','Small business enterprise'],['','Unclassified']].map(([code,name])=>{const a=vendors.filter(v=>code?cats[v.id].includes(code):!cats[v.id].length);return [name,money(a.reduce((n,v)=>n+v.amount,0)),money(a.reduce((n,v)=>n+(proof(v)?v.amount:0),0)),a.map(v=>linkBtn('vendorPacket',`${v.name} · ${money(proof(v)&&qualified(v)?v.amount:0)}`,v.id)).join('<br>')]})))}

