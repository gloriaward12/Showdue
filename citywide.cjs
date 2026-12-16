const vm=require('node:vm');
const assert=require('node:assert/strict');
const src=require('./read-source.cjs').replace(/render\(\);\s*$/,'');
const elem={addEventListener(){},querySelectorAll(){return []},insertAdjacentHTML(){},classList:{remove(){}}};
const ls=new Map();
const ctx=vm.createContext({console,document:{getElementById:()=>elem,addEventListener(){},querySelectorAll:()=>[]},localStorage:{getItem:k=>ls.get(k),setItem:(k,v)=>ls.set(k,v)},setTimeout,clearTimeout});
vm.runInContext(src,ctx);
const run=code=>JSON.parse(JSON.stringify(vm.runInContext(code,ctx)));
assert.equal(run('reqRows.length'),40);
assert.equal(run('cityPaymentStats(citywide()).total'),150000);
assert.equal(run('cityPaymentStats(citywide()).qualifying'),53000);
assert.equal(run('cityPaymentStats(citywide()).onTime'),2);
assert.equal(run("cityCalendarDays('2027-03-01','2027-04-07')"),37);
assert.equal(run("cityBusinessDue('2027-04-14',5)"),'2027-04-21');
assert.equal(run("claimDue('2027-04-14')"),'2027-04-28');
assert.equal(run('cityGate(citywide()).release'),0);
assert.equal(run("citySign(citywide(),'AFCRA-A')"),false);
assert.equal(run('citywide().loi=true;citywide().commitments=true;cityGate(citywide()).eligible'),false);
assert.equal(run('citywide().loiVerified=true;cityGate(citywide()).release'),1000000);
run("citywide().claims.push({id:'A',amount:18000,status:'Confirmed',confirmed:'2027-04-14'},{id:'B',amount:5000,status:'Mediation'})");
assert.equal(run("citySign(citywide(),'AFCRA-A')"),true);
assert.equal(run("citySign(citywide(),'AFCRA-A')"),false);
assert.equal(run('citywide().decisions.length'),0);
assert.equal(run("citySign(citywide(),'AFCRA-B')"),true);
assert.equal(run('citywide().decisions[0].amount'),1000000);
assert.equal(run('citywide().decisions[0].sourceRef'),'LOI-COMMITMENTS-01');
assert.equal(run('citywide().installment'),2);
assert.equal(run('citywide().verifiedMilestone=true;cityGate(citywide()).eligible'),false);
run("citywide().claims[0].status='Paid';citywide().claims[0].funds='Organizer'");
assert.equal(run('cityGate(citywide()).release'),995000);
run("citywide().claims[0].funds='Public installment'");
assert.equal(run('cityGate(citywide()).release'),0);
run("citywide().claims[0].funds='Organizer'");
assert.equal(run("citySign(citywide(),'AFCRA-A')"),true);
assert.equal(run("citySign(citywide(),'AFCRA-B')"),true);
assert.equal(run('citywide().decisions[1].hold'),5000);
assert.equal(run('cityPublicSummary(citywide()).verifiedCityReceipts'),null);
assert.equal(run('citywide().impactVerified=true;cityPublicSummary(citywide()).verifiedCityReceipts'),4502);
assert.equal(run('citywide().hotelVerified=true;cityPublicSummary(citywide()).hotelRoomNights'),1400);
assert.equal(run("cityReward(citywide(),'local','purchase')"),true);
assert.equal(run("cityReward(citywide(),'local','purchase')"),false);
assert.equal(run("cityReward(citywide(),'outside','purchase');cityRewardBalance(citywide())"),50);
assert.equal(run("cityReward(citywide(),'local','redeem');cityRewardBalance(citywide())"),30);
assert.equal(run("cityReward(citywide(),'local','refund');cityRewardBalance(citywide())"),-20);
assert.equal(run("cityReward(citywide(),'local','redeem')"),false);
assert.equal(run("cityReward(citywide(),'local','refund')"),false);
assert.ok(!JSON.stringify(run('cityPublicSummary(citywide())')).includes('Oak Print'));
for(const role of ['review','verifier','organizer','funder','city','agency','vendor','public']){
 for(const view of ['standard','cityClaims','cityV1','cityV2','cityAnnual']){
  if(run(`model.role='${role}';available('${view}')`))
   assert.ok(run(`moduleFns['${view}']()`).length>100,role+' '+view);
 }
}
assert.ok(run("model.role='review';citywideDelivery()").includes('80% (proposed)'));
assert.ok(run('citywideDelivery()').includes('Producer payment schedule and readiness'));
assert.ok(run('citywideAnnual()').includes('Cross-event annual scorecard'));
assert.equal(run("model.active='youth';citywide().claims.length"),0);
assert.equal(run('cityPublicSummary(citywide()).verifiedCityReceipts'),null);
console.log('Verified 40 mapped requirements, claim clock, first installment commitments, independent verification, two distinct approvals, mediated holdback, own-funds gate, paid-dollar participation, V2 receipts and hotel totals, rewards deduplication/refund, public projection and event isolation.');
