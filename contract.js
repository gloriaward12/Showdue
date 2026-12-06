
function agreementText(key,amend=false){
 const f=demos[key],scope=amend?(key==='youth'?60:f.share+5):f.share;
 return [
 `Event: ${f.name}`,`Agreement: ${f.code}-AGR`,`Version: ${amend?'Amendment 1 · consolidated example':'Base agreement'}`,
 `§1. The authorized award is ${money(f.award)}.`,
 `§2. The next mobilization installment is ${money(f.next)}.`,
 `§3. Verified local and minority business participation must reach ${scope}% of signed work orders.`,
 '§4. Subcontractors must be paid within 3 business days after the prime receives funds.',
 '§5. Count a qualifying firm once only when a bank settlement matches its invoice, certification is active at award and payment, and field evidence confirms a commercially useful function.',
 '§6. Hold the installment for unmatched payments, a participation shortfall, or late settlements. Only the funder may sign a release after independent verification.',
 `§7. Reserve ${f.access} community access places.`,
 '§8. Partners must deliver hourly transaction exports, reconcile settlements to bank deposits, and submit corrections as new records.',
 '§9. The funder retains data rights. Partners must support audit, public records review, and standard-format export at exit.',
 '§10. Raw transaction-level API access is included at no extra charge. Partners may not resell or reuse attendee data.',
 '§11. Partners must disclose subcontractors and provide uptime reports and on-site support during the event.',
 '§12. Collect attendee consent at sign-up. The retention period and service levels require written agreement before launch.'
 ].join('\n')
}
const makeTerms=(id,label,key,re,read,display)=>({id,label,key,re,read,display});
const num=m=>Number(m[1].replace(/,/g,''));
const contractFields=[
 makeTerms(1,'Award ceiling','award',/^The authorized award is \$((?:\d{1,3}(?:,\d{3})+|\d+))\.$/i,num,t=>money(t.award)),
 makeTerms(2,'Installment under review','next',/^The next mobilization installment is \$((?:\d{1,3}(?:,\d{3})+|\d+))\.$/i,num,t=>money(t.next)),
 makeTerms(3,'Participation test','share',/^Verified local and minority business participation must reach (\d{1,3})% of (signed work orders|bank-matched payments)\.$/i,m=>({share:+m[1],base:/signed/i.test(m[2])?'orders':'paid'}),t=>t.share+'% of '+(t.base==='orders'?'signed work orders':'bank-matched payments')),
 makeTerms(4,'Prompt-pay window','days',/^Subcontractors must be paid within (\d{1,2}) business days after (the prime receives funds|invoice acceptance)\.$/i,m=>({days:+m[1],clock:/prime/i.test(m[2])?'prime':'invoice'}),t=>t.days+' business days from '+(t.clock==='prime'?'prime receipt':'invoice acceptance')),
 makeTerms(5,'Evidence required to count a dollar','proof',/^Count a qualifying firm once only when a bank settlement matches its invoice, certification is active at award and payment, and field evidence confirms a commercially useful function\.$/i,()=>true,()=> 'Bank match, two certification checks and evidence of work'),
 makeTerms(6,'Funding hold and signatory','holdLate',/^Hold the installment for unmatched payments, a participation shortfall(, or late settlements)?\. (?:Flag late settlements separately\. )?Only the funder may sign a release after independent verification\.$/i,m=>Boolean(m[1]),t=>t.holdLate?'Late pay holds the installment · funder signs':'Late pay creates a finding · funder signs'),
 makeTerms(7,'Community access commitment','access',/^Reserve (\d{1,6}) community access places\.$/i,num,t=>t.access+' places'),
 makeTerms(8,'Partner transaction evidence','feed',/^Partners must deliver hourly transaction exports, reconcile settlements to bank deposits, and submit corrections as new records\.$/i,()=>true,()=> 'Hourly exports, bank reconciliation and versioned corrections'),
 makeTerms(9,'Data rights and audit access','rights',/^The funder retains data rights\. Partners must support audit, public records review, and standard-format export at exit\.$/i,()=>true,()=> 'Funder rights, audit, public records and exit export'),
 makeTerms(10,'Raw data access and reuse','api',/^Raw transaction-level API access is included at no extra charge\. Partners may not resell or reuse attendee data\.$/i,()=>true,()=> 'Included API access and restricted attendee data use'),
 makeTerms(11,'Partner operating commitments','support',/^Partners must disclose subcontractors and provide uptime reports and on-site support during the event\.$/i,()=>true,()=> 'Subcontractor disclosure, uptime reports and event staffing'),
 makeTerms(12,'Consent and open terms','consent',/^Collect attendee consent at sign-up\. The retention period and service levels require written agreement before launch\.$/i,()=>true,()=> 'Consent at sign-up. Confirm retention and service levels before launch.')
];
function parseContract(raw,key){
 const fields={},terms={},issues=[],lines=raw.split(/\r?\n/).map(l=>l.trim()).filter(Boolean),headers={};
 for(const line of lines){
  const h=/^(Event|Agreement|Version):\s*(.+)$/i.exec(line);if(h){const k=h[1].toLowerCase();if(headers[k])issues.push('Multiple '+k+' headers require review.');headers[k]=h[2];continue}
  const c=/^§\s*(\d+)[.:]?\s+(.+)$/.exec(line);if(!c||!contractFields.some(f=>f.id===+c[1])){issues.push('Unmapped text requires review: '+line);continue}
  const id=+c[1];if(fields[id])issues.push('Conflicting or repeated section §'+id+'.');fields[id]=c[2]
 }
 if(headers.event!==demos[key].name||headers.agreement!==demos[key].code+'-AGR')issues.push('Event and agreement headers must match the selected workspace.');
 if(!headers.version||headers.version.length>110)issues.push('Supply one short version identifier.');
 const result=contractFields.map(f=>{
  const quote=fields[f.id]||'',m=f.re.exec(quote);
  if(!m){issues.push('§'+f.id+' '+f.label+' needs a human interpretation.');return {id:f.id,label:f.label,quote,ok:false}}
  const val=f.read(m);if(typeof val==='object')Object.assign(terms,val);else terms[f.key]=val;
  if(f.id===6&&(!terms.holdLate&&!quote.includes('Flag late settlements separately.')||terms.holdLate&&quote.includes('Flag late settlements separately.')))issues.push('§6 contains an unsupported or contradictory late-pay policy.');
  return {id:f.id,label:f.label,quote,ok:true}
 });
 if(terms.share!==undefined&&(terms.share<1||terms.share>100)||terms.days!==undefined&&(terms.days<1||terms.days>30)||terms.access===0)issues.push('Review participation, pay window and community goal ranges.');
 if(!Number.isSafeInteger(terms.award)||!Number.isSafeInteger(terms.next)||terms.next<=0||terms.award<terms.next+demos[key].drawn)issues.push('The award must cover the recorded disbursements and next installment.');
 return {result,terms,issues,version:headers.version||'Unspecified',agreement:headers.agreement||'',raw,at:new Date().toISOString()}
}
function appliedTerms(key){
 const f=demos[key],o=model.events[key];return {...parseContract(agreementText(key),key).terms,...o.contract?.terms,...o.rules}
}
function contractPage(){
 if(!demos[model.active])return panel('Contract workspace','The reader is available on the three seeded event agreements.',`<div class="pad">${available('portfolio')?jump('portfolio','Compare seeded events'):''}</div>`);
 const key=model.active,o=ev(),c=o.contract||{},text=c.text??c.appliedText??agreementText(key),d=c.draft,active=appliedTerms(key),x=finance(key),hasEdit=['review','verifier','funder'].includes(model.role);
 return `<div class="contractTop"><div class="eyebrow">Agreement ${demos[key].code}-AGR</div><h2>${E(o.name)}</h2><p>Active rule set · ${E(c.version||'Base agreement · seeded interpretation')}${o.scenarioOverride?' · scenario rules adjusted in setup':''}</p><div class="controls">${available('packet')?btn('fundDetail','View funding decision',key):''}</div></div>`+
 panel('Read a contract','Load the base agreement or proposed amendment, edit the text, or choose a UTF-8 .txt file. This local reader recognizes the twelve numbered sample clauses and flags unfamiliar wording for review.',
 `<div class="pad noteform"><div class="btns">${btn('contractLoad','Base agreement','base')}${btn('contractLoad','Proposed amendment','amend')}<label class="fileBtn">Choose .txt<input id="contractFile" type="file" accept=".txt,text/plain"></label></div><label>Source agreement text<textarea id="agreementInput" rows="11" maxlength="60000" spellcheck="false">${E(text)}</textarea></label><div class="btns">${btn('contractRead','Read clauses','',false)}${btn('contractExport','Download source text')}</div></div>`)+
 (d?panel('Clause findings',`${d.version} · ${d.result.filter(z=>z.ok).length} of ${contractFields.length} recognized · ${d.issues.length?'Review required':'Ready for verifier review'}`,table(['Section / obligation','Exact source wording','Reader interpretation'],d.result.map((z,i)=>[E('§'+z.id+' · '+z.label),`<q>${E(z.quote||'Section absent')}</q>`,z.ok?E(contractFields[i].display(d.terms)):badge('Manual review','warn')]))+
 `<div class="pad">${d.issues.length?`<strong>Resolve before applying</strong><ul>${d.issues.map(z=>`<li>${E(z)}</li>`).join('')}</ul>`:(()=>{const goal=(d.terms.base==='paid'?x.paid:x.orders)*d.terms.share/100;const proposedTimely=x.rows.filter(v=>v.matched&&days(v[d.terms.clock==='prime'?'prime':'invoice'],v.settled)<=d.terms.days).length;const pass=!directStatus(key)?.blocked&&x.matched===x.count&&x.credit>=goal&&(!d.terms.holdLate||proposedTimely===x.count);const changes=contractFields.filter(f=>f.display(active)!==f.display(d.terms));return `<div class="decision"><b>Effect on this event</b><p>${changes.length?changes.map(f=>E(f.label)+': '+E(f.display(active))+' → '+E(f.display(d.terms))).join('<br>'):'The extracted terms match the active rules.'}</p><p>Required qualifying dollars would be ${money(goal)}. Current evidence supports ${money(x.credit)}, leaving ${money(Math.max(0,goal-x.credit))} to goal.</p><p><b>${money(d.terms.next)} installment</b> · ${pass?'Eligible for funder signature':'Would be on hold'} under these terms.</p></div>${model.role==='verifier'?`<label class="confirm"><input type="checkbox" id="contractConfirm"> I checked the source wording and controlling version for this simulation. Apply it to this event.</label>${btn('contractApply','Apply reviewed terms','',false)}`:hasEdit?btn('contractVerifier','Continue as independent verifier'):''}`})()}</div>`):'')+
 (c.history?.length?panel('Accepted versions','Prior source texts and verifier decisions are retained in this browser.',list(c.history.slice().reverse().map((h,i)=>[h.version,new Date(h.at).toLocaleString()+' · Independent verifier',linkBtn('contractHistory','View accepted text',String(c.history.length-1-i))]))):'')
}
function cp(){return ev().contract??=( {history:[]} )}
function setDraftText(t){
 const c=cp();c.text=t;delete c.draft;save()
}
function wireContract(){
 const input=$('agreementInput');if(!input)return;
 input.oninput=()=>{const stale=Boolean(cp().draft);setDraftText(input.value);if(stale){const p=input.selectionStart;draw();$('agreementInput').focus();$('agreementInput').setSelectionRange(p,p)}};
 $('contractFile').onchange=async e=>{const f=e.target.files[0],key=model.active;if(!f)return;if(f.size>60000||!f.name.toLowerCase().endsWith('.txt')){announce('Choose a .txt file under 60 KB.');return}const text=await f.text();if(key!==model.active||model.view!=='contract')return;setDraftText(text);draw();announce('Source loaded. Select Read clauses.')}
}
function applyContract(){
 if(model.role!=='verifier'||!$('contractConfirm')?.checked){announce('A verifier must confirm the clause review.');return}
 const c=cp(),d=c.draft;if(!d||d.issues.length||c.text!==d.raw)return;
 if(c.appliedText===d.raw&&!ev().scenarioOverride){announce('This version is already active.');return}
 const old=c.version||'Base agreement';if(!c.history?.length)c.history=[{version:'Base agreement · seeded interpretation',at:'2027-04-14T12:00:00Z',raw:agreementText(model.active)}];
 c.history.push({version:d.version,raw:d.raw,at:new Date().toISOString()});Object.assign(c,{version:d.version,terms:{...d.terms},appliedText:d.raw});const {days,share,base,clock,holdLate}=d.terms;ev().rules={days,share,base,clock,holdLate};ev().scenarioOverride=false;s.approved=false;
 ledger('Independent verifier','Contract terms confirmed',`${old} → ${d.version}. Funding decision reopened. Bank and disbursement evidence retained.`);draw();announce('Reviewed terms applied. The funding report has been recalculated.')
}

