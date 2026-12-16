# BRI-01 · What does “My Open Incidents” count?

## One possible solution

| ID | Support | AL | Reason |
| --- | --- | --- | --- |
| U1 | Yes | Yes | New and unassigned |
| U2 | Yes | No | Pending Internal is not New |
| U3 | No | No | T01 assigned |
| U4 | No | No | Closed |

Support expects U1 and U2 (2). The formula predicts just U1 (1). In BRIIncidentCue.Table.al, L24 requires blank Assigned To and L25 restricts status to New. U2 fails on status, U3 on assignment and U4 on status. The Privacy article cannot decide which states Support wants.

With the four records isolated, open the cue and note the count, list filters and IDs. Compare the list first with {U1} and then with {U1, U2}. DrillDownPageId identifies a destination page. Its effective filters still need verification.

## Go further

Two users get equal counts. Can you construct two different sets of IDs that show why the matching totals alone cannot prove the filter is missing?

Lists {U1, U2} and {U3, U4} have the same size. Totals cannot prove identical filters. Record the expected technician code for each user and compare the returned rows with that prediction.

Checkpoint answer · **B**. Naming a field does not set it. Assigned To stores a technician code. Compare the record IDs as well as the counts in two sessions.

Evidence · [BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26) · [Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

[Back](README.md)
