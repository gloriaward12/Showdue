
const fundHandlers={
 fundDetail:key=>{if(!demos[key]||!available('packet'))return;model.active=key;s=ev().core;filters={};move('packet')},
 fundRole:key=>{if(demos[key]&&model.active===key)roll('funder','packet')},
 fundVendor:packet,csvFinance:demoCSV,printFinance:()=>window.print(),
 contractLoad:v=>{if(!demos[model.active])return;setDraftText(agreementText(model.active,v==='amend'));draw();announce('Example loaded. Select Read clauses.')},
 contractRead:()=>{if(!demos[model.active])return;const c=cp();c.text=$('agreementInput').value;c.draft=parseContract(c.text,model.active);ledger('Local clause reader','Contract read',c.draft.version+' · '+c.draft.issues.length+' review flags.');draw();document.querySelector('#view q')?.closest('.panel')?.scrollIntoView({block:'start'});announce('Clause findings are ready.')},
 contractApply:applyContract,contractExport:()=>downloadFile(demos[model.active].code+'_agreement.txt',$('agreementInput').value),
 contractHistory:i=>{const h=cp().history?.[+i];if(h)dialog('Accepted source · '+h.version,`<pre>${E(h.raw)}</pre>`)},
 contractVerifier:()=>roll('verifier','contract')
};
function fundHome(){return `<div class="quickLaunch">${available('compare')?tile('compare','Compare events','Compare participation, payment and community access goals across two or three events.'):''}${available('contract')?tile('contract','Read the agreement','Trace a participation target, payment deadline or funding hold to its clause.'):''}</div>`}
function secondaryScreen(k){
 const x=finance(model.active),r=rules(),transactions=()=>table(['Vendor','Prime received','Bank settlement','Elapsed','Evidence'],x.rows.map(v=>[E(v.name),dateLabel(v.prime),dateLabel(v.settled),days(v[r.clock==='prime'?'prime':'invoice'],v.settled)+' business days',linkBtn('fundVendor','Open source packet',x.key+'|'+v.id)]));
 if(k==='overview'||k==='desk'||k==='register')return financeDetail(x.key);
 if(k==='pay')return panel('Subcontractor payments',`${x.timely} of ${x.matched} settled within ${r.days} business days of ${r.clock==='prime'?'prime receipt':'invoice acceptance'}.`,transactions());
 if(k==='cert'||k==='part')return panel('Participation evidence',`${money(x.credit)} of ${money(x.base)} verified against a ${x.share}% goal.`,table(['Firm','Claim','Payment certification','Verified credit','Source'],x.rows.map(v=>[E(v.name),v.claim?'Local and minority':'No qualifying claim',v.claim?v.cert==='expired'?'Expired':'Current':'—',money(v.credit),linkBtn('fundVendor','Inspect',x.key+'|'+v.id)])));
 if(k==='community')return panel('Community access reservations','April funding snapshot. Reservation counts come from a fictional allocation register.',list([['Community access places',`${x.delivered} of ${x.access} reserved · ${Math.max(0,x.access-x.delivered)} still to reserve.`,''],['Source',`ACCESS-${x.code} · current allocation register`,''],['Attendance','Requires separate admission evidence.','']]));
 if(k==='agents')return panel('Contract review','Read the event agreement and route interpreted obligations to a verifier.',`<div class="pad">${jump('contract','Read event contract')}</div>`);
 if(k==='partners')return panel('Source records for this event','Each bank and eligibility record belongs to an event-specific vendor packet.',transactions());
 if(k==='impact'||k==='pass')return panel('Awaiting event-day records','The April portfolio snapshot covers mobilization. Visitor-spend and Event Pass rehearsal records are available in the Lantern 2027 workspace.',list([['Verified vendor payments',money(x.paid),''],['Visitor return','Estimate pending attendance, origin and spend inputs.','']]));
 return null
}

