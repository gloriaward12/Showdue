
const compareMeasures={
 participation:'Local and minority participation',
 prompt:'On-time vendor pay',
 access:'Community access',
 evidence:'Payment verification'
};
const compareGroups=[
 ['all','All three events',['essence','youth','arts']],
 ['essence-youth','Essence + Peachtree',['essence','youth']],
 ['essence-arts','Essence + Westside',['essence','arts']],
 ['youth-arts','Peachtree + Westside',['youth','arts']]
];
function goalResult(x,measure){
 const r=model.events[x.key].rules;
 if(measure==='prompt'){
  const late=x.matched-x.timely,pending=x.count-x.matched;
  const detail=[late?`${late} late`:'',pending?`${pending} awaiting proof`:''].filter(Boolean).join(' · ');
  return {actual:x.timely,target:x.count,scale:x.count,value:`${x.timely} of ${x.count}`,goal:`All ${x.count} within ${r.days} business days`,change:detail||'All settlements on time',state:late?'Below goal':pending?'Awaiting proof':'Met goal',met:!late&&!pending,
   basis:`Clock starts at ${r.clock==='prime'?'prime receipt of funds':'invoice acceptance'}. ${x.matched} of ${x.count} settlements verified.`,why:late?`At least one verified payment exceeded the ${r.days}-day window.`:pending?'A bank record is needed before the remaining payment can be scored.':'Each verified bank date fell inside the payment window.'}
 }
 if(measure==='access'){
  const gap=x.delivered-x.access;return {actual:x.delivered,target:x.access,scale:Math.max(x.access,x.delivered),value:`${x.delivered} places`,goal:`${x.access} reserved places`,change:gap===0?'All places reserved':`${Math.abs(gap)} places ${gap<0?'still to reserve':'above goal'}`,met:gap>=0,state:gap<0?'Below goal':gap>0?'Above goal':'Met goal',basis:'Confirmed reservations in the demo allocation register.',why:'Reservations measure access commitments. Attendance requires admission evidence.'}
 }
 if(measure==='evidence'){
  const gap=x.orders-x.paid;return {actual:x.paid,target:x.orders,scale:x.orders,value:money(x.paid),goal:money(x.orders)+' backed by bank records',change:gap?money(gap)+' awaiting proof':'All work orders matched',met:gap===0,state:gap?'Awaiting proof':'Met goal',basis:`${x.matched} of ${x.count} work orders have matching settlements.`,why:'This test covers current mobilization work orders. Prior vendor balances have a separate funding test.'}
 }
 const diff=x.credit-x.target,points=x.actual-x.share,base=r.base==='paid'?'bank-matched payments':'signed work orders';
 return {actual:x.actual,target:x.share,scale:100,value:pct(x.actual),goal:pct(x.share)+' of '+base,change:Math.abs(diff)<0.005?'Exactly at goal':`${money(Math.abs(diff))} ${diff<0?'short':'above goal'}`,met:diff>=0,state:diff<0?'Below goal':diff>0?'Above goal':'Met goal',basis:`${money(x.credit)} verified on ${money(x.base)} of ${base}.`,why:Math.abs(points)<0.0001?'Verified participation equals the active contractual target.':`${Number(Math.abs(points).toFixed(1))} percentage point${Math.abs(points)===1?'':'s'} ${points<0?'below':'above'} the active target.`}
}
function comparisonPage(){
 const pref=model.comparison||{},measure=Object.hasOwn(compareMeasures,pref.measure)?pref.measure:'participation',group=compareGroups.find(g=>g[0]===pref.group)||compareGroups[0];
 const rows=fundRows().filter(x=>group[2].includes(x.key)),goals=rows.map(x=>goalResult(x,measure)),met=goals.filter(g=>g.met).length;
 const shortfall=rows.reduce((n,x)=>n+x.gap,0),brief=measure==='participation'?`The selected events have a combined shortfall of ${money(shortfall)}. Each event must cover its own gap.`:measure==='prompt'?'An unmatched settlement stays open until its payment date is verified.':measure==='access'?'The comparison uses reserved places in each agreement.':'The comparison uses matched bank settlements and signed work-order amounts.';
 const controls=`<div class="compareControls"><label for="compareGroup">Events<select id="compareGroup">${options(compareGroups.map(([key,label])=>[key,label]),group[0])}</select></label><label for="compareMeasure">Goal<select id="compareMeasure">${options(Object.entries(compareMeasures),measure)}</select></label></div>`;
 const cards=rows.map((x,i)=>{const g=goals[i],scale=g.scale||1,bar=Math.max(0,Math.min(100,100*g.actual/scale)),mark=Math.max(0,Math.min(100,100*g.target/scale));return `<article class="goalCard">
 <div class="goalName"><h3>${E(x.name)}</h3>${badge(g.state,g.met?'ok':'warn')}</div>
 <div class="goalValue">${E(g.value)}</div><p class="goalTarget">Target <b>${E(g.goal)}</b></p>
 <div class="goalTrack" aria-hidden="true"><span style="width:${bar}%"></span><i style="left:${mark}%"></i></div>
 <p class="goalGap">${E(g.change)}</p><p class="goalBasis">${E(g.basis)}</p><p class="goalBasis">${E(g.why)}</p>
 <div class="goalFoot"><span>${money(x.next)} installment · ${E(x.state)}</span>${measure==='access'?`<details class="reservationSource"><summary>Inspect reservation evidence</summary><p>Sample register ACCESS-${x.code} records ${x.delivered} reserved places. Section 7 of ${x.code}-AGR specifies ${x.access} places under ${E(model.events[x.key].contract?.version||'the base agreement')}.</p></details>`:btn('fundDetail','Open '+x.name+' evidence',x.key)}</div></article>`}).join('');
 const matrix=Object.entries(compareMeasures).map(([key,label])=>[E(label),...rows.map(x=>{const g=goalResult(x,key);return `<b>${E(g.value)}</b><br><span class="goalMatrixNote">Target ${E(g.goal)}</span><br>${E(g.state)}`})]);
 return `${controls}<section class="goalSummary"><span>${E(compareMeasures[measure])} · April 14, 2027 demo</span><h2>${met} of ${rows.length} events confirmed at goal</h2><p>${measure==='participation'&&shortfall===0?'All selected events reached their individual participation targets.':E(brief)}</p></section><div class="goalCards" style="--events:${rows.length}">${cards}</div>`+
 panel('All goals at a glance','Actual results and active targets for the selected events. The funding decision also takes account of open vendor obligations.',table(['Measure',...rows.map(x=>x.name)],matrix))+`<div class="btns">${jump('portfolio','Back to funder report')}</div>`
}
function bindComparison(){
 const group=$('compareGroup'),measure=$('compareMeasure');
 const update=e=>{const id=e.target.id;model.comparison={group:group.value,measure:measure.value};draw();$(id).focus()};
 group.onchange=update;measure.onchange=update
}

