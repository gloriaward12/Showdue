
// Console navigation
const workLabels={portfolio:'Funder report',compare:'Compare events',contract:'Contracts',vendorcase:'Vendor cases',briefing:'Board briefing',standard:'2027 / 2028 scope'};
const consoleState={mode:'board',query:'',tab:'decision',record:'',role:''};
function consoleNavLink(key,label){
 return `<button type="button" data-cmd="jump" data-arg="${E(key)}"${key===model.view?' aria-current="page"':''}>${E(label)}</button>`;
}
function renderConsoleNav(){
 const field=$('quickFind');
 if(consoleState.role!==model.role){field.value='';consoleState.role=model.role}
 const filterNav=()=>{
  const term=field.value.trim().toLowerCase();
  const content=groups.map(([head,ids])=>{
   const matches=ids.filter(k=>available(k)&&[head,pages[k][0],workLabels[k]||''].join(' ').toLowerCase().includes(term));
   return matches.length?`<div class="consoleGroup"><div class="navgroup">${E(head)}</div>${matches.map(k=>consoleNavLink(k,pages[k][0])).join('')}</div>`:'';
  }).join('');
  $('navigation').innerHTML=content||'<p class="navEmpty">No matching workspace.</p>';
 };
 filterNav();field.oninput=filterNav;
 const priority=Object.keys(workLabels).filter(available);
 const keys=priority.length>=3?priority:[...new Set([...priority,...groups.flatMap(g=>g[1]).filter(available)])].slice(0,5);
 $('workspaceTabs').innerHTML=keys.map(k=>consoleNavLink(k,workLabels[k]||pages[k][0])).join('');
}
const boardSteps=[
 {id:'evidence',label:'Evidence needed',empty:'All payment records are matched.'},
 {id:'hold',label:'Review hold',empty:'No other agreement holds.'},
 {id:'ready',label:'Ready for signature',empty:'No installments await signature.'},
 {id:'signed',label:'Signed in demo',empty:'Signed decisions will appear here.'}
];
function boardStage(x){return x.approved?'signed':x.ready?'ready':x.matched<x.count?'evidence':'hold'}
function boardMetrics(rows,t){
 const val=(label,amount,note,cls)=>`<div class="fundMetric ${cls}"><span>${label}</span><strong>${money(amount)}</strong><small>${note}</small></div>`;
 return `<div class="fundMetrics">${val('Next installments',t.next,rows.length+' events under review','total')}${val('Ready for signature',t.eligible,'Agreement tests met','ready')}${val('On hold',t.held,rows.filter(x=>!x.ready).length+' events need review','hold')}${val('Signed in demo',t.signed,'Separate from cash disbursed','signed')}</div>`;
}
function boardContent(){
 const query=consoleState.query.trim().toLowerCase();
 const rows=fundRows().filter(x=>[x.name,x.code,x.lead,boardSteps.find(stage=>stage.id===boardStage(x)).label].some(y=>String(y).toLowerCase().includes(query)));
 if(!rows.length)return '<p class="boardEmpty">No matching events. Clear the filter to see the portfolio.</p>';
 if(consoleState.mode==='table')return table(['Event / packet','Decision stage','Installment','Participation / goal','Matched','Review owner'],rows.map(x=>[linkBtn('fundDetail',x.name,x.key),boardSteps.find(s=>s.id===boardStage(x)).label,money(x.next),pct(x.actual)+' / '+pct(x.share),x.matched+' / '+x.count,E(x.lead)]));
 return `<div class="fundLanes">${boardSteps.map(stage=>{
  const records=rows.filter(x=>boardStage(x)===stage.id);
  return `<section class="fundLane lane-${stage.id}"><header><b>${stage.label}</b><span>${records.length}</span></header><div class="laneBody"><div class="stageTotal">${money(records.reduce((sum,x)=>sum+x.next,0))}</div>${records.map(x=>`<button class="boardCard" data-cmd="fundDetail" data-arg="${x.key}"><small>${E(x.code)} · Installment</small><strong>${E(x.name)}</strong><b>${money(x.next)}</b><span>${pct(x.actual)} participation / ${pct(x.share)} goal</span><span class="tinyTrack" aria-hidden="true"><i style="width:${Math.min(100,x.actual)}%"></i><em style="left:${Math.min(99,x.share)}%"></em></span><span class="cardReason">${E(stage.id==='evidence'?((x.count-x.matched)+' unmatched payment'+(x.count-x.matched===1?'':'s')):x.gaps[0]||(x.approved?'Decision recorded':'All funding tests met'))}</span><span class="cardLink">Open packet <i aria-hidden="true">→</i></span></button>`).join('')||`<p class="emptyLane">${stage.empty}</p>`}</div></section>`;
 }).join('')}</div>`;
}
function fundingBoard(){
 return `<section class="panel stagePanel"><div class="boardTitle"><div><div class="eyebrow">Portfolio · Mobilization</div><h2>Funding board</h2></div><div class="btns">${available('compare')?btn('jump','Compare events','compare',false):''}${available('briefing')?btn('jump','Present to the board','briefing'):''}</div></div><div class="boardFilters"><label>Filter events <input type="search" id="boardSearch" value="${E(consoleState.query)}" placeholder="Event, stage or owner"></label><div class="segmented" aria-label="Portfolio display">${['board','table'].map(m=>`<button type="button" data-cmd="boardMode" data-arg="${m}" aria-pressed="${m===consoleState.mode}">${m==='board'?'Board':'Table'}</button>`).join('')}</div></div><div id="fundBoardData">${boardContent()}</div><div class="boardFoot">Stages follow the current agreement and verified evidence. Only the funder can sign a decision.</div></section><div class="recordLinks">${available('vendorcase')?btn('toCase','Open sample vendor case'):''}${available('contract')?btn('demoAmendment','Try contract amendment'):''}${available('campaign')?jump('campaign','Name & campaign'):''}</div>`;
}
function wireBoard(){
 const field=$('boardSearch');field.oninput=()=>{consoleState.query=field.value;$('fundBoardData').innerHTML=boardContent()};
}
function recordFacts(rows){return `<dl class="recordFacts">${rows.map(([label,value])=>`<div><dt>${E(label)}</dt><dd>${E(value)}</dd></div>`).join('')}</dl>`}
function mountRecordConsole(viewKey){
 const host=$('view'),fund=viewKey==='packet',key=model.active,x=finance(key),caseState=fund?null:directStatus(key);
 const recordId=[key,viewKey,model.role].join('-');
 if(consoleState.record!==recordId){consoleState.record=recordId;consoleState.tab='decision'}
 const panes={decision:[],evidence:[],activity:[]};
 for(const child of [...host.children]){
  const title=child.querySelector('h2')?.textContent||'';
  if(!fund&&(child.classList.contains('stats')||child.classList.contains('contractTop')))continue;
  const group=/activity|history/i.test(title)?'activity':/Milestone evidence|Controlling agreement|Why this installment|Payment terms and evidence/i.test(title)?'evidence':'decision';
  panes[group].push(child);
 }
 if(!panes.activity.length){
  const placeholder=document.createElement('div');
  placeholder.innerHTML=panel('Decision history','Saved installment decisions appear here with the evidence reviewed at the time.',`<p class="pad">No signed decision or recorded hold in this event’s history.</p>`);
  panes.activity.push(placeholder.firstElementChild);
 }
 const facts=fund?[['Event',x.name],['Next installment',money(x.next)],['Award',money(x.award)],['Disbursed to date',money(x.drawn)],['Decision status',x.state],['Review owner',x.lead],['Follow up',x.deadline]]:[['Vendor',vendorInvoice.vendor],['Invoice','CP-104'],['Original invoice',money(vendorInvoice.amount)],['Bank confirmed',money(caseState.paid)],['Outstanding',money(caseState.balance)],['Past due',money(caseState.overdue)],['As of','April 14, 2027']];
 const related=[['contract','Contract reader'],['compare','Compare event goals'],['register','Vendor register'],['audit','Event audit history']].filter(([k])=>available(k));
 const tabs=[['decision',fund?'Decision':'Case review'],['evidence','Evidence'],['activity','Activity']];
 const quote=fund?`${x.matched} of ${x.count} bank records matched. Verified participation is ${pct(x.actual)} against a ${pct(x.share)} goal.`:`${caseState.status}. ${money(caseState.balance)} remains outstanding on the original invoice.`;
 host.innerHTML=`<div class="recordGrid"><aside class="recordSide panel"><div class="rackTitle">${fund?'Funding record':'Vendor record'}</div>${recordFacts(facts)}</aside><section class="recordCenter"><nav class="recordTabs" aria-label="Record sections">${tabs.map(([id,label])=>`<button data-cmd="recordTab" data-arg="${id}" aria-pressed="${id===consoleState.tab}">${label}</button>`).join('')}</nav><div id="recordPane"></div></section><aside class="recordRelated"><div class="panel"><div class="rackTitle">Related records</div><div class="relatedStack"><button data-cmd="recordTab" data-arg="evidence">${fund?'Installment evidence':'Payment evidence'} <span aria-hidden="true">↗</span></button>${related.map(([k,l])=>`<button data-cmd="jump" data-arg="${k}">${l} <span aria-hidden="true">↗</span></button>`).join('')}</div></div><div class="panel recordSummary"><div class="eyebrow">At a glance</div><p>${E(quote)}</p></div></aside></div>`;
 const area=$('recordPane');
 for(const [group,nodes] of Object.entries(panes)){
  const region=document.createElement('div');region.className='recordPage';region.dataset.recordPage=group;region.hidden=group!==consoleState.tab;region.append(...nodes);area.append(region);
 }
}
const consoleHandlers={
 boardMode(mode){
  if(!['board','table'].includes(mode)||model.view!=='portfolio')return;
  consoleState.mode=mode;
  document.querySelectorAll('[data-cmd="boardMode"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.arg===mode)));
  $('fundBoardData').innerHTML=boardContent();
 },
 recordTab(tab){
  if(!['decision','evidence','activity'].includes(tab)||!$('recordPane'))return;
  consoleState.tab=tab;
  document.querySelectorAll('[data-record-page]').forEach(p=>p.hidden=p.dataset.recordPage!==tab);
  const buttons=document.querySelectorAll('.recordTabs [data-cmd="recordTab"]');
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.arg===tab)));
  [...buttons].find(b=>b.dataset.arg===tab)?.focus();
 }
};

