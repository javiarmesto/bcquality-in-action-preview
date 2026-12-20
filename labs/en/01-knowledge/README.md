[Workshop](../../../README.md) · [Castellano](../../es/01-knowledge/README.md)

# BRI-01 · How to check a BCQuality answer against AL code

An AL review raises two questions about a Business Central counter. Does the field need an explicit data classification? Why does it still count resolved incidents? Check which question al-knowledge can answer and what you need to investigate in the formula.

## How to look up an AL rule with BCQuality

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

The al-knowledge skill looks for an answer in BCQuality articles and cites the supporting rule. Check the AL declaration to see whether the rule applies to your field. To understand the value it returns, read the formula.

**Focused question → Article and scope → Sourced answer**

The skill takes your exact question as its knowledge-query, looks for a rule, reads the full article and returns a response with its sources. If the collection cannot answer the question, record that gap. You investigate the code separately.

## Why a FlowField can still count resolved incidents

Barista is a Business Central extension for managing equipment faults. David marks an incident as resolved, but My Open Incidents still shows three. This counter is a FlowField, a field calculated when read. Inspect the AL formula. Which statuses qualify and whose incidents does it count?

**Before watching** · The agent finds no rule explaining which technician sees each incident. To see what BCQuality can answer, the presenter asks whether the calculated field needs an explicit DataClassification. That brings up a Privacy article. What does the citation establish?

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

After reading the response, open BRIIncidentCue and BRIIncidentActivities. Trace the field from CalcFormula to OnOpenPage. Note what value David needs in User ID Filter and where you could observe it. The recording reformulates the query. The prompt builds on the second question by asking about the stored fields too.

<details><summary>What happened in the recorded run</summary>

A FlowField uses CalcFormula to compute its value. A FlowFilter supplies a temporary filter on the record variable. Both are classified as SystemMetadata automatically. If the formula reads personal data, check the classification of the stored field. To explain the count, trace Assigned To to the technician code and inspect the effective filter before CalcFields.

The first lookup found no rule identifying the effective user. Asking about DataClassification surfaced a citation. The formula excludes Closed and Cancelled, so Resolved passes the status condition. OnOpenPage does not explicitly set the filter. Mapping user IDs to technicians still needs verification in two sessions.

</details>

## How to spot a faulty filter even when the count looks right

Barista is a Business Central extension for managing equipment faults. Support uses the Unassigned Incidents counter to distribute work. An incident missing from that list could go unattended. Compare three AL filters and propose a condition that meets Support’s requirement.

### What you need to validate a count

Suppose there are seven unassigned incidents. The counter shows seven and opens a list of seven rows. Which comparison would reveal a wrong incident?

- A. Compare the counter with the number of rows in the list.
- B. Compare the listed IDs with the IDs that meet Support’s requirement.

### Your exercise

Support wants unassigned rows in New, In Progress, Pending Customer or Pending Internal. Use only these five rows with no other filters. Write down the IDs Support expects before comparing the current formula with two proposals.

| ID | Status | Assigned To |
| --- | --- | --- |
| U1 | New | Blank |
| U2 | Pending Internal | Blank |
| U3 | New | T01 |
| U4 | Closed | Blank |
| U5 | Resolved | Blank |

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

**Which rows would the cue count?**

Choices · U1 / U1, U2 / U1, U3 / U1, U2, U5

1. Current Unassigned Incidents formula, lines 24 and 25.<br>
   Prediction and reason · …
2. Proposal A. Keep only the New status condition.<br>
   Prediction and reason · …
3. Proposal B. Require a blank technician and reuse the status condition from My Open Incidents.<br>
   Prediction and reason · …

1. Identify the row missing from the current formula and explain why. Find the change that gives the right count with the wrong IDs.
2. Write one condition for Assigned To and another for Status that satisfy the requirement.
3. Design a drill-down check. What would you compare if the list showed the expected count?

**Deliverable** · Submit the expected IDs, your selection rule and a drill-down test.

**Go further** · On these five rows, what differs between allowing the four agreed statuses and excluding Closed, Cancelled and Resolved? What if On Hold is added tomorrow?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I checked status and assignment separately.
- [ ] I cited the condition excluding a row Support expects.
- [ ] I distinguish a prediction from observed Business Central behaviour.

[Compare with a solution](solution.md)

You separated a documented rule from a prediction about existing code. Planning gives you a different input, a written proposal. Would its tests catch a faulty implementation?

[Next · al-plan-guidance](../02-planning/README.md)
