// Citywide reporting standard: local review scenario based on the December 14 mayoral brief.
// All transaction values and source references are fictional. Proposed policy terms are configurable
// in production only after the controlling agreement and City decisions are confirmed.
const citywideRequirements=[
 ['M01','Mayor brief · V1','Citywide applicability and governance','standard','Review scenario','Compare events using combined public funding and in-kind value. Set a proposed threshold; keep the five City decisions pending.','Mayor: endorse, name data lead, choose policy vehicle, approve threshold and public summary.'],
 ['M02','Mayor brief · V1','Vendor Resolution Desk and 10-business-day clock','cityClaims','Working sample','File a prior-festival claim, verify it, record organizer-funded payment, separately track mediation and timeliness.','Essence/AFCRA: confirm claim scope, source of funds, holiday calendar and verifier.'],
 ['M03','Mayor brief · V1','LOI first installment and subsequent release gates','cityClaims','Working sample','First installment requires signed LOI and two commitments; later installments require verified milestones, paid confirmed claims and mediation holdback; two distinct approvals.','AFCRA: confirm controlling agreement, approvers, holdback rule and release authority.'],
 ['M04','Mayor brief · V1','Certified local and minority spend on paid dollars','cityV1','Working sample','Reconcile paid dollars; check location in 20-county region, certification and proof of actual work; count combined categories once.','Office of Contract Compliance: confirm eligibility, denominator and annual target (anticipated 35%).'],
 ['M05','Mayor brief · V1','Producer and City readiness dashboard','cityV1','Working sample','Review all City service categories, agency owners, deadlines and issue-response tracking.','City data lead and Showcase Atlanta: connect agency feeds and confirm escalation owners.'],
 ['M06','Mayor brief · V1','Vendor pool, milestones, ticketing and funding data','cityV1','Working sample','Inspect screened vendor pool, readiness calendar, local hiring, attendance, artist paid confirmations and funding certification; see required source cadence.','Producer: identify technical contact and authorize the existing source systems.'],
 ['M07','Mayor brief · V1','Historical backfill, privacy and traceability','cityV1','Review scenario','Review backfill status from LOI and 2026 records; keep bank/contracts verifier-only and confirm source account coverage.','AFCRA/City counsel: confirm data access, retention and public-record rules.'],
 ['M08','Mayor brief · V2','ACVB-verified hotel room blocks','cityV2','Working sample','Compare contracted room nights, pickup and pace. Independent verifier confirms ACVB source.','ACVB: nominate housing provider and confirm reporting cadence.'],
 ['M09','Mayor brief · V2','Net new visitor spending and City tax receipts','cityV2','Working sample','Distinguish nonlocal verified spend from City receipts; exclude state fee and non-City shares; reconcile source references and avoid overlap.','City Finance: confirm tax allocations, rates, data rights and methodology.'],
 ['M10','Mayor brief · V2','Civic impact and visitor rewards','cityV2','Working sample','Track hiring, creatives and used community tickets. Test an eligible purchase, duplicate, refund and reward redemption.','Producer/City: confirm participating local merchants, rewards terms and partner settlement.'],
 ['M11','Mayor brief · V1/V2','Annual public dashboard','cityAnnual','Working sample','Inspect only aggregate counts, paid-dollar share, milestones and verified impact. No claim names or underlying bank records.','Mayor and counsel: approve annual publication and disclosure thresholds.']
];
Object.assign(pages,{
 standard:['Citywide standard','Review the minimum scope for 2027 and 2028, proposed policy and decisions.'],
 cityClaims:['Claims & installment gates','Version 1 · Rehearse vendor protection and the two-approver funding process.'],
 cityV1:['2027 delivery dashboard','Version 1 · Paid participation, City readiness, evidence and reporting cadence.'],
 cityV2:['2028 return & rewards','Version 2 · ACVB room block pickup, City receipts, civic benefits and rewards.'],
 cityAnnual:['Annual summary','Aggregate reporting preview for authorized publication.']
});
groups.splice(1,0,['Citywide standard',['standard','cityClaims','cityV1','cityV2','cityAnnual']]);
for(const role of ['review','funder','city','verifier','organizer']) rights[role].push('standard','cityClaims','cityV1','cityV2','cityAnnual');
rights.vendor.push('cityClaims');
rights.agency.push('cityV1');
rights.public.push('cityAnnual');
reqRows.push(...citywideRequirements);

