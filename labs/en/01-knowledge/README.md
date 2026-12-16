[Workshop](../../../README.md) · [Castellano](../../es/01-knowledge/README.md)

# BRI-01 · What does “My Open Incidents” count?

Can an article explain why David still sees a resolved incident in his count?

## Look up a rule

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

Use al-knowledge to ask a specific AL question and request the article behind the answer. There are two separate questions here. One concerns classification of a calculated field. The other depends on the Barista formula and the person opening the page.

**AL question → Relevant article → Citation and limits**

## Guided demo

Support wants to count only outstanding incidents for the signed-in technician. David resolves one and the count stays the same. Read My Open Incidents. Resolved and Closed are distinct states. Which one does the formula exclude?

A FlowField calculates a value using CalcFormula. The User ID Filter FlowFilter holds a temporary criterion. Both are automatically classified as SystemMetadata. That tells us nothing about technician identity. Look in OnOpenPage for a filter assignment before CalcFields.

**Before watching** · Watch why the query changes. The Privacy article explains field classification. To work out which rows count, you need to read AL.

- BRI-01 · 01:14 · Are equal totals enough?
- BRI-01 · 01:38 · What does the citation support?

[Ticket](ticket.md)

- [BRIIncidentCue.Table.al · L13–19](../../../app/src/DataModel/BRIIncidentCue.Table.al#L13-L19)
- [BRIIncidentActivities.Page.al · L70–84](../../../app/src/Pages/BRIIncidentActivities.Page.al#L70-L84)
- [BRIIncidentCue.Table.al · L34–38](../../../app/src/DataModel/BRIIncidentCue.Table.al#L34-L38)
- [BRIIncidentStatus.Enum.al · L6–12](../../../app/src/DataModel/BRIIncidentStatus.Enum.al#L6-L12)
- [BRIIncident.Table.al · L95–100](../../../app/src/DataModel/BRIIncident.Table.al#L95-L100)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentList.Page.al · L66–71](../../../app/src/Pages/BRIIncidentList.Page.al#L66-L71)
- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [BRIIncidentActivities.Page.al · L22–27](../../../app/src/Pages/BRIIncidentActivities.Page.al#L22-L27)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-01.mp4) · [VTT](../../../recordings/BRI-01.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

The first lookup found no rule identifying the effective user. Asking about DataClassification surfaced a citation. The formula excludes Closed and Cancelled, so Resolved passes the status condition. OnOpenPage does not explicitly set the filter. Mapping user IDs to technicians still needs verification in two sessions.

</details>

## From demo to exercise

The demo traced My Open Incidents. We read the formula to identify qualifying records. The Privacy article answered a different question about calculated field classification. Apply that distinction to a second cue.

Can the Privacy article tell you whose incidents David sees?

- A. Yes, the filter is called User ID Filter.
- B. It documents classification. We need to check the effective filter.

## Your exercise

Apply the same reasoning to Unassigned Incidents. Support wants unassigned incidents in New, In Progress, Pending Customer or Pending Internal. Work only with these four fictional records.

| ID | Status | Assigned To |
| --- | --- | --- |
| U1 | New | Blank |
| U2 | Pending Internal | Blank |
| U3 | New | T01 |
| U4 | Closed | Blank |

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

1. Add two columns per ID. Apply the Support requirement before reading AL. Then apply both formula conditions.
2. Predict both totals and cite the line behind each mismatch.
3. The cue displays a number. Predict which IDs should appear when it opens and describe how to compare the list with your predicted rows.

**Deliverable** · Four justified predictions, two totals and one proposed drill-down test.

**Go further** · Two users get equal counts. Can you construct two different sets of IDs that show why the matching totals alone cannot prove the filter is missing?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I checked status and assignment separately.
- [ ] I cited the condition excluding a row Support expects.
- [ ] I distinguish a prediction from observed Business Central behaviour.

[Compare with a solution](solution.md)

You separated a documented rule from a prediction about existing code. Planning gives you a different input, a written proposal. Would its tests catch a faulty implementation?

[Next · al-plan-guidance](../02-planning/README.md)
