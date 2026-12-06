
const vendorInvoice={vendor:'Canopy Letterpress',payer:'Festival organizer',ref:'CP-104',agreement:'CP-SVC-01',amount:18000,invoiceDate:'2027-02-23',days:45,asOf:'2027-04-14',partial:{id:'BANK-CP-01',date:'2027-04-12',amount:6000},final:{id:'BANK-CP-02',date:'2027-04-14',amount:12000}};
const vendorRider='The next mobilization installment requires reconciliation of overdue prior-event vendor balances and independent resolution of reported payment disputes. A repayment schedule earns no payment credit.';
function utcDay(s,n){const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
function directStatus(key){
 const c=model.events[key]?.directCase;if(!c||key!=='essence')return null;
 const v=vendorInvoice,originalDue=utcDay(v.invoiceDate,v.days),matched=[v.partial,v.final].filter(b=>c.receipts.includes(b.id)),paid=matched.reduce((sum,row)=>sum+row.amount,0),balance=v.amount-paid;
 const dueNow=c.plan?v.partial.amount:v.amount,overdue=Math.max(0,dueNow-paid),openComplaint=!!c.complaint&&!c.resolved;
 return {originalDue,paid,balance,overdue,openComplaint,blocked:overdue>0||openComplaint,ids:matched.map(b=>b.id),status:c.resolved?'Reconciled':openComplaint?'Vendor case open':overdue?'Past due':balance?'Within signed plan':'Paid',originalDays:Math.round((Date.parse(v.asOf)-Date.parse(originalDue))/86400000)}
}
function caseIdentity(){return model.active==='essence'&&available('vendorcase')}
function historyCase(title,details){
 const c=ev().directCase;c.history.push({at:new Date().toISOString(),actor:roles[model.role],title,details});ledger(roles[model.role],title,details);draw()
}
function simulatePriorInvoice(){
 if(!caseIdentity()||!['review','funder','verifier'].includes(model.role)||ev().directCase)return;
 ev().directCase={plan:false,receipts:[],complaint:'',resolved:false,history:[]};s.approved=false;
 historyCase('Prior vendor agreement registered','CP-SVC-01 and CP-104 · $18,000 direct obligation. The illustrative carry-forward rider reopens this event’s funding review.')
}
function caseRole(role){
 if(role==='review'||!['vendor','organizer','verifier','funder'].includes(role)||!caseIdentity())return;
 roll(role,'vendorcase')
}
function addClaim(){
 if(!caseIdentity()||model.role!=='vendor'||!ev().directCase)return;
 dialog('Report a payment issue',`<p>Canopy Letterpress · invoice CP-104. Your note is visible to the organizer, verifier and funder in this rehearsal.</p><form class="noteform" id="claimForm"><label>What should the reviewer check?<textarea id="claimNote" rows="3" required maxlength="900">Please confirm the amount deposited for our printing invoice and the date we should expect the balance.</textarea></label><button type="submit" class="action">Submit sample case</button></form>`);
 $('claimForm').onsubmit=e=>{e.preventDefault();const c=ev().directCase,note=$('claimNote').value.trim();if(!caseIdentity()||model.role!=='vendor'||!note||!c||c.complaint&&!c.resolved)return;c.complaint=note;c.resolved=false;s.approved=false;modalClose();historyCase('Vendor requested reconciliation',note)}
}
function registerPlan(){
 if(!caseIdentity()||model.role!=='organizer'||!ev().directCase||ev().directCase.plan||directStatus('essence').balance===0)return;
 ev().directCase.plan=true;historyCase('Countersigned repayment schedule attached','CP-ADD-01 · $6,000 due Apr 12 and $12,000 due Apr 20. Original Apr 9 deadline retained.')
}
function verifyInstallment(which){
 const c=ev().directCase,v=vendorInvoice,b=v[which];if(!caseIdentity()||model.role!=='verifier'||!c||!['partial','final'].includes(which)||c.receipts.includes(b.id)||(which==='final'&&!c.receipts.includes(v.partial.id)))return;
 dialog('Compare bank receipt',source('Independent bank fixture',{'Agreement':v.agreement,'Invoice reference on settlement':v.ref,'Bank reference':b.id,'Payee':v.vendor,'Payer':v.payer,'Settled':dateLabel(b.date),'Amount':money(b.amount)},true)+`<p>Accept this receipt once against ${v.ref}. Only the settled amount reduces the balance.</p>${btn('caseAccept','Accept matched receipt',which,false)}`)
}
function acceptInstallment(which){
 const c=ev().directCase,v=vendorInvoice,b=v[which];if(!caseIdentity()||model.role!=='verifier'||!c||!['partial','final'].includes(which)||c.receipts.includes(b.id)||(which==='final'&&!c.receipts.includes(v.partial.id)))return;
 c.receipts.push(b.id);modalClose();historyCase('Bank receipt matched',`${b.id} · ${v.ref} · ${money(b.amount)} accepted. ${money(directStatus('essence').balance)} outstanding.`)
}
function closeVendorCase(){
 const c=ev().directCase,t=directStatus('essence');if(!caseIdentity()||model.role!=='verifier'||!t?.openComplaint||t.balance)return;c.resolved=true;historyCase('Vendor case reconciled','Both bank settlements matched CP-104. The original deadline and installment dates are retained. Other milestone tests still apply.')
}
function essenceResearch(){return `<details class="research"><summary>What happened in New Orleans?</summary><div><p>In October 2026, Perdido Street reported that vendors had contacted City Hall about late payments and difficulty getting answers. In December, Mayor Helena Moreno described three complaints with different outcomes, including a repayment arrangement and an outstanding bill.</p><p>ESSENCE said vendors it contracted with for the 2026 festival had been paid or remained within agreed terms. It also disputed that vendor payments caused negotiations to stall. The reports do not establish the status of every invoice.</p><p>The fictional Atlanta case below tests the distinction that mattered in those accounts. What did both parties agree to, how much actually reached the vendor, and who follows up on a disputed balance?</p><p class="sourceLinks"><a href="https://www.perdidostreet.news/p/essence-fest-eyes-houston-atlanta-for-2027-as-talks-with-new-orleans-stall" target="_blank" rel="noopener">Perdido Street · Oct 26</a> · <a href="https://www.wdsu.com/article/essence-seeks-to-set-the-record-straight-on-festival-talks-new-orleans/74588142" target="_blank" rel="noopener">ESSENCE’s response · WDSU</a> · <a href="https://www.wdsu.com/article/moreno-disputes-essence-festival-negotiations-account/74613770" target="_blank" rel="noopener">Mayor’s account · WDSU</a></p></div></details>`}
function vendorCasePage(){
 if(model.active!=='essence')return panel('Vendor payment review','The prior-event invoice walkthrough belongs to the fictional Lantern 2027 workspace.',`<div class="pad">${btn('toCase','Open Lantern vendor case','',false)}</div>`);
 const c=ev().directCase,v=vendorInvoice,t=directStatus('essence');
 const intro=`<div class="contractTop"><div class="eyebrow">Fictional Atlanta rehearsal · April 14, 2027</div><h2>Canopy’s invoice</h2><p>A direct vendor did the work. Can the organizer show the signed terms, the amount paid and who owns the balance?</p></div>`;
 if(!c)return intro+panel('Bring a prior invoice into review','Load an $18,000 organizer obligation from an earlier event period. It sits outside the four current mobilization work orders. A sample funding rider ties its resolution to the next installment.',`<div class="pad">${['review','funder','verifier'].includes(model.role)?btn('loadPrior','Load sample invoice and rider','',false):btn('caseRole','Open walkthrough as funder','funder')}</div>`)+essenceResearch();
 const controls=[];
 if(model.role==='vendor'&&(!c.complaint||c.resolved))controls.push(btn('caseClaim',c.resolved?'Reopen payment concern':'Report a payment issue','',false));
 if(model.role==='organizer'&&!c.plan&&t.balance)controls.push(btn('casePlan','Attach countersigned sample plan','',false));
 if(model.role==='verifier'){if(!c.receipts.includes(v.partial.id))controls.push(btn('caseReceipt','Review first bank receipt','partial',false));else if(!c.receipts.includes(v.final.id))controls.push(btn('caseReceipt','Review remaining bank receipt','final',false));if(t.openComplaint&&!t.balance)controls.push(btn('caseClose','Resolve reconciled case','',false))}
 return intro+`<div class="stats four">${numberCard('Original invoice',money(v.amount),'CP-104 · direct organizer agreement')}${numberCard('Bank confirmed',money(t.paid),t.ids.length+' matched receipts')}${numberCard('Outstanding',money(t.balance),t.balance?'Remaining payable':'Fully settled')}${numberCard('Past due now',money(t.overdue),'Under the controlling vendor terms')}</div>`+
 panel('Payment terms and evidence',`${t.status} · original deadline April 9 · review cutoff April 14`, `<div class="pad">${source('Signed agreement · CP-SVC-01',{'Debtor':v.payer,'Vendor':v.vendor,'Agreed clause':'Payment is due 45 calendar days after invoice acceptance.','Invoice accepted':dateLabel(v.invoiceDate),'Original due':dateLabel(t.originalDue), 'Review cutoff':dateLabel(v.asOf)},true)}${source('Funding rider · ES-R1',{'Fictional signed rider':vendorRider,'Applies to':'This prior-event obligation. Mobilization participation totals use the current work-order population.'},false)}${c.plan?source('Countersigned amendment · CP-ADD-01',{'Sample signatures':'Organizer and vendor','Original terms':'Net 45, due Apr 9','First installment':'$6,000 due Apr 12','Balance':'$12,000 due Apr 20','Original invoice balance':money(t.balance)},true):'<p class="mnote">The original amount was due five calendar days before this review cutoff.</p>'}</div>`+table(['Receipt','Settled','Confirmed amount'],t.ids.length?t.ids.map(id=>{const b=[v.partial,v.final].find(z=>z.id===id);return [id,dateLabel(b.date),money(b.amount)]}):[['Awaiting bank evidence','—',money(0)]]))+
 panel('Resolution desk',`${t.blocked?'Next installment held by rider':'Rider payment test clear'} · ${t.openComplaint?'Independent verifier owns this case':t.overdue?'Organizer finance lead to follow up':t.balance?'Organizer tracks the next payment':'Review complete'}.`, `<div class="pad"><div class="btns">${controls.join('')}</div><p class="mnote">Try the workflow as a vendor, organizer, or verifier. Each party’s actions stay in the event log.</p><div class="btns">${[['vendor','Vendor view'],['organizer','Organizer view'],['verifier','Verifier view'],['funder','Funder view']].filter(([r])=>model.role!==r).map(([r,n])=>btn('caseRole',n,r)).join('')}${available('packet')?btn('fundDetail','Open funding decision','essence'):''}</div></div>`)+
 panel('Case activity','The original terms, vendor report, scheduling changes and payment evidence stay with the invoice.',list(c.history.slice().reverse().map(z=>[z.title,z.actor+' · '+z.details,''])))+essenceResearch()
}
function caseSnapshot(key){const t=directStatus(key);if(!t)return null;const c=model.events[key].directCase;return {invoice:vendorInvoice.ref,agreement:vendorInvoice.agreement,rider:vendorRider,terms:c.plan?'CP-ADD-01 · $6,000 due Apr 12 + $12,000 due Apr 20':'CP-SVC-01 · Net 45, due Apr 9',caseNote:c.complaint,...t}}
const caseHandlers={toCase:()=>{if(!available('vendorcase'))return;model.active='essence';s=ev().core;filters={};modalClose();move('vendorcase')},caseRole,loadPrior:simulatePriorInvoice,caseClaim:addClaim,casePlan:registerPlan,caseReceipt:verifyInstallment,caseAccept:acceptInstallment,caseClose:closeVendorCase};

