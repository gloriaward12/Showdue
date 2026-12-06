
const nameDirections={
 Showdue:{line:'For the funder and the vendor',copy:'What was promised, what came due, and who got paid? The name gives Kerry his opening question.'},
 Proofbeat:{line:'For the festival audience',copy:'The rhythm of an event, with a record of the payments and community commitments behind it.'},
 'Civic Setlist':{line:'For a public agency',copy:'A recognizable lineup of commitments a city can check across festivals, sports and community events.'}
};
function displayBrand(){return Object.hasOwn(nameDirections,model.previewBrand)?model.previewBrand:'Showdue'}
function nameStudio(){return panel('Try a name on the workspace','Choose a working name to preview it throughout this demo. Record your preference for Cura when you’re ready.',`<div class="nameDeck">${Object.entries(nameDirections).map(([name,v])=>`<article class="nameSample ${name===displayBrand()?'chosen':''}"><span>${E(v.line)}</span><h3>${E(name)}</h3><p>${E(v.copy)}</p><button type="button" class="action secondary" aria-pressed="${name===displayBrand()}" data-cmd="previewName" data-arg="${E(name)}">${name===displayBrand()?'Previewing '+E(name):'Preview '+E(name)}</button></article>`).join('')}</div><div class="pad">${btn('nameNote','Record naming feedback')}${model.brandReview?`<p class="decision">${E(model.brandReview.choice)} · ${E(model.brandReview.note||'Preference recorded')}</p>`:''}</div>`)}
const meetingSteps=['Funding decision','Vendor protection','Pilot decision'];
let meetingSlide=0;
function meetingAmounts(){
 const rows=fundRows(),t=fundTotals(rows);
 return `<div class="briefVisual"><span class="eyebrow">Decision in front of the funder</span><h2>${money(t.eligible)} ready for signature</h2><p>${money(t.held)} is held across ${rows.filter(x=>!x.ready).length} events. ${t.signed?money(t.signed)+' has already been signed in this simulation. ':''}The sample funder ledger records ${money(t.drawn)} disbursed.</p></div>`+
 panel('Which events earned the next installment?','Illustrative April 14, 2027 figures, recalculated from the active demo agreements.',table(['Event','Verified / target','Still needed','Next installment','Decision'],rows.map(x=>[linkBtn('fundDetail',x.name,x.key),`${pct(x.actual)} / ${pct(x.share)}`,money(x.gap),money(x.next),E(x.state)]))+
 `<div class="pad">${btn('jump','Compare the goals','compare',false)}</div>`)
}
function meetingVendor(){
 const x=directStatus('essence'),v=x||{paid:6000,balance:12000,overdue:0,openComplaint:true};
 return `<div class="briefVisual"><span class="eyebrow">Vendor protection</span><h2>Can we show the money reached the vendor?</h2><p>Canopy Letterpress billed $18,000. A signed payment plan establishes a schedule. Each bank receipt establishes how much actually settled.</p></div>`+
 panel('One invoice, three different answers',x?'Current state of the Canopy demo invoice.':'Illustrative checkpoint after the first $6,000 deposit. Load the vendor case to run the scenario.',`<div class="briefFacts">${numberCard('Bank confirmed',money(v.paid),'Verified deposits')}${numberCard('Still owed',money(v.balance),'Outstanding invoice balance')}${numberCard('Past due',money(v.overdue),'Under controlling payment terms')}</div><div class="pad"><p>${v.openComplaint?'The vendor has an open dispute. The sample rider keeps the draw on hold until a verifier reconciles the record.':x?.blocked?'The prior-invoice test holds the draw until the overdue obligation is reconciled.':'The prior-invoice payment test clears. The other funding conditions still apply.'}</p><div class="controls">${btn('toCase','Open the vendor case','',false)}</div></div>`)
}
function meetingPilot(){
 return `<div class="briefVisual"><span class="eyebrow">Committee decision</span><h2>Agree on what the pilot must prove.</h2><p>Confirm one event, one installment and one pay cycle. Name the funder’s signatory, independent verifier and bank-data owner. Ask Cura to replay a completed case before a live funding decision.</p></div>`+
 panel('What would make us ready to go live?','Proposed acceptance criteria for Kerry to confirm with the sponsor.',table(['Test','Evidence to bring back','Proposed owner'],[
 ['Reproduce the decision','Signed contract and amendments, work-order population, bank records and eligibility files. An independent reviewer reproduces the dollar total and gate result.','Verifier + organizer'],
 ['Test a failed case','An unmatched or replayed receipt earns no extra credit. A missed deadline has a recorded owner. A dispute stays open until an independent resolution.','Cura + verifier'],
 ['Prove operating controls','Validate role separation, restricted access, retention, audit history, recovery and the redacted public export in the production environment.','Cura + agency security lead'],
 ['Price the pilot','Confirm source access, transaction volume, costs and staffing. Submit a capped pilot budget, schedule and continuation criteria for approval.','Cura + funder finance lead']
 ]))
}
const audienceQuestions=[
 ['Can a vendor be within terms and still be owed money?','Yes. At the Canopy checkpoint, the signed plan makes the $12,000 balance payable later. The ledger keeps that balance visible and an open dispute has its own funding consequence.','Open the case','vendorcase'],
 ['Can one successful event cover another event’s shortfall?','Each event is measured against its own agreement. The report sums individual shortfalls and shows surplus separately. Compare the bar and target marker for each event.','Compare events','compare'],
 ['Could holding the organizer’s next check make a small vendor wait longer?','Yes. A funding hold flags a risk. Before launch, the funder and counsel should set a cure period, a vendor appeal route and any authorized way to pay undisputed amounts. The app records responsibility and due dates. A responsible payer still has to fund the payment.','Review the vendor case','vendorcase'],
 ['Who decides what counts as local and minority participation?','The sponsor must approve the boundary, eligible certifications, denominator and treatment of joint classifications. The demo awards credit only for eligible, documented work with matching payment evidence. It counts each qualifying dollar once.','Open the comparison','compare'],
 ['What happens when the contract is disputed or amended?','The reader surfaces the source wording. A verifier checks which version controls and accepts it. Confirming changed terms reopens the funding decision and preserves earlier decision receipts.','Open contract reader','contract'],
 ['Who can approve or move public money?','The verifier checks evidence. The funder records the simulated decision. Actual disbursement would require authorized finance personnel and a separate transaction in the funder’s system.','View funder report','portfolio'],
 ['Why build this if we already use grant, ticketing and payment systems?','Keep those partners as systems of record. Cura links the original terms, independent receipts, eligibility checks and event-specific funding decision in a single review. Confirm connector access with each partner.','Review product research','market'],
 ['Does this prove economic return or prevent nonpayment?','The demo verifies a funding condition and exposes an unresolved obligation. Attendance, net economic benefit and vendor recovery require their own evidence. The funding authority and contract determine enforcement.','Review the funding report','portfolio'],
 ['What will it cost, and who pays if an integration slips?','The handoff sets a target for a mid-April 2027 core. Production cost, source access and a delivery commitment remain open. Scope one event, obtain partner quotes and agree on a capped budget and acceptance test.','Review requirements','requirements'],
 ['Can we use real bank records here?','Use fictional records in this browser prototype. Production requires verified source connections, server-enforced access, audit retention and security acceptance. Confirm the owner for each control before using sensitive records.','Review requirements','requirements']
];
function meetingQuestions(){
 return panel('Questions from the room','Select a question to see the answer and the supporting workflow.',`<div class="tests">${audienceQuestions.map(([q,a,cta,page])=>`<details class="testBlock"><summary>${E(q)}</summary><div class="testBody"><p>${E(a)}</p>${!available(page)?'':page==='vendorcase'?btn('toCase',cta):page==='contract'?btn('demoAmendment','See the amendment example'):jump(page,cta)}</div></details>`).join('')}</div>`)+
 panel('Open decisions', 'Capture questions that need a sponsor, verifier or partner response. Export them with the meeting notes.',`<div class="pad btns">${btn('meetingAsk','Capture a question','',false)}${btn('meetingExport','Export meeting notes')}</div>`+(model.meetingNotes?.length?list(model.meetingNotes.map(n=>[n.q,`${n.owner} · ${n.due||'Date to confirm'}`,''])):''))
}
function meetingPage(){
 const slide=Math.max(0,Math.min(meetingSlide,3)),steps=[...meetingSteps,'Audience questions'];
 return `<div class="reportTools"><span>Committee walkthrough</span><a class="action secondary" href="Showdue_Presenter_Card.pdf" download="Presenter_card.pdf">Download presenter card</a></div><div class="meetingTabs" aria-label="Briefing sections">${steps.map((n,i)=>`<button aria-pressed="${i===slide}" data-cmd="briefStep" data-arg="${i}">${E(n)}</button>`).join('')}</div>`+[meetingAmounts,meetingVendor,meetingPilot,meetingQuestions][slide]()+`<div class="meetingFoot">${slide>0?btn('briefStep','Previous',String(slide-1)):jump('portfolio','Funder report')}${slide<3?btn('briefStep',steps[slide+1],String(slide+1),false):btn('meetingExport','Export meeting notes')}</div>`
}
function captureMeetingQuestion(){
 if(!available('briefing'))return;dialog('Capture a question',`<form class="noteform" id="meetingForm"><label>Question or decision<textarea rows="3" maxlength="1200" id="meetingQ" required></textarea></label><label>Proposed owner<input id="meetingOwner" maxlength="100" required></label><label>Follow-up date (optional)<input id="meetingDue" type="date"></label><button class="action">Save to meeting notes</button></form>`);
 $('meetingForm').onsubmit=e=>{e.preventDefault();const q=$('meetingQ').value.trim(),owner=$('meetingOwner').value.trim();if(!q||!owner)return;(model.meetingNotes??=[]).push({q,owner,due:$('meetingDue').value});modalClose();draw();announce('Question saved to meeting notes.')}
}
function meetingExport(){
 if(!available('briefing'))return;const rows=fundRows(),t=fundTotals(rows);
 const lines=[`${displayBrand()} | Funder briefing`,'Fictional April 14, 2027 review snapshot',`${money(t.eligible)} ready for signature · ${money(t.held)} on hold · ${money(t.signed)} signed in demo`,'',...rows.map(x=>`${x.name} — ${pct(x.actual)} verified / ${pct(x.share)} participation goal. ${money(x.gap)} short. ${money(x.next)} installment · ${x.state}.`),'','Proposed next decision','Confirm the pilot event, installment, approved budget, source owners, reviewer and signatory.','', 'Audience questions',...audienceQuestions.map(([q,a])=>q+'\n'+a),'','Follow-up',...(model.meetingNotes?.length?model.meetingNotes.map(n=>n.q+' | '+n.owner+' | '+(n.due||'Date to confirm')):['No additional questions recorded.'])];
 downloadFile(displayBrand().replaceAll(' ','_')+'_Board_Briefing.txt',lines.join('\n'))
}
const meetingHandlers={briefStep:s=>{if(!available('briefing')||!['0','1','2','3'].includes(s))return;meetingSlide=Number(s);move('briefing')},meetingAsk:captureMeetingQuestion,meetingExport,previewName:n=>{if(!available('campaign')||!Object.hasOwn(nameDirections,n))return;model.previewBrand=n;draw();announce(n+' is now previewed in the workspace.')}};

