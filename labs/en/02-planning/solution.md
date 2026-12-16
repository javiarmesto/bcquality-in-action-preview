# BRI-02 · Would you approve this plan?

## One possible solution

| Action on I1 | I1 | I2 | Total |
| --- | --- | --- | --- |
| OK | Original + new | Original | 3 |
| Cancel | Original | Original | 2 |
| Fault on OK | Original | Original + new | 3 |

Constraint. Only OK can append a row and only to I1. Preserve every field of the two existing rows. The key combines incident and line. A new note on I2 would also give three rows in total.

Given the initial rows, when Ana confirms “A seal is missing” on I1 and reopens both cards, then I1 retains its note and gains a new line of type User with that text, Ana and a timestamp within the test interval. I2 retains its single original row.

Given the same starting rows, when Ana cancels on I1 and reopens both cards, then both collections match the baseline field for field. SubPageLink controls visibility. The record passed to AddComment determines the write. Both tests are proposals.

## Go further

Deleting an old note and inserting a new one on Cancel preserves the total. Which comparison would detect that even if the line number were reused?

Keep a snapshot of every row keyed by its composite key and compare all values. To detect deletion and reinsertion with identical values, also compare system record identity or capture the operations during the test.

Checkpoint answer · **A**. The pane filters on Incident No. To verify the write, trace the record passed to AddComment.

Evidence · [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143) · [Testing](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

[Back](README.md)
