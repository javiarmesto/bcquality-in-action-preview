# BRI-01 · How to spot a faulty filter even when the count looks right

al-knowledge

Barista is a Business Central extension for managing equipment faults. Support uses the Unassigned Incidents counter to distribute work. An incident missing from that list could go unattended. Compare three AL filters and propose a condition that meets Support’s requirement.

Support wants unassigned rows in New, In Progress, Pending Customer or Pending Internal. Use only these five rows with no other filters. Write down the IDs Support expects before comparing the current formula with two proposals.

Submit the expected IDs, your selection rule and a drill-down test.

| ID | Status | Assigned To |
| --- | --- | --- |
| U1 | New | Blank |
| U2 | Pending Internal | Blank |
| U3 | New | T01 |
| U4 | Closed | Blank |
| U5 | Resolved | Blank |

Reference material · [BRI-01](README.md)

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

**Which rows would the cue count?**

Choices · U1 / U1, U2 / U1, U3 / U1, U2, U5

1. Current Unassigned Incidents formula, lines 24 and 25.<br>
   Prediction and reason · …
2. Proposal A. Keep only the New status condition.<br>
   Prediction and reason · …
3. Proposal B. Require a blank technician and reuse the status condition from My Open Incidents.<br>
   Prediction and reason · …

## 1. Identify the row missing from the current formula and explain why. Find the change that gives the right count with the wrong IDs.

…

## 2. Write one condition for Assigned To and another for Status that satisfy the requirement.

…

## 3. Design a drill-down check. What would you compare if the list showed the expected count?

…

Optional challenge · On these five rows, what differs between allowing the four agreed statuses and excluding Closed, Cancelled and Resolved? What if On Hold is added tomorrow?

## Source, line and limits

Article and section ·

AL file and line ·

Still to verify ·

- [ ] I checked status and assignment separately.
- [ ] I cited the condition excluding a row Support expects.
- [ ] I distinguish a prediction from observed Business Central behaviour.
