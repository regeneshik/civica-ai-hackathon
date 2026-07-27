# First Workshop

Purpose: turn one messy data problem into a written ownership map and fix order.

Length: 90 minutes.

Participants: buyer, data-adjacent owner, operator closest to the workflow, and one technical person if needed. Four people is enough.

## Outputs

- One data flow map
- One list of trust breaks
- One owner map
- One AI readiness verdict
- One ranked fix order

## Agenda

### 0 to 10 minutes: Name the data flow

Ask: "Which data flow are we inspecting today?"

Write the flow in one sentence:

"[Source] becomes [record or metric] so that [team] can make [decision]."

Example:

"Website demo requests become CRM accounts so that sales can decide which leads to contact first."

### 10 to 30 minutes: Map the flow

Use five columns:

- Source
- Transformation
- System of record
- Decision
- Human owner

Do not allow "the team" as an owner. Use a named person or a named role with authority.

### 30 to 50 minutes: Find trust breaks

Ask:

- Where do records become duplicated?
- Which field creates the most argument?
- Where does manual cleanup happen?
- Which metric would leadership challenge?
- What does AI currently read from this flow?

Score each break:

- Frequency: low, medium, high
- Business effect: low, medium, high
- Owner clarity: clear, partial, absent

### 50 to 70 minutes: Governance check

For the top three breaks, answer:

- Who is accountable?
- What is their mandate?
- What happens when the data is wrong?
- Who can enforce the fix?

If any answer is missing, mark the governance status as broken.

### 70 to 85 minutes: Fix order

Rank fixes by smallest intervention first:

1. Ownership fix
2. Definition fix
3. Review rhythm
4. Technical cleanup
5. Automation or tooling

### 85 to 90 minutes: Close

Confirm what will go into the findings memo:

- Cost estimate
- Trust break list
- Owner map
- AI readiness verdict
- Recommended next step

## Materials

- Website demo: `site/demo.html`
- Findings memo template: `docs/pilot-findings-memo-template.md`
- Free pilot scope: `docs/free-pilot.md`
