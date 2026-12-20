# BRI-01 · Why two AL filters can return the same count

Support needs pending incidents with no technician. Compare the IDs each filter returns. This can reveal a missing incident even when the count looks right.

## One possible solution

**Which rows would the cue count?**

1. **U1**. U2 and U5 have no technician, but the required status is New. U3 has an assignee.
2. **U1, U3**. Dropping the Assigned To condition lets U3 in. The total happens to match what Support expects.
3. **U1, U2, U5**. Excluding Closed and Cancelled still lets U5 in. Support considers Resolved incidents finished.

| ID | Support | AL | Reason |
| --- | --- | --- | --- |
| U1 | Yes | Yes | New and unassigned |
| U2 | Yes | No | Pending Internal is not New |
| U3 | No | No | T01 assigned |
| U4 | No | No | Closed |
| U5 | No | No | Resolved |

Support expects U1 and U2 (2). The formula predicts just U1 (1). In BRIIncidentCue.Table.al, L24 requires blank Assigned To and L25 restricts status to New. U2 fails on status, U3 on assignment and both U4 and U5 on status. The Privacy article cannot decide which states Support wants.

Require a blank Assigned To and one of the four agreed statuses. With the five rows isolated, open the cue and compare the list filters and IDs with {U1, U2}. Proposal A returns {U1, U3}. Both counts are 2. DrillDownPageId identifies the page, but the filters it receives still need checking.

## Go further

On these five rows, what differs between allowing the four agreed statuses and excluding Closed, Cancelled and Resolved? What if On Hold is added tomorrow?

Both predicates give the same result today. The exclusion list would automatically include On Hold. Add a hypothetical unassigned U6 in that state and agree with Support whether to count it before changing the rule.

Checkpoint answer · **B**. The counter and list could use the same faulty filter. Work out which rows qualify from their status and assignment independently. Then compare the IDs.

Evidence · [BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26) · [Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

[Back](README.md)
