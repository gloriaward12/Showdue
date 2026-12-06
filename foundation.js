const vendors=[
 {id:'A14',name:'Juniper Print Co.',work:'Wayfinding and printed programs',amount:12000,qual:true,start:'2027-04-08',settled:'2027-04-12',cert:'DEMO-CERT-114'},
 {id:'B21',name:'Southline Stagecraft',work:'Stage assembly crew',amount:30000,qual:true,start:'2027-04-07',settled:'2027-04-09',cert:'DEMO-CERT-121'},
 {id:'C32',name:'Northline Audio',work:'Audio equipment rental',amount:38000,qual:false,start:'2027-04-06',settled:'2027-04-09'},
 {id:'D45',name:'Pavilion Site Services',work:'Site and sanitation services',amount:20000,qual:false,start:'2027-04-05',settled:'2027-04-08'}];
const eventId='ATL-PILOT-01', focus=vendors[0], money=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const dateLabel=v=>new Date(v+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
function days(start,end){let n=0;const d=new Date(start+'T00:00:00Z'),stop=new Date(end+'T00:00:00Z');while(d<stop){d.setUTCDate(d.getUTCDate()+1);const dow=d.getUTCDay();if(dow!==0&&dow!==6)n++}return n}
function newState(){return {tab:'desk',role:'verifier',candidate:null,eligibility:'current',accepted:false,approved:false,events:[{actor:'Demo setup',title:'Milestone opened for review',text:'Four signed work orders total $100,000. Three bank records are matched. Juniper’s invoice awaits independent payment proof.'}]}}
let s=newState(),noticeTimer;
const $=id=>document.getElementById(id);
const proof=v=>v.id!==focus.id||s.accepted;
function qualified(v){
  return v.qual && (v.id!==focus.id || s.eligibility==='current');
}
function status(){return s.approved?'Approved in demo':ready()?'Ready for sign-off':'On hold'}
function badge(label,type=''){return '<span class="tag '+type+'">'+label+'</span>'}
function action(id,title,secondary=false,disabled=false){return '<button class="action '+(secondary?'secondary':'')+'" id="'+id+'" '+(disabled?'disabled':'')+'>'+title+'</button>'}
function bind(id,fn){const n=$(id);if(n)n.onclick=fn}
function announce(text){$('live').textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('live').textContent='',3900)}
function register(){return '<section class="panel section"><div class="pad"><h2>Vendor evidence</h2><p class="sub">Open a vendor to inspect the records behind each total.</p></div><div class="tablewrap"><table class="table"><thead><tr><th>Vendor</th><th>Bank evidence</th><th class="num">Work order</th><th class="num">Participation credit</th></tr></thead><tbody>'+vendors.map(v=>'<tr><td><button class="rowbtn" data-id="'+v.id+'">'+v.name+'</button></td><td>'+badge(proof(v)?'Matched':s.candidate==='short'?'Amount mismatch':'In review',proof(v)?'ok':'warn')+'</td><td class="num">'+money(v.amount)+'</td><td class="num">'+money(proof(v)&&qualified(v)?v.amount:0)+'</td></tr>').join('')+'</tbody></table></div>'+appendix()+'</section>'}
function metric(title,val,note,percent){return '<button class="kpi" data-jump="register"><span>'+title+'</span><strong>'+val+'</strong><small>'+note+'</small><span class="thin"><i style="width:'+percent+'%"></i></span></button>'}
function dialog(title,html){$('modalTitle').textContent=title;$('detail').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
function source(title,fields,open=false){return '<details class="source" '+(open?'open':'')+'><summary>'+title+'</summary><dl>'+Object.entries(fields).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl></details>'}
function bank(kind){
  const records={
    short:{id:'BANK-A14-01',amount:11750,date:'2027-04-12'},
    exact:{id:'BANK-A14-02',amount:12000,date:'2027-04-12'},
    late:{id:'BANK-A14-03',amount:12000,date:'2027-04-14'}
  };
  return {...records[kind], event:eventId, vendor:focus.id, invoice:'INV-A14'};
}
const evidenceNames={
  current:'Current certification + field receipt',
  expired:'Expired certification + field receipt',
  missing:'Current certification + missing field receipt'
};
function caseOutcome(){
  const t=totals();
  const credited=qualified(focus)?'Juniper qualifies for $12,000 in participation credit.':
    s.eligibility==='expired'?'The certification expired before the work date. Juniper earns no participation credit.':
    'The work receipt is missing. Juniper earns no participation credit.';
  const elapsed=tick(focus);
  return 'Bank payment verified. '+credited+' Settlement took '+elapsed+' business days. '+(ready()?'The milestone is ready for funder sign-off.':'The milestone remains on hold at '+t.share+'% participation and '+t.timely+' of 4 payments on time.');
}
function eligibilitySource(v){
  const mode=v.id===focus.id?s.eligibility:'current';
  return source('Eligibility and work performed',{
    'Directory extract':v.cert||'No qualifying certification claimed',
    'Local eligibility':v.qual?'Within demo Atlanta boundary':'Outside qualifying pool',
    'Work date':dateLabel(v.start),
    'Award-date check':v.qual?'Active on Mar 15, 2027':'No claim',
    'Payment-event recheck':v.qual?(mode==='expired'?'Expired Mar 31, 2027':'Active through Dec 31, 2027'):'No claim',
    'Work receipt':mode==='missing'?'Awaiting independent field receipt':'FIELD-'+v.id+' · verifier observed '+v.work.toLowerCase(),
    'Eligibility for credit':qualified(v)?'Eligible after payment verification':!v.qual?'Outside the qualifying pool':mode==='expired'?'Withheld · certification expired':'Withheld · proof of work missing'
  },v.id===focus.id&&mode!=='current');
}
function isMatch(b){return b.event===eventId&&b.vendor===focus.id&&b.invoice==='INV-A14'&&b.amount===focus.amount}
function vendorDetail(v){const isCase=v.id===focus.id,b=isCase&&s.candidate?bank(s.candidate):{id:'BANK-'+v.id,event:eventId,vendor:v.id,invoice:'INV-'+v.id,amount:v.amount,date:v.settled};let html='<div class="spread"><span class="metadata">'+eventId+' / '+v.id+'</span>'+badge(proof(v)?'Bank matched':'Open review',proof(v)?'ok':'warn')+'</div><p>'+v.work+' · '+money(v.amount)+'</p><h3 class="minihead">Source records</h3>'+source('Signed work order · WO-'+v.id,{'Issuer':'Event contracts desk · e-sign extract','Contracted vendor':v.name,'Service':v.work,'Agreed amount':money(v.amount),'Agreement status':'Executed'})+source('Accepted invoice · INV-'+v.id,{'Origin':'Vendor invoice and event acceptance record','Accepted':dateLabel(v.start),'Amount':money(v.amount),'Linked work order':'WO-'+v.id})+source('Prime funding receipt · PRIME-'+v.id,{'Bank-issued receipt':'PRIME-'+v.id,'Prime funded':dateLabel(primeDates[v.id]),'Pay-clock starting basis':rules().clock==='prime'?'Prime receipt of funds':'Invoice acceptance'})+eligibilitySource(v)+((proof(v)||(isCase&&s.candidate))?source('Bank settlement · '+b.id,{'Issuer':'Simulated bank export','Event / vendor':b.event+' / '+b.vendor,'Invoice reference':b.invoice,'Posted amount':money(b.amount),'Settled':dateLabel(b.date),'Amount variance':money(b.amount-v.amount),'Prompt-pay result':proof(v)?days(clockStart(v),b.date)+' business days · '+(days(clockStart(v),b.date)<=rules().days?'within window':'late'):'Pending an accepted match'},isCase):'<div class="source"><strong>Bank settlement</strong><p>No independent payment record is attached.</p></div>');
if(isCase&&!s.accepted && s.role==='verifier'){
  html+='<div class="match"><label for="fixture">Sample bank record</label><select id="fixture"><option value="exact">Apr 12 payment · $12,000</option><option value="short">Short payment · $11,750</option><option value="late">Apr 14 payment · $12,000</option></select><label for="eligibility" style="margin-top:12px">Sample eligibility file</label><select id="eligibility">'+Object.entries(evidenceNames).map(([k,label])=>'<option value="'+k+'">'+label+'</option>').join('')+'</select><div class="controls">'+action('attach','Load sample evidence',true)+'</div>';
  const outcome=!s.candidate?'Choose the records to test, then load the sample evidence.':
    !isMatch(b)?'The bank record is $250 short. This sample requires a full match. Payment credit is on hold.':
    'The event, vendor, invoice and amount match. Payment took '+days(clockStart(v),b.date)+' business days. '+(qualified(v)?'Eligibility evidence is complete.':'Eligibility is on hold. You can still verify that payment was received.');
  html+='<p>'+outcome+'</p>'+action('accept','Accept bank match',false,!s.candidate||!isMatch(b))+'</div>';
}else if(isCase&&!s.accepted){html+='<p class="policy">The independent verifier reviews the invoice and reconciles the bank evidence.</p>'}
else if(isCase){html+='<p class="policy">'+caseOutcome()+'</p>'}
dialog(v.name,html);
if(!isCase || s.accepted || s.role!=='verifier')return;
$('fixture').value=s.candidate||'exact';
$('eligibility').value=s.eligibility;
function selectionsLoaded(){return s.candidate===$('fixture').value && s.eligibility===$('eligibility').value}
function updateAccept(){ $('accept').disabled=!selectionsLoaded()||!s.candidate||!isMatch(bank(s.candidate)); }
$('fixture').onchange=updateAccept;$('eligibility').onchange=updateAccept;
bind('attach',()=>{
  if(s.role!=='verifier'||s.accepted)return;
  if(selectionsLoaded()){announce('These sample records are already loaded.');return}
  s.candidate=$('fixture').value;s.eligibility=$('eligibility').value;
  const entry=bank(s.candidate);
  log('Independent verifier','Source records compared',entry.id+' compared with INV-A14. '+evidenceNames[s.eligibility]+'. '+(isMatch(entry)?'The full amount matches.':'The $250 difference keeps the invoice open.'));
  render();vendorDetail(v);
});
bind('accept',()=>{
  if(s.role!=='verifier'||s.accepted||!s.candidate||!selectionsLoaded()||!isMatch(bank(s.candidate)))return;
  s.accepted=true;
  log('Independent verifier','Juniper bank match accepted',bank(s.candidate).id+' supports INV-A14. '+caseOutcome());
  $('modal').close();render();announce(ready()?'Match accepted. Ready for funder sign-off.':'Payment verified. The milestone remains on hold.');
});
}


function ready(){return gatePass()}
function totals(){return counts()}
function appendix(){return assumptionBlock()}
function render(){draw()}
function log(actor,title,text){ledger(actor,title,text)}

