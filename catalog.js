const roles={review:'Design reviewer',verifier:'Independent verifier',funder:'AFCRA / funder',city:'City oversight',organizer:'Organizer back office',vendor:'Juniper vendor',agency:'Delivery agency',public:'Public view'};
const pages={
 overview:['Event overview','Funding, delivery and evidence for the selected event.'],
 desk:['Milestone review','Trace the first funding decision from a signed agreement to a verified settlement.'],
 pay:['Prompt pay','Follow the money from the prime’s bank receipt to the subcontractor’s settlement.'],
 cert:['Certification & function','Review certification at award and payment, then inspect the work the firm actually performed.'],
 part:['Participation','Compare the goal, claimed participation and disbursements supported by independent evidence.'],
 register:['Vendor register','Inspect the onboarding stages and source packet for each fictional firm.'],
 portal:['Vendor portal','Register a sample business profile, submit an invoice and track its review.'],
 agents:['AI review queue','Replay a constrained assistant task. A person owns the next decision.'],
 ready:['Event readiness','Track field evidence, partner dependencies and the July operating plan.'],
 impact:['Economic impact','Inspect the source and assumptions behind direct visitor spending estimates.'],
 community:['Community return','Track promised benefits and verified delivery outside the venue.'],
 pass:['Event Pass','Trace a sample redemption through merchant acceptance and partner settlement.'],
 partners:['Partner connections','Inspect sample records, provider candidates and data-sharing requirements.'],
 audit:['Audit & disclosure','Inspect the evidence history and preview a redacted public record.'],
 requirements:['Requirements review','Open the related workflow, record your decision and export feedback for Cura.'],
 setup:['Event setup','Configure the city, funding program, event and proposed calculation rules.'],
 public:['Public transparency','A redacted view of verified participation and published milestone decisions.']
};
Object.assign(pages,{briefing:['Board briefing','Present the funding decision, supporting evidence and pilot approvals.'],compare:['Compare events','Check each event against its own agreement and compare results side by side.'],campaign:['Name & campaign','Preview the working names and the After the Applause campaign.'],vendorcase:['Vendor payment case','Trace one direct vendor invoice from its signed deadline through independent reconciliation.'],portfolio:['Funder report','Compare the three event agreements, confirmed payments and decisions due.'],contract:['Contract reader','Read a sample agreement and review the rules that govern funding.'],packet:['Funding packet','Inspect the event’s next installment and the transactions behind it.'],market:['Product research','Published capabilities and the case for evidence-linked funding decisions.']});
const groups=[['Workspace',['portfolio','compare','briefing','campaign','overview','contract','requirements']],['Funding oversight',['desk','pay','vendorcase','cert','part','register','portal','agents']],['Event delivery',['ready','community','impact','pass']],['Administration',['partners','audit','setup','market','public']]];
const rights={review:Object.keys(pages),verifier:['overview','desk','pay','cert','part','register','agents','ready','community','audit','requirements','partners'],funder:['overview','desk','pay','cert','part','register','ready','community','impact','pass','partners','audit','requirements','public'],city:['overview','pay','cert','part','register','ready','impact','community','partners','audit','requirements','public'],organizer:['overview','register','ready','impact','community','pass','partners','requirements'],vendor:['portal'],agency:['ready','community'],public:['public']};
for(const role of ['funder','verifier'])rights[role].push('portfolio','contract','packet','market');
rights.city.push('portfolio','packet','market');
for(const role of ['funder','city','verifier'])rights[role].push('compare','briefing');rights.organizer.push('packet');
roles.organizer='Organizer back office';roles.vendor='Vendor';
for(const role of ['funder','verifier','city','organizer','vendor'])rights[role].push('vendorcase');
rights.funder.push('campaign');rights.verifier.push('campaign');
const reqRows=[
 ['H01','1, 3','Event and role separation','setup','Walkthrough','Create a second event under a city and funding program. Switch roles and compare visible modules.','Which named offices and agencies need access to each event?'],
 ['H02','1–3','Independent source evidence','desk','Working sample','Open a vendor packet to trace its signed contract, accepted invoice, registry, field receipt and bank settlement.','Which source identifiers connect records across providers?'],
 ['H03','2–3','Prompt-pay clock','pay','Working sample','Measure from the prime funding receipt to bank settlement. Try a late record and compare the invoice-acceptance clock.','Which clause, holiday calendar and exception policy apply?'],
 ['H04','2','Certification rechecks','cert','Working sample','Compare dated registry snapshots at award and payment. Load the expired evidence file and observe the withheld credit.','Which registries, categories and recheck schedule control?'],
 ['H05','2','Commercially useful function','cert','Working sample','A missing independent work receipt prevents a firm from earning participation credit.','Which field observations and signatory establish actual performance?'],
 ['H06','2–3','Participation with proof','part','Working sample','Compare claimed and verified dollars. Inspect overlapping categories and the unduplicated overall figure.','What is local, which firms qualify and what belongs in the denominator?'],
 ['H07','2–3','Milestone gates and sign-off','desk','Working sample','A verifier accepts evidence. A separate funder role can sign only after the configured tests pass.','Who may hold, override, hear an appeal or authorize release?'],
 ['H08','1, 3','Contract reading and human review','contract','Working sample','Load the proposed amendment and read its clauses. Check the target change, compare the funding effect, and apply it as a verifier. Matching and follow-up are demonstrated in the AI review queue.','Which tasks and recipients should each agent be authorized to use?'],
 ['H09','1, 3','Original evidence and corrections','audit','Working sample','Inspect source versions and append a sample correction while preserving the original.','Which storage service, retention settings and custodian will be used?'],
 ['H10','1, 3','Tamper-evident audit history','audit','Prototype control','Seal a local SHA-256 chain, verify it and test detection on an altered copy. Independent anchoring is a production dependency.','Who will hold external checkpoints and verify them independently?'],
 ['H11','1, 3','Open records and redaction','public','Working sample','Inspect the public projection and export a packet built from approved fields.','Who approves releases, redaction categories, retention and appeals?'],
 ['H12','1, 3','Secure roles and assurance','setup','Production dependency','Inspect demo role permissions and the production controls for sign-in, separation, encryption, SOC 2 and strong authentication.','Which assurance report, coverage period and sign-in provider are required?'],
 ['H13','3–4','Phone-first vendor portal','portal','Working sample','Submit a sample profile and invoice, then follow the independent review. Bank proof remains a separate step.','Which onboarding documents and accessibility or language support are required?'],
 ['H14','2–3','Vendor register and onboarding','register','Working sample','Inspect expression of interest, entity, tax, insurance, certification and credential stages.','Who clears each stage and when does credentialing open?'],
 ['H15','3, 7','Workflow recovery','setup','Prototype control','Save the workflow locally, reload and resume. Production needs durable queues, retries and recovery testing.','What recovery time and reconciliation window are acceptable?'],
 ['H16','3–4, 7','Readiness tracking','ready','Working sample','Submit a readiness receipt as an agency or organizer. Switch to the verifier to accept it.','Which field checks and escalation deadlines are mandatory?'],
 ['H17','3–4','Community return','community','Working sample','Compare each promised deliverable to its evidence and verify an outstanding receipt.','Which commitments, units and reporting periods are contractual?'],
 ['H18','3–5, 7','Economic impact and closeout','impact','Working sample','Adjust a visitor or spending assumption and compare the estimate to observed partner data. Export a closeout summary.','Which study design and exclusions should the independent economist approve?'],
 ['H19','3–5','Citywide Event Pass','pass','Simulated service','Try a festival merchant and a neighborhood merchant in both closed-loop and network scenarios.','Which merchant network will accept redemptions citywide and handle refunds?'],
 ['H20','3–5','Partner-neutral connectors','partners','Simulated service','Inspect field mappings, record IDs and correction versions. Replay one source file and inspect the evidence history.','Which incumbents grant raw exports, API access, sandboxes and stable IDs?'],
 ['H21','4–5','RFID, access and cashless POS','partners','Simulated service','Inspect gate/hour counts, vendor sales, top-ups, refunds and settlement references.','Which hardware partner covers offline operations and on-site support?'],
 ['H22','4–5','Processing and bank reconciliation','partners','Working sample','Reconcile gross sales less refunds and fees to the processor payout and bank deposit.','Who is merchant of record, who carries card-security responsibilities and when do deposits post?'],
 ['H23','4–5','Ticketing, housing and visitor analytics','impact','Simulated service','Inspect aggregate ticket ZIP, room-night pickup, visitor origin and spending benchmarks.','Which licensed data can be used in the fall study?'],
 ['H24','4–5','Partner diligence and rights','partners','Decision needed','Inspect the selection criteria and proposed terms for data ownership, consent, corrections, exports and exit.','Which contracts already grant these rights and which need an amendment?'],
 ['H25','6–7','Hardware and site operations','ready','Planning view','Inspect each device group, operator, data output, offline fallback, cash path, spares and backup power.','Which partner supplies, tests and supports each venue?'],
 ['H26','7','April through fall delivery','overview','Planning view','Inspect the mid-April core, June integration, July operations and fall closeout.','Who accepts each phase, and on which date?'],
 ['H27','3','Seven-layer architecture','setup','Planning view','Follow the path from original storage and source evidence through records, orchestration, decisions, modules and users.','Can Kerry provide the full technical architecture for reconciliation?'],
 ['H28','1–2, 8','Audit grounding and design reference','requirements','Decision needed','Review the four original Attest panes and the decisions still open in the handoff.','Which 2024 audit recommendations, working name and attribution should appear in production?'],
 ['H29','3, 5','Compliance, grant and agency records','partners','Simulated service','Inspect registry, SAM.gov, grant award and agency document feeds as independent sources.','Which funder and agency records can be released for the pilot?']
];
const feeds=[
 ['bank','Bank settlements','Bank or authorized data provider','Bank reference, prime funding receipt, subcontractor payout and settlement date','BANK-A14-02','Bank deposit 12,000 USD. Event and invoice references match the seeded Juniper on-time case.'],
 ['sign','Signed contracts','Organizer’s e-signature provider','Contract ID, envelope, parties, amount, execution date and version','ENV-A14','Executed work order WO-A14 · Juniper Print Co. · 12,000 USD.'],
 ['registry','Certification register','City issuing registry or approved registry','Entity ID, issuer, category, verification date and expiration','REG-A14','Award snapshot and payment-date lookup. The scenario controls current versus expired evidence.'],
 ['sam','Entity verification','SAM.gov where applicable','Entity reference, source timestamp, status','ENTITY-A14','Sample entity identifier matched to Juniper Print Co.'],
 ['rfid','RFID, gate access and POS','Intellitix, Elation, Tixr, Variable Constant (candidate via contact)','Gate/hour, scans, gross sales, vendor, top-ups and refunds','POS-D1','1,280 entries at North Gate. $18,400 gross POS sales, $400 refunds and $2,100 top-ups. Top-ups are excluded from sales.'],
 ['processor','Processor settlement','Cashless partner or separate certified processor','Batch, gross amount, refunds, fees, payout and bank deposit reference','SET-D1','Gross $18,400 less $400 refunds and $360 fees equals $17,640. Sample bank deposit DEP-D1 is $17,640.'],
 ['tickets','Ticketing','The organizer’s incumbent ticketing provider','Tickets, ticket revenue and aggregate buyer ZIP','TKT-D1','2,000 sample tickets, $80,000 ticket revenue, 900 nonlocal buyer ZIPs. Buyers and attendees may differ.'],
 ['hotel','Hotel room blocks','Discover Atlanta housing provider, to confirm','Hotel, night, rooms picked up and rate','HTL-D1','140 room-nights picked up at a sample $160 rate. Room-block revenue is $22,400.'],
 ['visitors','Visitor and location analytics','Placer.ai, Zartico, Tourism Economics','Aggregate origin, counts and spend benchmark','VIS-D1','900 estimated nonlocal visitors in the illustrative study population. Spend assumption $80 per visitor, excluding lodging and tickets.'],
 ['pass','Event Pass','Citywide merchant network or open-loop program','Tokenized redemption, merchant, location type and settlement','PASS-D1','Two sample merchant profiles, one venue and one neighborhood. No card or personal data.'],
 ['compliance','Compliance system','B2Gnow, LCPtracker, PRISM where already deployed','Certification, payment assertion and program IDs','COMP-A14','Partner assertion is a reference. Bank and issuer records support the final determination.'],
 ['grant','Grant and disbursement system','Submittable, Bonterra, AmpliFund where used','Award, program, event and tranche references','GRANT-M1','Milestone M1, vendor mobilization. Funder decision required.'],
 ['agency','Agency and field documents','Agency or independent field verifier','Receipt, work performed, observation time, event and signer','FIELD-A14','Sample field receipt for installation of printed programs and wayfinding.']
];
const hardware=[
 ['Gate scanners','Ticketing provider','Entry counts by gate and hour','Offline scan queue and duplicate check'],
 ['RFID/NFC wristbands','Cashless provider','Entry and spend per hour','Offline spending limits and replay'],
 ['Vendor POS terminals','Cashless or POS provider','Vendor sales and settlement','Offline sales sync'],
 ['Cash top-up kiosks','Cashless provider / venue','Cash receipts linked to top-ups','Cash access and reconciliation'],
 ['Event Pass readers','Pass network','Merchant redemption and location','Merchant acceptance test'],
 ['Venue network','Venue IT / carriers','Feed freshness and outages','Backhaul and carrier fallback'],
 ['Backup power','Production company','Continuity record','Battery, UPS and generator test'],
 ['Spare terminals and field crew','Festival operations','Incident and replacement log','Staged spares and dispatch'],
 ['Field verifier tablets','Independent verifier','Photo, location, timestamp and sign-off','Offline field receipt queue'],
 ['Approver security keys','Platform operator','Named sign-in and approval','Hardware-backed authentication'],
 ['Command-center displays','Event operations','Current decisions and alerts','Escalation contact and fallback']
];
const phaseData=[['Mid-April','Contracts, payments, participation and first funding milestone'],['June','Readiness, ticketing and cashless feed rehearsals'],['July','Festival operations, field exceptions and reconciliation'],['Fall','Verifier closeout and economic impact study']];
const readinessSeed=[['Gate scanner rehearsal','Ticketing partner','Gate scan replay and reconciliation','verified'],['Vendor POS offline replay','Cashless partner','Offline batch and matching bank settlement','open'],['Field verifier kits','Independent verifier','Timestamped inspection and spare-device check','submitted'],['Cash top-up access','Venue operations','Accessible kiosk and reconciled cash receipt','open']];
const returnSeed=[['Neighborhood merchant enrollment','Merchant services','20 merchants',20,16,'merchants'],['Paid community placements','Community agency','12 placements',12,9,'placements'],['Community access distribution','Outreach partner','100 admissions',100,80,'admissions']];
const sourceLink='https://claude.ai/artifact/8X68Tjtz1VpE4fCyThRs9F';

