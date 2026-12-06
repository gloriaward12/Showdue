
const demos={
 essence:{code:'ES',name:'Lantern 2027',award:600000,drawn:150000,next:75000,share:35,access:100,delivered:80,lead:'Organizer finance lead',deadline:'April 16',action:'Obtain Juniper’s bank settlement and verify the eligibility file.'},
 youth:{code:'YG',name:'Peachtree Youth Games',award:300000,drawn:90000,next:40000,share:40,access:120,delivered:120,lead:'AFCRA funder approver',deadline:'April 15',action:'Review the four matched records and record the milestone decision.',vendors:[['East Point Timing',6000,true,2],['Southside Athletic Supply',22000,true,3],['Metro Field Care',12000,false,2],['Peachtree Rentals',10000,false,3]]},
 arts:{code:'WA',name:'Westside Arts Weekend',award:450000,drawn:120000,next:60000,share:30,access:200,delivered:110,lead:'Organizer compliance lead',deadline:'April 19',action:'Resolve the payment-date certification lapse and document the late settlement.',vendors:[['Westside Sign Studio',18000,true,5,'expired'],['Vine City Production',36000,true,2],['Gallery Lighting Co.',56000,false,3],['Metro Venue Services',40000,false,3]]}
};
function makeDemo(key){
 const f=demos[key],x=baseEvent();x.name=f.name;x.rules.share=f.share;
 if(key!=='essence')x.core.events=[{actor:'Demo setup',title:'Evidence packet imported',text:`Four contracted work orders reconciled to four bank records for ${f.name}.`}];
 return x
}
for(const key of Object.keys(demos))if(!model.events[key])model.events[key]=makeDemo(key);
const pct=n=>Number(n.toFixed(1))+'%';
function evidenceRows(key){
 const o=model.events[key],f=demos[key];
 if(key==='essence')return vendors.map(v=>{
  const first=v===focus,bankOK=!first||o.core.accepted,settled=first&&o.core.candidate?bank(o.core.candidate).date:v.settled;
  return {name:v.name,id:v.id,amount:v.amount,claim:v.qual,cert:first?o.core.eligibility:'current',matched:bankOK,prime:primeDates[v.id],invoice:v.start,settled,credit:bankOK&&v.qual&&(!first||o.core.eligibility==='current')?v.amount:0}
 });
 return f.vendors.map(([name,amount,claim,n,cert='current'],i)=>({name,id:f.code+'-'+(i+1),amount,claim,cert,matched:true,prime:'2027-04-07',invoice:'2027-04-08',settled:{2:'2027-04-09',3:'2027-04-12',5:'2027-04-14'}[n],credit:claim&&cert==='current'?amount:0}))
}
function finance(key){
 const o=model.events[key],r=o.rules,f=demos[key],c=o.contract?.terms||f,rows=evidenceRows(key);
 const sum=(rs,fn)=>rs.reduce((a,v)=>a+fn(v),0),matched=rows.filter(v=>v.matched);
 const orders=sum(rows,v=>v.amount),paid=sum(matched,v=>v.amount),credit=sum(rows,v=>v.credit),base=r.base==='paid'?paid:orders;
 const timely=matched.filter(v=>days(v[r.clock==='prime'?'prime':'invoice'],v.settled)<=r.days).length;
 const target=base*r.share/100,gap=Math.max(0,target-credit),ready=!directStatus(key)?.blocked&&matched.length===rows.length&&credit>=target&&(!r.holdLate||timely===matched.length);
 const gaps=[...(directStatus(key)?.blocked?['Prior vendor obligation under review']:[]),...(gap?[money(gap)+' below goal']:[]),...(matched.length<rows.length?[`${rows.length-matched.length} unmatched payment`]:[]),...(timely<matched.length?[`${matched.length-timely} late settlement${matched.length-timely===1?'':'s'}`]:[]),...(rows.some(v=>v.claim&&v.cert==='expired')?['Certification expired at payment']:[]),...(rows.some(v=>v.claim&&v.cert==='missing')?['Field receipt missing']:[])];
 const followUp=!ready&&o.fundingDecisions?.at(-1)?.label==='Hold recorded'?o.fundingDecisions.at(-1):null;
 return {key,name:o.name,code:f.code,share:r.share,orders,paid,credit,base,target,gap,actual:base?100*credit/base:0,matched:matched.length,count:rows.length,timely,award:c.award,drawn:f.drawn,next:c.next,access:c.access,delivered:f.delivered,ready,approved:ready&&o.core.approved,state:ready?(o.core.approved?'Signed in demo':'Ready for signature'):'Hold',gaps,rows,lead:followUp?.owner||(directStatus(key)?.blocked?'Direct vendor case owner':ready?'AFCRA funder approver':f.lead),action:directStatus(key)?.blocked?'Review prior invoice CP-104, its signed schedule and confirmed bank deposits. Resolve any vendor dispute before signing.':ready?(o.core.approved?'Retain signed review. Cash changes only with a disbursement record.':'Review the evidence packet and sign the installment decision.'):(key==='essence'&&!o.core.accepted?f.action:key==='arts'?f.action:'Review the shortfall against the active agreement and resolve open evidence.'),deadline:followUp?.due||f.deadline}
}
function fundRows(){return Object.keys(demos).map(finance)}
function fundTotals(rows){
 const sum=(key,rs=rows)=>rs.reduce((a,v)=>a+v[key],0);return {award:sum('award'),drawn:sum('drawn'),remaining:sum('award')-sum('drawn'),next:sum('next'),eligible:sum('next',rows.filter(x=>x.ready&&!x.approved)),held:sum('next',rows.filter(x=>!x.ready)),signed:sum('next',rows.filter(x=>x.approved)),credit:sum('credit'),base:sum('base'),target:sum('target'),gap:sum('gap'),paid:sum('paid'),orders:sum('orders'),matched:sum('matched'),count:sum('count'),timely:sum('timely'),access:sum('access'),delivered:sum('delivered')}
}
function numberCard(label,value,note){return `<div class="stat"><span>${E(label)}</span><strong>${E(value)}</strong><small>${E(note)}</small></div>`}
function portfolio(){
 const rows=fundRows(),t=fundTotals(rows);
 return `<div class="reportTools"><span>Illustrative funding review &nbsp;·&nbsp; April 14, 2027</span><div class="btns"><a class="action secondary" download="Sample_Funder_Report.pdf" href="AFCRA_Funder_Event_Comparison.pdf">Sample PDF</a>${btn('csvFinance','Export CSV')}${btn('printFinance','Print report','',false)}</div></div>
 ${boardMetrics(rows,t)}${fundingBoard(rows)}`+
 panel('Where the money counts',`${money(t.credit)} supported against ${money(t.target)} of event-specific goals. Weighted participation is ${pct(t.credit/t.base*100)} against ${pct(t.target/t.base*100)}. A surplus at one event cannot satisfy another event’s agreement.`,table(['Event','Qualifying dollars / goal','Bank matched / ordered','Paid on time / matched','Access reservations¹'],rows.map(x=>[E(x.name),money(x.credit)+' / '+money(x.target),money(x.paid)+' / '+money(x.orders),x.timely+' / '+x.matched,x.delivered+' / '+x.access]))+`<p class="policy">¹ Illustrative community-access reservations against a contracted allotment. Attendance and economic impact require their own evidence. The pay-clock column excludes unmatched records.</p>`)+
 panel('Award and disbursement ledger','Authorized awards, funder payments to date and verified vendor spending are different stages of funding.',table(['Event','Authorized award','Disbursed','Undrawn','Next installment'],[...rows.map(x=>[E(x.name),money(x.award),money(x.drawn),money(x.award-x.drawn),money(x.next)]),['Portfolio total',money(t.award),money(t.drawn),money(t.remaining),money(t.next)]]))+
 (directStatus('essence')?panel('Prior vendor balance','Prior-period amounts are tracked separately from current mobilization work orders.',(()=>{const q=directStatus('essence');return list([['Canopy Letterpress · CP-104',money(q.paid)+' confirmed · '+money(q.balance)+' outstanding · '+money(q.overdue)+' past due · '+q.status,available('vendorcase')?btn('toCase','View vendor case'):'']])})()):'')+
 panel('Actions for the next review','Illustrative owners and due dates. Open each event to inspect the supporting clause and receipt.',list(rows.map(x=>[x.name,`${x.lead} · ${x.deadline}. ${x.gaps.join(' · ')}${x.gaps.length?'. ':''}${x.action}`,linkBtn('fundDetail','Open packet',x.key)])))+
 `<p class="smalltype">Simulated April 14 snapshot, updated by local review actions. The July and closeout screens use separate rehearsal data. Amounts appear in USD.</p>`
}
function financeDetail(key){
 const x=finance(key),o=model.events[key],ver=o.contract?.version||'Base agreement';
 return panel('Installment decision',`${ver} · mobilization review · illustrative April 14 snapshot`, `<div class="pad soft">${badge(x.state,x.ready?'ok':'warn')} <b>${money(x.next)} under review</b><p class="mnote">${E(x.gaps.join(' · ')||'All payment and participation tests pass.')}</p><div class="controls">${available('contract')?jump('contract','Inspect agreement'):''}${recordActions(x)}${available('compare')?jump('compare','Compare events'):''}</div></div>`)+
 evidenceControls(key)+panel('Milestone evidence',`${money(x.credit)} qualifying out of ${money(x.base)}. Goal ${pct(x.share)}. ${x.timely} of ${x.matched} matched payments settled within the ${o.rules.days}-business-day window.`,table(['Vendor','Work order','Bank settled','Qualifying','Source packet'],x.rows.map(v=>[E(v.name),money(v.amount),v.matched?dateLabel(v.settled):'Awaiting proof',money(v.credit),linkBtn('fundVendor','Inspect sources',key+'|'+v.id)])))+
 panel('Controlling agreement and funder record','The funding ledger records disbursements separately from vendor settlements. Select a section to see the operative words.',`<div class="pad">${source('Agreement '+x.code+'-AGR · '+E(ver),Object.fromEntries((o.contract?.appliedText||agreementText(key)).split('\n').filter(l=>/^§[2-6]\./.test(l)).map(l=>[E(l.split('.')[0]),E(l.slice(l.indexOf('.')+1).trim())])),true)}${o.scenarioOverride?'<p class="decision">Event setup contains a local scenario override. The report uses those test rules.</p>':''}${source('Funder disbursement record · FUND-'+x.code,{'Recorded by':'Simulated funder grant ledger','Award authorized':money(x.award),'Disbursed through April 14':money(x.drawn),'Undrawn balance':money(x.award-x.drawn),'Next installment submitted':money(x.next)},false)}</div>`)+
 decisionHistory(key)+panel('Review owner',`${x.lead} · follow up by ${x.deadline}`,`<p class="pad">${E(x.action)}</p>`)+reviewQuestions()
}
function packet(arg){
 const [key,id]=arg.split('|');if(!demos[key]||key!==model.active)return;const x=finance(key),v=x.rows.find(v=>v.id===id);if(!v)return;
 if(key==='essence'){vendorDetail(vendors.find(y=>y.id===id));return}
 dialog(v.name,source('Work order and bank settlement',{'Agreement':x.code+'-AGR · §3–§6','Signed work order':'WO-'+id+' · '+money(v.amount),'Invoice':'INV-'+id+' · '+money(v.amount),'Prime receipt':'PR-'+id+' · '+dateLabel(v.prime),'Bank settlement':'BNK-'+id+' · '+dateLabel(v.settled)+' · '+money(v.amount),'Elapsed business days':days(v[model.events[key].rules.clock==='prime'?'prime':'invoice'],v.settled)},true)+source('Eligibility and work evidence',{'Local and minority claim':v.claim?'Claimed':'No claim','Issuer at award':v.claim?'Active · REG-'+id+'-A':'No certification claim','Issuer at payment':!v.claim?'No certification claim':v.cert==='expired'?'Expired · REG-'+id+'-P':'Active · REG-'+id+'-P','Commercially useful function':'Field receipt FIELD-'+id,'Verified credit':money(v.credit)},true))
}
function demoCSV(){
 const cols=['Event','Award USD','Disbursed USD','Next installment USD','Decision','Work orders USD','Bank matched USD','Matched payments','Payments in scope','Timely matched payments','Qualifying USD','Participation base USD','Goal percent','Actual percent','Goal amount USD','Shortfall USD','Access reserved','Access goal','Review owner','Action','Follow-up due','Prior vendor outstanding USD','Prior vendor overdue USD'];
 const rows=fundRows().map(x=>[x.name,x.award,x.drawn,x.next,x.state,x.orders,x.paid,x.matched,x.count,x.timely,x.credit,x.base,x.share,x.actual.toFixed(2),x.target,x.gap,x.delivered,x.access,x.lead,x.action,x.deadline,directStatus(x.key)?.balance??'',directStatus(x.key)?.overdue??'']);
 downloadFile('AFCRA_Event_Funding_Comparison.csv',[cols,...rows].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n'),'text/csv')
}
function marketEvidence(){
 const sources=[
 ['B2Gnow','Tracks subcontractor utilization, payments and participation goals.','Connect an existing compliance record to the installment it affects.','https://b2gnow.com/solutions/vendor-management-software/contract-compliance/'],
 ['Docusign','Extracts and organizes agreement data for review.','Keep the exact clause beside its interpreted rule, verifier decision and funding consequence.','https://www.docusign.com/products/platform/agreement-manager'],
 ['Submittable','Tracks grantee goals and milestones across a grant program.','Use independent vendor settlements to substantiate a funding milestone.','https://www.submittable.com/feature-videos/grant-goals-and-milestones'],
 ['Destinations International','Estimates event economic impact using its Event Impact Calculator.','Report modeled visitor spending separately from bank-confirmed vendor dollars.','https://destinationsinternational.org/event-impact-calculator']];
 return panel('Where Cura adds value','Public product descriptions reviewed December 6, 2026. These are opportunities for this build. Vendor capabilities and partner fit require direct validation.',table(['Product','Documented capability','Design implication'],sources.map(([n,cap,imp,url])=>[`<a href="${url}" target="_blank" rel="noopener">${n}</a>`,cap,imp])))+panel('Why these controls belong together','Atlanta’s 2024 subcontractor utilization audit recommended stronger proof of payment and better tracking of approved changes. AFCRA’s 2026–2030 Playbook (pp. 42–47) calls for local vendor opportunity and an annual scorecard covering local spending and community reach. This demo tracks the narrower local-and-minority measure and access reservations. Scorecard reporting would also need all-local spend and geographic reach.',`<div class="pad"><p>Link each installment to its controlling clause, checked transactions and event-specific shortfall. Show access commitments alongside financial outcomes so leadership can see what still needs to be delivered.</p><p class="marg"><a href="https://www.atlaudit.org/office-of-contract-compliance-subcontractor-utilization---october-2024.html" target="_blank" rel="noopener">Atlanta City Auditor’s report</a> · <a href="https://afcra.com/afcra-strategic-plan/" target="_blank" rel="noopener">AFCRA strategic plan</a></p></div>`)
}

