# Showdue

An AFCRA-branded event funding review console from Cura Consulting Group. The prototype uses fictional event records, sample contracts and simulated approvals. No backend, secrets or live payment services are required.

## Run and deploy

Open index.html beside the source files, or run node build.cjs and open dist/index.html for a standalone version. Vercel runs the same build and serves dist. Run node finance.cjs and node vendor.cjs to verify the funding and dispute calculations.

## Review the demo

Start with Funder report and Compare events. Open an installment card to inspect its agreement, evidence and decision history. The Canopy vendor case shows how a signed payment schedule, matched deposits and an open complaint affect funding. Try contract amendment to see how a new participation target changes Peachtree’s installment. Local edits are specific to the browser.

The numbered requirements and review questions are in requirements.csv. Four sample agreements and starting-portfolio.json accompany the editable JavaScript modules. The sample funder report and presenter card are built into the published demo.
