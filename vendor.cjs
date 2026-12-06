const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict');
const src=require('./read-source.cjs').replace(/render\(\);\s*$/,'');
const map=new Map(),elements={};function el(id){return elements[id]??={value:'',open:false,classList:{remove(){}},showModal(){this.open=true},close(){this.open=false},addEventListener(){}}}
const ctx=vm.createContext({document:{getElementById:el,addEventListener(){},querySelectorAll(){return[]}},localStorage:{getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)},setTimeout(){},clearTimeout(){},window:{scrollTo(){}}});
vm.runInContext(src,ctx);const run=s=>vm.runInContext(s,ctx);run('draw=()=>{roleSync();save()};announce=()=>{};');
assert.equal(run('model.view'),'portfolio');for(const name of ['vendorCasePage()','campaignPage()','portfolio()','financeDetail("essence")'])assert.ok(run(name).length>500);
run("model.role='funder';s.accepted=true;s.candidate='exact'");assert.ok(run('finance("essence").ready'));
run('simulatePriorInvoice()');assert.equal(run('directStatus("essence").overdue'),18000);assert.equal(run('finance("essence").ready'),false);assert.equal(run('ready()'),false);
run("model.role='vendor';addClaim()");el('claimNote').value='Please reconcile';el('claimForm').onsubmit({preventDefault(){}});assert.ok(run('directStatus("essence").openComplaint'));
run("model.role='organizer';registerPlan()");assert.equal(run('directStatus("essence").paid'),0);assert.equal(run('directStatus("essence").overdue'),6000);
run("acceptInstallment('partial')");assert.equal(run('directStatus("essence").paid'),0);
run("model.role='verifier';acceptInstallment('final');acceptInstallment('partial');acceptInstallment('partial')");
assert.equal(run('directStatus("essence").paid'),6000);assert.equal(run('directStatus("essence").balance'),12000);assert.equal(run('directStatus("essence").overdue'),0);assert.ok(run('directStatus("essence").blocked'));assert.equal(run('finance("essence").credit'),42000);
run("model.role='funder';storeDecision('essence',clauseEvidence('essence'),'Cover CP-104','Organizer lead','2027-04-20')");assert.equal(run("ev().fundingDecisions.length"),1);assert.match(run('receiptText(ev().fundingDecisions[0])'),/BANK-CP-01/);
run("model.role='verifier';closeVendorCase()");assert.ok(run('directStatus("essence").openComplaint'));
run("acceptInstallment('final')");assert.equal(run('directStatus("essence").balance'),0);assert.ok(run('directStatus("essence").blocked'));run('closeVendorCase()');assert.ok(run('finance("essence").ready'));assert.ok(run('ready()'));assert.equal(run('ev().fundingDecisions[0].basis.directInvoice.balance'),12000);
run("model.role='funder';storeDecision('essence',clauseEvidence('essence'),'Reviewed full bank evidence','','')");assert.equal(run('ev().fundingDecisions.length'),2);assert.ok(run('finance("essence").approved'));assert.equal(run('finance("essence").drawn'),150000);assert.equal(run('directStatus("youth")'),null);
run("model.active='youth';s=ev().core;storeDecision('youth',clauseEvidence('youth'),'Four eligible settlements','','');");assert.ok(run('finance("youth").approved'));assert.equal(run('ev().fundingDecisions[0].basis.amount'),40000);
console.log('Verified vendor case, decision receipts, funder signature and event isolation.');
