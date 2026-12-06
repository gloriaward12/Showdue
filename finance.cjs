
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=__dirname,src=require('./read-source.cjs').replace(/render\(\);\s*$/,'');
const elem={addEventListener(){},querySelectorAll(){return []},insertAdjacentHTML(){},classList:{remove(){}}},ls=new Map();
const ctx=vm.createContext({console,document:{getElementById:()=>elem,addEventListener(){},querySelectorAll:()=>[]},localStorage:{getItem:k=>ls.get(k),setItem:(k,v)=>ls.set(k,v)},setTimeout,clearTimeout});vm.runInContext(src,ctx);
const run=s=>JSON.parse(JSON.stringify(vm.runInContext(s,ctx)));
const rows=run('fundRows()'),totals=run('fundTotals(fundRows())');
assert.deepEqual(rows.map(x=>[x.credit,x.paid,x.gap,x.timely,x.ready]),[[30000,88000,5000,3,false],[28000,50000,0,4,true],[36000,150000,9000,3,false]]);
assert.equal(totals.gap,14000);assert.equal(totals.held,135000);assert.equal(totals.eligible,40000);assert.equal(totals.drawn,360000);assert.equal(totals.credit,94000);
for(const k of ['essence','youth','arts']){
 const p=run(`parseContract(agreementText('${k}'),'${k}')`);assert.deepEqual(p.issues,[]);assert.equal(p.result.length,12);
 assert.ok(run(`parseContract(agreementText('${k}')+'\\n§3. Other obligation','${k}').issues`).length);
 assert.ok(run(`parseContract(agreementText('${k}').replace('3 business days','as soon as possible'),'${k}').issues`).length);
 assert.ok(run(`parseContract(agreementText('${k}').replace('§8.', '§90.'),'${k}').issues`).length);
 assert.ok(run(`parseContract(agreementText('${k}').replace('after the prime receives funds','after invoice acceptance'),'${k}').terms.clock`)==='invoice');
 for(const view of ['overview','portfolio','contract','setup','requirements','ready','audit','public','impact','desk','pay','part','register','cert','market','agents','community','pass','partners','portal','packet']){
   const h=run(`model.active='${k}';s=ev().core;model.role='review';model.view='${view}';${k==='essence'?'':`secondaryScreen('${view}')??`}moduleFns['${view}']()`);assert.ok(h&&typeof h==='string',k+' '+view)
 }
}
assert.ok(run(`parseContract(agreementText('arts'),'youth').issues`).length);
const alt=run(`model.active='youth';s=ev().core;const d=parseContract(agreementText('youth',true),'youth');Object.assign(ev().rules,{share:d.terms.share});finance('youth')`);assert.equal(alt.share,60);assert.equal(alt.gap,2000);assert.equal(alt.ready,false);
const fixed=run(`model.active='essence';s=ev().core;s.accepted=true;s.candidate='exact';finance('essence')`);assert.equal(fixed.credit,42000);assert.ok(fixed.ready);assert.equal(fixed.paid,100000);
console.log('Verified baseline dollars, three-event page renders, amended clauses, ambiguous and missing text, event isolation, and bank-evidence updates.');

