
function clauseEvidence(key){
 const x=finance(key),o=model.events[key],r=o.rules,raw=o.contract?.appliedText||agreementText(key);
 const clauses=Object.fromEntries(parseContract(raw,key).result.map(z=>[z.id,z.quote]));
 const sourceRows=x.rows.map(v=>{
  const essence=key==='essence',pending=essence&&v.id===focus.id,bankKey=pending?(o.core.candidate?bank(o.core.candidate).id:''):(essence?'BANK-':'BNK-')+v.id;
  const registered=essence?vendors.find(w=>w.id===v.id)?.cert:'REG-'+v.id+'-P';
  return {...v,orderId:'WO-'+v.id,invoiceId:'INV-'+v.id,bankId:bankKey,settled:v.matched?v.settled:null,primeId:(essence?'PRIME-':'PR-')+v.id,fieldId:v.cert==='missing'?'':'FIELD-'+v.id,issuerId:v.claim?registered:'',elapsed:v.matched?days(v[r.clock==='prime'?'prime':'invoice'],v.settled):null}
 });
 const records=(rows)=>rows.map(v=>v.id);
 const byStatus=sourceRows.filter(v=>!v.matched),overdue=sourceRows.filter(v=>v.matched&&v.elapsed>r.days),uncertain=sourceRows.filter(v=>!v.matched);
 const excludedClaims=sourceRows.filter(v=>v.claim&&v.credit===0);
 const fundingTests=[
 {id:'bank',name:'Settlement proof',sections:[5,6],status:byStatus.length?'Hold':'Met',detail:`${x.matched} of ${x.count} payments matched to independent settlement records. ${money(x.paid)} is supported.`,ids:records(byStatus.length?byStatus:sourceRows)},
 {id:'participation',name:'Local and minority participation',sections:[3,5,6],status:x.gap?'Hold':'Met',detail:`${money(x.credit)} qualifies on a ${money(x.base)} base. The ${pct(x.share)} goal requires ${money(x.target)}. ${x.gap?money(x.gap)+' is still needed.':money(x.credit-x.target)+' above the minimum.'}`,ids:records(sourceRows.filter(v=>v.claim))},
 {id:'pay',name:'Prompt pay',sections:[4,6],status:overdue.length?(r.holdLate?'Hold':'Finding'):uncertain.length?'Pending':'Met',detail:`${x.timely} of ${x.matched} matched payments settled within ${r.days} business days of ${r.clock==='prime'?'prime receipt':'invoice acceptance'}. ${overdue.length} late. ${uncertain.length} awaiting proof.`,ids:records([...overdue,...uncertain].length?[...overdue,...uncertain]:sourceRows)},
 {id:'eligibility',name:'Certification and work evidence',sections:[5],status:excludedClaims.length?'Credit withheld':'Met',detail:excludedClaims.length?excludedClaims.map(v=>`${v.name} · ${!v.matched?'bank proof outstanding':v.cert==='expired'?'certification expired at payment':'field receipt outstanding'} · ${money(v.amount)}`).join('. '):'All claimed qualifying payments have supporting eligibility and work evidence.',ids:records(excludedClaims.length?excludedClaims:sourceRows.filter(v=>v.claim))}
 ];
 return {event:x.name,key,agreement:x.code+'-AGR',version:o.contract?.version||'Base agreement',sourceText:raw,clauses,scenarioOverride:!!o.scenarioOverride,rules:{...r},amount:x.next,drawn:x.drawn,credit:x.credit,base:x.base,target:x.target,gap:x.gap,eligible:x.ready,tests:fundingTests,vendors:sourceRows,directInvoice:caseSnapshot(key)}
}
function evidenceControls(key){
 const p=clauseEvidence(key);
 return panel('Why this installment qualifies or is held',`${p.agreement} · ${p.version}. Open a test to see the controlling words and inspect the transactions used in the calculation.`, `<div class="tests">${p.directInvoice?`<div class="rider"><b>Prior vendor funding rider · ES-R1</b><p>${E(p.directInvoice.rider)}</p><p>${E(p.directInvoice.status)} · ${money(p.directInvoice.paid)} confirmed · ${money(p.directInvoice.balance)} open · ${money(p.directInvoice.overdue)} past due.</p>${available('vendorcase')?jump('vendorcase','Inspect CP-104'):''}</div>`:''}${p.tests.map(t=>`<details class="testBlock"${t.status==='Hold'?' open':''}><summary><span>${E(t.name)}</span>${badge(t.status,t.status==='Met'?'ok':'warn')}</summary><div class="testBody"><p>${E(t.detail)}</p>${t.sections.map(n=>`<p class="clause"><b>§${n}</b> ${E(p.clauses[n])}</p>`).join('')}<div class="btns">${t.ids.map(id=>{const v=p.vendors.find(z=>z.id===id);return btn('fundVendor',v.name+' · '+v.invoiceId,key+'|'+id)}).join('')}</div></div></details>`).join('')}</div>`)
}
function decisionHistory(key){
 const o=model.events[key],rows=o.fundingDecisions||[];
 if(!rows.length)return o.core.approved?panel('Decision history','A signature from an earlier prototype is recorded in the event audit log. Detailed decision receipts begin with this release.',''):'';
 return panel('Decision history','Each entry retains the clauses, source references and amounts reviewed at that time.',list(rows.map((r,i)=>[r.label+' · '+money(r.basis.amount),`${r.id} · ${r.basis.version} · ${new Date(r.at).toLocaleString()}`,linkBtn('decisionReceipt','Open saved decision',String(i))]).reverse()))
}
function canDecide(key){return model.active===key&&!!demos[key]&&model.role==='funder'}
function decisionForm(key){
 if(!canDecide(key))return;
 const x=finance(key);if(x.approved)return;const p=clauseEvidence(key);
 const owner=x.ready?'AFCRA funder approver':x.key==='youth'?'Organizer finance lead':x.lead;
 const type=x.ready?'Approve installment':'Record hold';
 dialog(type,`<p class="decisionLead">${E(x.name)} · <b>${money(x.next)}</b> · ${E(p.version)}</p><p>${E(x.gaps.join('. ')||'The settlement, participation and prompt-pay tests pass.')}</p><form id="decisionForm" class="noteform"><label>${x.ready?'Approval rationale':'Reason for hold and evidence needed'}<textarea id="decisionReason" required rows="3" maxlength="1600">${E(x.ready?'The matched settlements and qualifying payments satisfy the active agreement.':x.action)}</textarea></label>${x.ready?'':`<div class="fieldGrid"><label>Follow-up owner<input id="decisionOwner" required maxlength="100" value="${E(owner)}"></label><label>Review due<input id="decisionDue" required type="date" value="${'2027-04-'+demos[key].deadline.split(' ')[1]}"></label></div>`}<p class="mnote">This simulated decision saves a copy of the governing terms, rule results and vendor evidence. A hold records follow-up in this workspace.</p><div class="btns"><button class="action" type="submit">${x.ready?'Confirm simulated approval':'Save hold and follow-up'}</button>${btn('closeDialog','Cancel')}</div></form>`);
 const form=$('decisionForm');const shownBasis=JSON.stringify(p);
 form.onsubmit=e=>{e.preventDefault();if(!canDecide(key)||finance(key).approved||JSON.stringify(clauseEvidence(key))!==shownBasis){modalClose();draw();announce('The record changed. Reopen the decision to review the current evidence.');return}
 const note=$('decisionReason').value.trim(),owner=x.ready?'':$('decisionOwner').value.trim(),due=x.ready?'':$('decisionDue').value;
 if(!note||(!x.ready&&(!owner||!due))){announce('Enter a rationale and complete the follow-up fields.');return}
 const saved=storeDecision(key,p,note,owner,due);modalClose();draw();announce(!saved?'This decision is already recorded.':x.ready?'Simulated approval saved.':'Hold and follow-up saved.')
 }
}
function storeDecision(key,basis,note,owner,due){
 if(!canDecide(key)||finance(key).approved||JSON.stringify(basis)!==JSON.stringify(clauseEvidence(key)))return false;
 const event=model.events[key],history=(event.fundingDecisions??=[]),prior=history.at(-1);
 if(prior&&prior.note===note&&prior.owner===owner&&prior.due===due&&JSON.stringify(prior.basis)===JSON.stringify(basis)&&!basis.eligible)return false;
 const label=basis.eligible?'Approved in demo':'Hold recorded',id=demos[key].code+'-D'+String(history.length+1).padStart(3,'0');
 const entry={id,at:new Date().toISOString(),actor:'AFCRA / funder',label,note,owner,due,basis};
 history.push(entry);if(basis.eligible)event.core.approved=true;
 ledger(entry.actor,label,`${id} · ${basis.agreement} · ${basis.version} · ${money(basis.amount)}. ${note}${owner?' Follow up: '+owner+' by '+due+'.':''}`);return true
}
function receiptText(r){
 const b=r.basis;return [
 `${r.id}  |  ${r.label}`,b.event,`${r.actor}  |  ${r.at}`,`Installment ${money(b.amount)}  |  Funder disbursed ${money(b.drawn)}`,`${b.agreement}  |  ${b.version}`,`Decision rationale: ${r.note}`,r.owner?`Follow-up owner: ${r.owner}  |  Due: ${r.due}`:'',
 ...b.tests.map(t=>`${t.name}  |  ${t.status}  |  ${t.detail}  |  ${t.sections.map(n=>'§'+n).join(', ')}  |  ${t.ids.map(id=>'INV-'+id).join(', ')}`),
 '', 'Evidence reviewed',...(b.directInvoice?['Prior invoice '+b.directInvoice.invoice+' · '+b.directInvoice.terms,'Rider: '+b.directInvoice.rider,'Status: '+b.directInvoice.status+' | receipts '+(b.directInvoice.ids.join(', ')||'none')+' | outstanding '+money(b.directInvoice.balance)+' | past due '+money(b.directInvoice.overdue)]:[]),...b.vendors.map(v=>`${v.name}  |  ${v.orderId}  |  ${v.invoiceId}  |  ${v.primeId}  |  ${v.bankId||'No bank record'}  |  ${v.matched?'Matched '+v.settled:'Awaiting verified settlement'}  |  ${v.issuerId||'No certification claim'}  |  ${v.fieldId||'Field evidence missing'}  |  ${money(v.credit)} qualifying`),
 '', 'Controlling agreement',b.sourceText,b.scenarioOverride?'The review also used local scenario overrides: '+JSON.stringify(b.rules):'', '', 'Fictional decision record. No transfer was initiated.'
 ].filter(Boolean).join('\n')
}
function receipt(i){
 if(!available('packet'))return;const r=ev().fundingDecisions?.[+i];if(!r)return;dialog('Decision receipt · '+r.id,`<div class="controls">${btn('exportReceipt','Download decision record',String(i),false)}</div><pre>${E(receiptText(r))}</pre>`)
}
function recordActions(x){
 if(x.approved)return badge('Signature recorded','ok');
 return model.role==='funder'?btn('decideEvent',x.ready?'Review and sign':'Record hold and follow-up',x.key,false):['review','verifier'].includes(model.role)?btn('fundRole','Review as funder',x.key,false):''
}
function reviewQuestions(){
 const ids=['H06','H07','H02'];
 const prompts=['Which firms and costs count toward the goal?','When does a late payment hold funding, and who can sign?','Which sources establish the controlling agreement and payment?'];
 return available('requirements')?panel('Questions for Kerry','Record an answer or requested change against the project requirements.',list(ids.map((id,i)=>[prompts[i],model.notes[id]?.text||'Awaiting review',linkBtn('requirement','Review question',id)]))):''
}
function demoAmendment(){
 if(!available('contract'))return;const key='youth',o=model.events[key],x=finance(key),text=agreementText(key,true),d=parseContract(text,key),baseline=agreementText(key),base=parseContract(baseline,key);
 const goal=x.orders*d.terms.share/100;dialog('Peachtree amendment walkthrough',`<p>${E(x.name)} · ${money(d.terms.next)} mobilization installment</p>`+source('Compare the sample agreements',{'Base agreement · §3':E(base.result[2].quote),'Proposed amendment · §3':E(d.result[2].quote),'Verified qualifying spend':money(x.credit),'Base goal':money(x.orders*base.terms.share/100),'Amended goal':money(goal),'Gap under amendment':money(Math.max(0,goal-x.credit))},true)+`<p class="policy">The current agreement is ${E(o.contract?.version||'Base agreement')}. To try the change, open Peachtree’s reader, choose Proposed amendment, then Read clauses. A verifier must accept it to recalculate the funder report.</p>${btn('openYouthReader','Open Peachtree contract reader','',false)}`)
}
const decisionHandlers={
 decideEvent:decisionForm,decisionReceipt:receipt,exportReceipt:i=>{const r=ev().fundingDecisions?.[+i];if(r&&available('packet'))downloadFile(r.id+'_funding_decision.txt',receiptText(r))},
 demoAmendment,openYouthReader:()=>{if(!available('contract'))return;modalClose();model.active='youth';s=ev().core;filters={};move('contract')}
};

