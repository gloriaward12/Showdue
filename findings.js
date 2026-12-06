
function findingPreview(){
 if(!samplePage())return '';
 const short=s.candidate==='short',late=s.accepted&&tick(focus)>rules().days,elig=s.candidate&&s.eligibility!=='current';
 if(!short&&!late&&!elig&&!ev().findings?.length)return '';
 const defaults=[...(short?[['amount','Bank amount differs by $250','The full invoice is still awaiting independent bank confirmation.']]:[]),...(late?[['late','Vendor paid outside the proposed window',`Measured ${tick(focus)} business days from the selected starting record. ${rules().holdLate?'The configured gate requires timely settlement.':'The configured gate permits a separate finding.'}`]]:[]),...(elig?[['eligibility','Eligibility evidence is incomplete',s.eligibility==='expired'?'Payment-date certification is expired.':'Independent work receipt is missing.']]:[])];
 const stored=ev().findings||[], items=new Map(defaults.map(([id,title,desc])=>[id,{id,title,desc,state:'Awaiting verifier'}]));stored.forEach(x=>items.set(x.id,x));
 return panel('Findings and exceptions','A human records the disposition. Evidence totals and the mechanical rule result stay visible after review.',list([...items.values()].map(x=>[x.title,`${x.state} · ${x.desc}`,btn('finding','Review finding',x.id)])))
}
function showFinding(id){
 const labels={amount:['Bank amount differs by $250','Check the payment record against the invoice amount.'],late:['Vendor paid outside the proposed window','Review the prime funding and bank-settlement dates.'],eligibility:['Eligibility evidence is incomplete','Inspect the issuer lookup and the independent work receipt.']};
 if(!labels[id])return;
 const f=(ev().findings||[]).find(x=>x.id===id)||{id,title:labels[id][0],desc:labels[id][1],state:'Awaiting verifier',note:''};
 dialog(f.title,`<div class="statusrow">${badge(f.state)}</div><p>${E(f.desc)}</p><p>Reference: INV-A14 and its linked evidence packet. Recording a disposition preserves the rule result and the bank evidence.</p>`+(f.note?`<div class="decision">${E(f.note)}</div>`:'')+(model.role==='verifier'?`<form class="noteform" id="findingForm"><label>Disposition<select id="findingState">${options(['Open finding','Request correction','Closed with documented rationale'].map(x=>[x,x]),f.state)}</select></label><label>Review rationale<textarea required minlength="3" maxlength="700" id="findingNote" rows="3">${E(f.note)}</textarea></label><button class="action">Record verifier decision</button></form>`:btn('findingRole','Review as independent verifier',id)));
 if($('findingForm'))$('findingForm').onsubmit=e=>{e.preventDefault();if(model.role!=='verifier')return;const note=$('findingNote').value.trim();if(note.length<3)return;const state=$('findingState').value;ev().findings=(ev().findings||[]).filter(x=>x.id!==id);ev().findings.push({...f,note,state});ledger('Independent verifier',state+': '+f.title,note);modalClose();render()};
}