const citywideDate='2027-04-14';
const citywideOps=[
 ['Special event permits','City permitting','2027-05-14','In review',18000],
 ['Police / public safety','Police','2027-06-04','Plan received',95000],
 ['Pedestrian safety','Transportation','2027-06-04','In review',22000],
 ['Road closures / traffic','Transportation','2027-06-11','Draft',26000],
 ['MARTA service','MARTA','2027-06-11','Plan received',18000],
 ['Rideshare / shuttle zones','Transportation','2027-06-11','Draft',12000],
 ['Fire / EMS staging','Fire and EMS','2027-06-18','Plan received',32000],
 ['Sanitation','Public Works','2027-06-18','Draft',24000],
 ['Public venues / waivers','City facilities','2027-06-18','In review',15000]
];
const citywideFeeds=[
 ['Vendor contracts / changes','Producer contracts','On signing / change','Contract summary or verifier-held source'],
 ['Certifications and locations','City / Fulton certification lists','At onboarding / recheck','REG-2027 sample'],
 ['Vendor invoices and payments','Designated account / accounting','Weekly; daily festival month','Bank confirmation to verifier'],
 ['Local hiring','Payroll / staffing summary','Monthly; weekly festival month','HIRE-2027 sample'],
 ['Milestone evidence','Venue, permits, booking confirmations','As completed','No artist fees'],
 ['Artist paid confirmation','Producer payment confirmation','Within 30 days after event','Paid-in-full only'],
 ['Funding certification','Producer finance','Quarterly','Coverage yes/no; no sponsor amounts'],
 ['Ticket sales / entry scans','Ticket / wristband systems','Daily; live during event','Paid, complimentary, community used'],
 ['Audited ticket settlement','Producer audited accounting','Within 90 days after event','Net profit and community funds'],
 ['Historical vendor records','2026 records plus LOI-era records','At connection; then ongoing','Account list covers entire backfill period']
];
const citywidePayments=[
 {id:'P-101',name:'Oak Print',invoice:30000,paid:30000,inRegion:true,cert:true,work:true,bank:true,accepted:'2027-03-19',settled:'2027-03-30'},
 {id:'P-102',name:'Juniper Foods',invoice:23000,paid:23000,inRegion:true,cert:true,work:true,bank:true,accepted:'2027-03-25',settled:'2027-04-08'},
 {id:'P-103',name:'Metro Sound',invoice:97000,paid:97000,inRegion:false,cert:false,work:true,bank:true,accepted:'2027-03-01',settled:'2027-04-07'},
 {id:'P-104',name:'Pine Stage',invoice:18000,paid:0,inRegion:true,cert:true,work:true,bank:false,accepted:'2027-04-02',settled:null}
];
function newCitywide(){
 const isLantern=model.active==='essence';
 const existingAward=demos[model.active]?.award||0;
 return {threshold:250000,annualFunding:isLantern?3000000:existingAward,cityFunding:0,
   ops:citywideOps.map(([name,owner,due,status,value])=>({name,owner,due,status,value:isLantern?value:0,issues:[]})),
   claims:[],installmentPlan:isLantern?[1000000,1000000,1000000]:[],loi:false,commitments:false,loiVerified:false,verifiedMilestone:false,installment:1,approvals:{},decisions:[],
   payments:isLantern?citywidePayments.map(p=>({...p})):[],impactVerified:false,hotelVerified:false,
   hotel:isLantern?[{name:'Hotel A',contracted:1200,picked:780,pace:900,source:'ACVB-001'},{name:'Hotel B',contracted:800,picked:620,pace:600,source:'ACVB-002'}]:[],
   spend:isLantern?[{name:'Visitor lodging',amount:22400,source:'HSG-01'},{name:'Non-lodging visitor purchases, net of refunds',amount:72000,source:'POS-ORIGIN-01'}]:[],
   taxes:isLantern?[{name:'Hotel-motel (City portion)',amount:1792,source:'FIN-HTL-01'},{name:'Rental car excise',amount:350,source:'FIN-CAR-01'},{name:'Sales: MOST, MARTA and TSPLOST City shares',amount:2160,source:'FIN-SAL-01'},{name:'Alcohol excise',amount:200,source:'FIN-ALC-01'}]:[],
   deliveryVerified:false,rewards:[],audit:[]};
}
function citywide(){return ev().citywide??(ev().citywide=newCitywide())}
function cityAudit(title,detail){
 const c=citywide();c.audit.push({actor:roles[model.role],title,detail,at:new Date().toISOString()});
 ledger(roles[model.role],title,detail);
}
function cityChange(title,detail){
 // Pending approvals describe a particular financial/evidence snapshot.
 citywide().approvals={};cityAudit(title,detail);render();
}
function cityCalendarDays(start,end){const a=Date.parse(start+'T00:00:00Z'),b=Date.parse(end+'T00:00:00Z');return Math.max(0,Math.round((b-a)/86400000));}
function cityPaymentStats(c){
 const verified=c.payments.filter(p=>p.bank&&p.paid>0);
 const total=verified.reduce((n,p)=>n+p.paid,0);
 const qualifying=verified.filter(p=>p.inRegion&&p.cert&&p.work).reduce((n,p)=>n+p.paid,0);
 const onTime=verified.filter(p=>cityCalendarDays(p.accepted,p.settled)<=30).length;
 return {total,qualifying,share:total?qualifying/total*100:0,onTime,count:verified.length};
}
function cityBusinessDue(confirmed,limit){
 const stop=new Date(confirmed+'T00:00:00Z');let count=0;
 while(count<limit){stop.setUTCDate(stop.getUTCDate()+1);if(![0,6].includes(stop.getUTCDay()))count++;}
 return stop.toISOString().slice(0,10);
}
function claimDue(confirmed){return cityBusinessDue(confirmed,10)}
function cityClaimStatus(claim){
 if(claim.status==='Paid')return days(claim.confirmed,claim.settled)>10?'Paid late':'Paid';
 if(claim.status!=='Confirmed')return claim.status;
 return days(claim.confirmed,citywideDate)>10?'Confirmed · overdue':'Confirmed · payment due';
}
function cityGate(c){
 const confirmedOpen=c.claims.filter(x=>x.status==='Confirmed');
 const unpaid=confirmedOpen.reduce((n,x)=>n+x.amount,0);
 const mediated=c.claims.filter(x=>x.status==='Mediation').reduce((n,x)=>n+x.amount,0);
 const pending=c.claims.filter(x=>x.status==='Filed').length;
 const first=c.installment===1, amount=c.installmentPlan[c.installment-1]||0;
 const sourceViolation=c.claims.some(x=>x.status==='Paid'&&x.funds!=='Organizer');
 const eligible=amount>0&&(first?c.loi&&c.commitments&&c.loiVerified&&!sourceViolation:c.verifiedMilestone&&unpaid===0&&!sourceViolation);
 const hold=first?0:Math.min(amount,mediated);
 return {first,amount,unpaid,mediated,pending,eligible,hold,release:eligible?amount-hold:0};
}
function citySign(c,id){
 if(!['AFCRA-A','AFCRA-B'].includes(id)||!cityGate(c).eligible||cityGate(c).release<=0||c.approvals[id]||c.installment>c.installmentPlan.length)return false;
 c.approvals[id]=true;
 if(Object.keys(c.approvals).length===2){
   const gate=cityGate(c);
   c.decisions.push({installment:c.installment,amount:gate.release,hold:gate.hold,approvers:Object.keys(c.approvals),findingDate:gate.first?(c.loiVerifiedDate||citywideDate):(c.milestoneVerifiedDate||citywideDate),sourceRef:gate.first?'LOI-COMMITMENTS-01':'MILESTONE-'+c.installment,at:new Date().toISOString()});
   c.installment++;c.approvals={};c.verifiedMilestone=false;
 }
 return true;
}
function cityPublicSummary(c){
 const p=cityPaymentStats(c);
 const sum=rows=>rows.reduce((n,x)=>n+x.amount,0);
 return {invoiceCount:c.payments.length,matchedInvoices:p.count,paidWithin30Days:p.onTime,paidDollars:p.total,
   eligiblePaidDollars:p.qualifying,participationPercent:Math.round(p.share*10)/10,
   claimsFiled:c.claims.length,claimsPaid:c.claims.filter(x=>x.status==='Paid').length,
   claimsConfirmedUnpaid:c.claims.filter(x=>x.status==='Confirmed').length,claimsInMediation:c.claims.filter(x=>x.status==='Mediation').length,
   installmentDecisions:c.decisions.length,authorizedInSimulation:c.decisions.reduce((n,x)=>n+x.amount,0),
   hotelRoomNights:c.hotelVerified?c.hotel.reduce((n,x)=>n+x.picked,0):null,
   verifiedVisitorSpend:c.impactVerified?sum(c.spend):null,verifiedCityReceipts:c.impactVerified?sum(c.taxes):null};
}
function cityReward(c,id,kind){
 // Fixtures use unique transaction references and an illustrative 1 point per net $1.
 const fixtures={local:{eligible:true,amount:50},outside:{eligible:false,amount:30}};
 if(kind==='purchase'){
   const f=fixtures[id];if(!f||c.rewards.some(r=>r.id===id&&r.kind==='purchase'))return false;
   c.rewards.push({id,kind,points:f.eligible?f.amount:0});return true;
 }
 if(kind==='refund'){
   const buy=c.rewards.find(r=>r.id===id&&r.kind==='purchase');
   if(!buy||c.rewards.some(r=>r.id===id&&r.kind==='refund'))return false;
   c.rewards.push({id,kind,points:-buy.points});return true;
 }
 if(kind==='redeem'){
   if(cityRewardBalance(c)<20)return false;
   c.rewards.push({id:'redemption-'+c.rewards.length,kind,points:-20});return true;
 }
 return false;
}
function cityRewardBalance(c){return c.rewards.reduce((n,r)=>n+r.points,0)}
function citywideBanner(){
 return '<div class="policy"><strong>December 14 mayoral brief · review prototype.</strong> Fictional records and simulated decisions only. The City policy, final agreement, actual source access and production authorization remain pending. The original three-event funding rehearsal remains available separately.</div>';
}
function citywideStandard(){
 const c=citywide(),inKind=c.ops.reduce((n,x)=>n+x.value,0),total=c.annualFunding+c.cityFunding+inKind;
 return citywideBanner()+panel('Two-version minimum scope','The same event model supports future publicly supported events.',list([
 ['Version 1 · 2027','Vendor Resolution Desk; certified local and minority spend on verified paid dollars; milestones, dual approval; City/producer readiness, ticketing and reporting.',jump('cityClaims','Vendor and funding gates')],
 ['Version 1 · 2027','City services, agency deadlines, issue response, hiring and source checklist.',jump('cityV1','Delivery dashboard')],
 ['Version 2 · 2028','ACVB room blocks, economic and civic impact, City tax receipts and visitor rewards.',jump('cityV2','Return and rewards')],
 ['Annual public summary','Aggregate cross-event reporting, subject to approval.',jump('cityAnnual')]
 ]))+panel('Applicability rehearsal','Combined support includes AFCRA funding, City funding and the full value of in-kind City services. The example threshold is proposed.',
 table(['Support source','Sample value'],[['AFCRA (including City share, if applicable)',money(c.annualFunding)],['Separately funded City support',money(c.cityFunding)],['In-kind service value',money(inKind)],['Total combined',money(total)],['Sample threshold',money(c.threshold)],['Result',total>c.threshold?'Above proposed threshold':total===c.threshold?'At proposed threshold; confirm inclusive rule':'Below proposed threshold']])+
 (model.role==='review'?'<div class="pad">'+btn('cityPolicy','Test another threshold')+'</div>':''))+
 panel('Five decisions for the Mayor','All await recorded authorization.',list([
 ['Citywide reporting standard','Endorse Showdue for qualifying events, Essence first.',badge('Pending','warn')],
 ['City data lead','Name the lead who coordinates agency source feeds.',badge('Pending','warn')],
 ['Permanent policy','Funding agreements first; choose executive order or ordinance.',badge('Pending','warn')],
 ['Combined support threshold','Set threshold including all in-kind services.',badge('Pending','warn')],
 ['Annual public dashboard','Approve the summary and publication policy.',badge('Pending','warn')]
 ]))+panel('Operating responsibilities','Proposed responsibilities from the mayoral brief. Final agreement, legal review and funding remain pending.',table(['Party','Responsibility'],[['City of Atlanta','Sets the standard, appoints the City data lead and coordinates agencies.'],['AFCRA','Owns the funded platform, data and records; operates it and authorizes public funding with two approvers.'],['Showcase Atlanta','Coordinates producers and City agencies; certifies readiness milestones.'],['Independent verification agent','Confirms payments, participation, hiring and impact against original evidence; confidential source records remain with the verifier.'],['ACVB','Verifies hotel room nights and room-block pickup in V2.'],['Event producer','Connects existing systems, supplies evidence and pays confirmed claims; receives a proposed no-charge platform license.'],['Cura','Technical implementation and support under separately agreed terms.']]))+panel('Delivery decision gates','Pilot first, then expand only after acceptance. Dates are targets subject to technical handoff.',table(['Phase','Minimum deliverable'],[['January 2027','Vendor Resolution Desk and one historical-replay acceptance test.'],['Early 2027','Milestone evidence, vendor payment verification and dual approvals.'],['2027 Festival','V1 producer / City readiness, local participation, hiring and ticketing.'],['Post-festival 2027','Audited ticket settlement and closeout within 90 days.'],['2028','V2 hotel, economic and civic impact, visitor rewards; other qualifying events as authorized.']])+'<div class="pad">Review outcomes every 90 days before proceeding to the next phase. Connect existing systems; AI flags exceptions and an independent human verifies any finding affecting funding.</div>');
}
function citywideClaims(){
 const c=citywide(),g=cityGate(c),vendor=model.role==='vendor',verifier=model.role==='verifier',organizer=model.role==='organizer',funder=model.role==='funder';
 const visible=vendor?c.claims.filter(x=>x.fileByVendor):c.claims;
 const rows=visible.map(x=>[E(x.id),money(x.amount),E(cityClaimStatus(x)),x.confirmed?dateLabel(x.confirmed):'—',x.confirmed?dateLabel(claimDue(x.confirmed)):'—',x.status==='Paid'?E(x.funds)+' · '+dateLabel(x.settled):'—',
   verifier&&x.status==='Filed'?btn('cityConfirm','Confirm',x.id)+btn('cityMediate','Mediation',x.id):verifier&&x.status==='Mediation'?btn('cityConfirm','Resolve as confirmed',x.id):organizer&&x.status==='Confirmed'&&!x.submitted?btn('cityPayment','Submit payment proof',x.id):verifier&&x.status==='Confirmed'&&x.submitted?btn('cityVerifyPayment','Review settlement',x.id):'—']);
 const claims=panel('Vendor Resolution Desk','Any vendor can file an unpaid prior-festival invoice. Confirmed claims are due from organizer funds within 10 business days. Sample clock excludes weekends; the holiday calendar needs approval.',
  table(['Claim','Amount','State','Confirmed','10-business-day due','Verified payment','Action'],rows)+(rows.length?'':'<div class="pad">No claims filed in this sample.</div>')+
  (vendor?'<div class="pad">'+btn('cityFile','File sample unpaid invoice','',false)+'</div>':'')+
  (verifier?'<div class="pad soft">Confidential evidence through verifier only. Sample references: '+visible.filter(x=>x.submitted).map(x=>E(x.id+' · BANK-'+x.id+' · '+x.submitted.funds+' · '+money(x.submitted.amount))).join('; ')+'</div>':''));
 if(vendor)return citywideBanner()+claims;
 return citywideBanner()+claims+
 panel('Installment authorization','Rehearsal as of April 14, 2027. The first $1M is due at signed LOI with both written commitments. Later installments require verified milestones and prior-claim clearance, with mediation amounts held back; the later $1M increments are illustrative only.',
  table(['Test','Finding'],[['Installment',c.installment>c.installmentPlan.length?(c.installmentPlan.length?'Sample schedule completed':'No sample agreement loaded'):g.first?'1 · LOI signing':String(c.installment)+' · subsequent milestone'],['Signed LOI',c.loi?'Recorded in sample':'Pending'],['Both written vendor commitments',c.commitments?'Recorded in sample':'Pending'],['Verifier finding on LOI and commitments',c.loiVerified?'Verified in sample':'Pending'],['Independent milestone finding',c.verifiedMilestone?'Verified sample':'Pending'],['Confirmed unpaid prior claims',money(g.unpaid)],['Claims awaiting confirmation',String(g.pending)],['Mediation holdback',money(g.hold)],['Ready for two approvals',c.installment<=c.installmentPlan.length?money(g.release):'—'],['Approver A',c.approvals['AFCRA-A']?'Signed in demo':'Pending'],['Approver B',c.approvals['AFCRA-B']?'Signed in demo':'Pending'],['Target after verified milestone','Within 5 business days (proposed); settlement is not simulated']])+
  '<div class="pad controls">'+(organizer&&c.installmentPlan.length&&!c.loi?btn('cityLOI','Submit signed LOI and commitments'):'')+
  (verifier&&c.loi&&c.commitments&&!c.loiVerified?btn('cityVerifyLOI','Verify signed LOI and commitments'):'')+
  (verifier&&!c.verifiedMilestone?btn('cityMilestone','Verify sample milestone'):'')+
  (funder&&g.eligible&&g.release>0&&c.installment<=c.installmentPlan.length?['AFCRA-A','AFCRA-B'].filter(id=>!c.approvals[id]).map(id=>btn('cityApprove','Simulate '+id+' approval',id,false)).join(''):'')+
  '</div><div class="pad soft">Only distinct AFCRA approvers can authorize a release in this rehearsal. No money moves. Held mediation amounts remain in the decision history until a separately authorized release upon resolution. Real identities, evidence and holdback settlement require production implementation.</div>')+
 panel('Authorization history','Decisions record the amount authorized, the retained amount and both sample identities.',table(['Installment','Authorized','Held','Evidence reference','Finding date','Approvers'],c.decisions.map(d=>[String(d.installment),money(d.amount),money(d.hold),E(d.sourceRef||'Prior sample decision'),d.findingDate?dateLabel(d.findingDate):'Not recorded',E(d.approvers.join(', '))])));
}
function citywideDelivery(){
 const c=citywide(),p=cityPaymentStats(c),g=cityGate(c),canIssue=model.role==='organizer',canRespond=['city','agency'].includes(model.role);
 const timeliness=p.count?(100*p.onTime/p.count).toFixed(1)+'% ('+p.onTime+' of '+p.count+' verified settled invoices)':'No verified settlements';
 const ops=table(['City service','Owner','Due','Status','In-kind estimate','Issues'],c.ops.map((o,i)=>[E(o.name),E(o.owner),dateLabel(o.due),E(o.status),money(o.value),o.issues.map(x=>'<p>'+E(x.text)+' · '+E(x.response||'Open')+'</p>').join('')+(canIssue?btn('cityIssue','Flag issue',String(i)):'')+(canRespond?btn('cityRespond','Update City response',String(i)):'')]));
 const paymentRows=c.payments.map(x=>[E(x.name),money(x.invoice),x.bank?money(x.paid):'Awaiting verification',x.bank?dateLabel(x.settled):'—',x.bank?String(cityCalendarDays(x.accepted,x.settled)):'—',x.bank&&x.inRegion&&x.cert&&x.work?'Eligible':'No credit yet',E(x.id)+' · '+(x.bank?'Bank-matched sample':'Awaiting independent evidence')]);
 return citywideBanner()+(['agency'].includes(model.role)?'':panel('Participation on verified paid dollars','2027 target anticipated at 35%. Eligibility must be set in the definitive agreement for certified local and minority firms in the 20-county region.',
 table(['Measure','Sample'],[['Verified vendor payments',money(p.total)],['Qualifying paid dollars',money(p.qualifying)],['Participation',p.share.toFixed(1)+'%'],['Proposed goal','35%'],['Paid within 30 calendar days',timeliness],['Proposed timely-payment target','80% of defined invoice cohort; final denominator pending']])+
 table(['Vendor','Invoice','Paid','Payment date','Calendar days to pay','Participation','Source / finding'],paymentRows)+
 '<div class="pad">'+jump('register','Existing vendor intake and certification workspace')+'</div>'))+
 panel('City operations dashboard','Producer issues and City responses share one view. In-kind estimates require agency confirmation.',ops)+
 (!['agency'].includes(model.role)?panel('Producer payment schedule and readiness','The next installment and City milestones remain visible together. An authorization is not a bank settlement.',table(['Payment milestone','Finding'],[['Current installment',g.amount?money(g.amount):'No current sample installment'],['Confirmed unpaid prior claims',money(g.unpaid)],['Mediation holdback',money(g.hold)],['Eligible amount after gates',money(g.release)],['Release target','Within 5 business days of a verified milestone (proposed)'],['Settlement status','Actual payment proof not connected']])+'<div class="pad">'+jump('cityClaims','Review installment conditions')+'</div>'):'')+
 panel('2027 success measures','Proposed targets from the mayoral brief. Verified findings and actual settlements establish performance, not approval alone.',table(['Measure','Target','Sample finding'],[['Vendor invoices paid within 30 calendar days','80% (proposed)',timeliness],['Confirmed prior-festival claims','All paid from producer funds before later releases',String(c.claims.filter(x=>x.status==='Confirmed').length)+' confirmed and unpaid'],['Small local and minority paid spend','35% anticipated',p.count?p.share.toFixed(1)+'%':'No verified paid dollars'],['Verified milestone to funds released','5 business days (proposed)','No live settlement records'],['Audited ticket settlement','Within 90 days','Awaiting audited settlement'],['Hotel pickup and full impact','Version 2 in 2028','Not yet live']]))+
 panel('Milestone and readiness calendar','The weekly 30-minute data check-in runs during the last 90 days. Dates are target dates in this scenario.',table(['Activity','Date / cadence','Owner'],[['Open claims desk','January 2027','AFCRA / verifier'],['Record review','Jan 4–Feb 2, subject to funding','Cura / verifier'],['Readiness / milestone review','Weekly, final 90 days','Showcase / City / producer'],['Field reporting','Daily in festival month; live at event','Producer / verifier'],['Artist paid confirmation','Within 30 days','Producer'],['Ticket settlement','Within 90 days','Producer / verifier']]))+
 panel('V1 event reporting findings','Separate rehearsal of year-round source receipts. A verifier must accept the sample before these figures are shown as verified.',table(['Record','Sample finding','Status'],(c.payments.length?[['Local hiring','9 local workers','HIRE-01'],['Artist payments','3 paid-in-full confirmations; amounts excluded','ART-01'],['Funding certification','Committed funding covers budget: yes','FUND-01'],['Ticket sales','2,000 paid / 200 complimentary; 80 community scans','TKT-01'],['Audited ticket settlement','Due within 90 days; no audited settlement provided','Pending']]:[]).map(([a,b,d])=>[a,b,d==='Pending'?'Pending':d+' · '+(c.deliveryVerified?'Verified sample':'Awaiting verifier')]))+(model.role==='verifier'&&!c.deliveryVerified&&c.payments.length?'<div class="pad">'+btn('cityDeliveryVerify','Accept sample reporting receipts')+'</div>':''))+
 panel('Source and reporting checklist','Connect existing systems. Sensitive bank and contract records are held by the independent verifier. Follow the schedule year-round: weekly reporting, daily in the festival month and live entry scans during the event. Do not request artist fees or sponsor deals.',table(['Record','Source','Cadence','Evidence / constraint'],citywideFeeds.map(r=>r.map(E))))+
 panel('Backfill and eligibility pool','Backfill includes 2026 and LOI-era invoices, contracts and payments. Each payment requires matching and account certification for its period. De-identified, aggregated ticket and attendance records only; combine small groups before publication. Protect confidential contracts and trade secrets under counsel-approved rules.',
 list([['Designated account','Account inventory and written coverage for backfill pending.',badge('Pending','warn')],['Pre-qualified vendor pool','Screen fictional Oak Print and Juniper Foods with City/Showcase; final registry and 20-county definition pending.',jump('register','Vendor register')],['Local hiring / attendance / funding','Illustrative V1 records require payroll summaries, scan counts, audited ticket settlement and paid-in-full / funding confirmations. No artist fees or sponsor terms.','']]));
}
function citywideReturn(){
 const c=citywide(),sum=(rows,k='amount')=>rows.reduce((n,x)=>n+x[k],0),verifier=model.role==='verifier';
 return citywideBanner()+panel('Hotel room block pickup','2028 · ACVB / housing-provider records. Weekly then daily during final 30 days.',table(['Hotel','Contracted nights','Picked up','Pace target','Against pace','Source / finding'],c.hotel.map(x=>[E(x.name),String(x.contracted),String(x.picked),String(x.pace),String(x.picked-x.pace),E(x.source)+' · '+(c.hotelVerified?'Verified in sample':'Awaiting verification')]))+
 '<div class="pad">Total: '+sum(c.hotel,'picked')+' / '+sum(c.hotel,'contracted')+' room-nights · '+(c.hotelVerified?'verified sample':'unverified sample')+(verifier&&!c.hotelVerified&&c.hotel.length?btn('cityHotel','Verify ACVB sample'):'')+'</div>')+
 panel('Economic impact and City receipts','Net new visitor spending is measured from segregated nonlocal spending records. City receipts are separate from economic impact; only City portions count. The $5 state room-night fee and state sales-tax shares are excluded. Rates and allocation require City Finance confirmation.',
 table(['Visitor spending component','Amount','Source / status'],c.spend.map(x=>[E(x.name),money(x.amount),E(x.source)+' · '+(c.impactVerified?'Verified sample':'Pending')]))+
 table(['City revenue component','Amount','Source / status'],c.taxes.map(x=>[E(x.name),money(x.amount),E(x.source)+' · '+(c.impactVerified?'Verified sample':'Pending')]))+
 '<div class="pad">Visitor spending '+money(sum(c.spend))+' · City receipts '+money(sum(c.taxes))+' · '+(c.impactVerified?'verified in sample':'awaiting independent verification')+(verifier&&!c.impactVerified&&c.spend.length?btn('cityImpact','Verify impact sample'):'')+'</div>')+
 panel('V2 source readiness','Use existing ticketing, accounting, POS and rewards systems rather than replacing the producer app.',table(['Source','Cadence','Owner / protection'],[['Hotel room blocks and pickup','Weekly, then daily in final 30 days','Housing provider and ACVB'],['On-site vendor sales','Live during the event','Existing POS / cashless wristband provider'],['Attendee origin','After on-sale; final within 30 days','Aggregated ZIP data only; no names or card data'],['Hotel-motel, rental car, sales and alcohol receipts','City / State revenue feeds; cadence to confirm','City Finance confirms allocation and actual receipts']]))+
 panel('Civic outcomes','Track actual local hires, local creatives as vendors and scanned community tickets. Verify against payroll, vendor evidence and ticket scan records.',table(['Outcome','Illustrative count','Source'],c.spend.length?[['Local hires','9','HIRE-01'],['Local creatives paid','3','VEND-ART-01'],['Community tickets used','80','SCAN-COM-01']]:[]))+
 panel('Visitor rewards','Illustrative wristband or app transaction references. Points accrue only on eligible local or minority merchants; duplicate transactions earn once, refunds reverse points, and redemptions require sufficient balance.',
 '<div class="pad"><strong>Reward balance: '+cityRewardBalance(c)+' points</strong><div class="controls">'+(['review','organizer'].includes(model.role)?btn('cityReward','Test eligible $50 purchase','local|purchase')+btn('cityReward','Test ineligible $30 purchase','outside|purchase')+btn('cityReward','Refund eligible purchase','local|refund')+btn('cityReward','Redeem 20 points','local|redeem'):'')+'</div></div>'+
 table(['Tokenized transaction','Type','Points'],c.rewards.map(x=>[E(x.id),E(x.kind),String(x.points)]))+'<p class="pad soft">Sample only. Refunds after redemption can leave an adjustment balance and block further redemptions; partner settlement, merchant eligibility, liability and fraud controls require approval before launch.</p>');
}
function citywideAnnual(){
 const c=citywide(),p=cityPublicSummary(c);
 return citywideBanner()+panel('Annual public reporting preview','Publication approval is pending. Aggregate figures only; no vendor names, confidential contract terms, bank records or attendee identifiers.',
 table(['Measure','Sample annual result'],[['Invoices verified',p.matchedInvoices+' / '+p.invoiceCount],['Paid within 30 days',String(p.paidWithin30Days)],['Claims filed / paid',p.claimsFiled+' / '+p.claimsPaid],['Confirmed claims unpaid',String(p.claimsConfirmedUnpaid)],['Claims in mediation',String(p.claimsInMediation)],['Qualifying paid share',p.participationPercent+'%'],['Milestone authorizations',String(p.installmentDecisions)],['Hotel room nights',p.hotelRoomNights===null?'Awaiting verified V2 data':String(p.hotelRoomNights)],['Visitor spending',p.verifiedVisitorSpend===null?'Awaiting verified V2 data':money(p.verifiedVisitorSpend)],['City receipts',p.verifiedCityReceipts===null?'Awaiting verified V2 data':money(p.verifiedCityReceipts)]])+'<div class="pad">'+btn('cityExport','Export aggregate preview')+'</div>')+
 panel('Cross-event annual scorecard','One standard across qualifying events. Rows without evidence remain unavailable. Fictional sample only; the approved publication process must suppress small groups and confidential records.',table(['Demo event','Verified invoices','Paid within 30 days','Qualifying paid share','Claims paid / filed','Verified impact'],Object.entries(model.events).map(([key,event])=>{const data=key===model.active?c:event.citywide;if(!data)return [E(event.name),'Not loaded','Not loaded','Not loaded','Not loaded','Not loaded'];const q=cityPublicSummary(data);return [E(event.name),q.invoiceCount?String(q.matchedInvoices)+' / '+q.invoiceCount:'No evidence',q.matchedInvoices?String(q.paidWithin30Days)+' / '+q.matchedInvoices:'No evidence',q.paidDollars?q.participationPercent+'%':'No evidence',q.claimsPaid+' / '+q.claimsFiled,q.verifiedCityReceipts===null?'Awaiting verified V2 data':money(q.verifiedCityReceipts)];})));
}
function citywideNote(title,label,onSubmit){
 dialog(title,'<form id="cityNote" class="noteform"><label>'+E(label)+'<input id="cityNoteInput" required maxlength="150"></label><button class="action">Save sample record</button></form>');
 $('cityNote').onsubmit=e=>{e.preventDefault();const value=$('cityNoteInput').value.trim();if(!value)return;modalClose();onSubmit(value);};
}
function citywideFile(){
 if(model.role!=='vendor')return;
 dialog('File a sample prior-festival claim','<form id="cityClaimForm" class="noteform"><label>Invoice reference<input id="cityClaimRef" maxlength="40" required></label><label>Outstanding invoice amount ($)<input id="cityClaimAmount" required type="number" min="1" max="1000000" step="1"></label><button class="action">File claim</button></form>');
 $('cityClaimForm').onsubmit=e=>{e.preventDefault();const id=$('cityClaimRef').value.trim(),amount=Number($('cityClaimAmount').value),c=citywide();
 if(!id||!Number.isSafeInteger(amount)||amount<1||amount>1000000||c.claims.some(x=>x.id===id)){announce('Enter a unique reference and valid amount.');return;}
 c.claims.push({id,amount,status:'Filed',fileByVendor:true,filed:citywideDate});modalClose();cityChange('Claim filed','Sample prior-festival invoice '+id);};
}
const citywideHandlers={
 cityPolicy(){if(model.role==='review')citywideNote('Test proposed threshold','Combined support threshold ($)',v=>{const n=Number(v);if(!Number.isSafeInteger(n)||n<0){announce('Enter a valid threshold.');return;}citywide().threshold=n;cityAudit('Proposed threshold changed',money(n));render();});},
 cityFile:citywideFile,
 cityConfirm(id){const x=citywide().claims.find(x=>x.id===id);if(model.role!=='verifier'||!x||!['Filed','Mediation'].includes(x.status))return;x.status='Confirmed';x.confirmed=citywideDate;cityChange('Confirmed vendor claim',id+' · ten-business-day clock begins');},
 cityMediate(id){const x=citywide().claims.find(x=>x.id===id);if(model.role!=='verifier'||x?.status!=='Filed')return;x.status='Mediation';cityChange('Claim referred to mediation',id);},
 cityPayment(id){
   const x=citywide().claims.find(x=>x.id===id);
   if(model.role!=='organizer'||x?.status!=='Confirmed'||x.submitted)return;
   dialog('Submit sample bank confirmation','<form id="cityBankForm" class="noteform"><label>Source of funds<select id="cityFunds"><option>Organizer</option><option>Public installment</option></select></label><label>Matched amount ($)<input id="citySettlementAmount" type="number" min="1" required value="'+x.amount+'"></label><label>Settlement date<input id="citySettlementDate" type="date" required value="'+citywideDate+'"></label><button class="action">Submit sample evidence</button></form>');
   $('cityBankForm').onsubmit=e=>{e.preventDefault();const amount=Number($('citySettlementAmount').value),date=$('citySettlementDate').value;if(!Number.isSafeInteger(amount)||amount<1||!date)return;
     x.submitted={funds:$('cityFunds').value,amount,date};modalClose();cityAudit('Organizer supplied payment proof',id+' · sample bank receipt');render();};
 },
 cityVerifyPayment(id){
   const x=citywide().claims.find(x=>x.id===id);
   if(model.role!=='verifier'||x?.status!=='Confirmed'||!x.submitted)return;
   const proof=x.submitted;
   if(proof.funds!=='Organizer'||proof.amount!==x.amount||proof.date<x.confirmed||proof.date>citywideDate){
     cityAudit('Settlement proof rejected',id+' · source, full amount or date failed');
     delete x.submitted;render();announce('Proof rejected. Confirmed claim remains open.');return;
   }
   x.status='Paid';x.funds=proof.funds;x.settled=proof.date;
   cityChange('Verified organizer-funded settlement',id+' · '+(days(x.confirmed,x.settled)<=10?'within ten business days':'late settlement'));
 },
 cityLOI(){const c=citywide();if(model.role!=='organizer'||c.loi||!c.installmentPlan.length)return;c.loi=true;c.commitments=true;cityChange('Sample LOI and written commitments received','Ten-business-day own-funds commitment; first installment restricted from prior claims.');},
 cityVerifyLOI(){const c=citywide();if(model.role!=='verifier'||!c.loi||!c.commitments||c.loiVerified)return;c.loiVerified=true;c.loiVerifiedDate=citywideDate;cityChange('LOI and commitments independently reviewed','Signed LOI and both written obligations verified in sample.');},
 cityMilestone(){const c=citywide();if(model.role!=='verifier'||c.verifiedMilestone)return;c.verifiedMilestone=true;c.milestoneVerifiedDate=citywideDate;cityChange('Sample milestone independently verified','Milestone evidence receipt accepted by verifier');},
 cityApprove(id){if(model.role!=='funder'||!citySign(citywide(),id))return;cityAudit('Simulated approval recorded',id+' · no payment initiated');render();},
 cityIssue(i){if(model.role!=='organizer'||!citywide().ops[i])return;citywideNote('Flag City readiness issue','Issue description (fictional)',v=>{const o=citywide().ops[i];o.issues.push({text:v});cityAudit('City readiness issue filed',o.name);render();});},
 cityRespond(i){const o=citywide().ops[i];if(!['city','agency'].includes(model.role)||!o)return;citywideNote('Record City response','Response / status (fictional)',v=>{const pending=o.issues.find(x=>!x.response);if(pending)pending.response=v;else o.status=v;cityAudit('City readiness response',o.name);render();});},
 cityDeliveryVerify(){const c=citywide();if(model.role!=='verifier'||!c.payments.length)return;c.deliveryVerified=true;cityAudit('V1 sample receipts accepted','Hiring, artist confirmations, funding certification and ticket counts. Settlement pending.');render();},
 cityHotel(){const c=citywide();if(model.role!=='verifier'||!c.hotel.length)return;c.hotelVerified=true;cityAudit('ACVB sample pickup verified','Hotel source references matched');render();},
 cityImpact(){const c=citywide();if(model.role!=='verifier'||!c.taxes.length)return;c.impactVerified=true;cityAudit('Impact sample verified','Nonlocal purchases and City receipts reconciled separately');render();},
 cityReward(arg){if(!['review','organizer'].includes(model.role))return;const [id,kind]=arg.split('|');if(!cityReward(citywide(),id,kind)){announce('Duplicate, unavailable or insufficient points.');return;}cityAudit('Sample rewards transaction',id+' · '+kind);render();},
 cityExport(){downloadFile('Showdue_Annual_Summary_Preview.json',JSON.stringify(cityPublicSummary(citywide()),null,2),'application/json');}
};
