# BRI-02 · What should change in the history on OK and Cancel?

The plan lets technicians enter notes from an incident card. Check each test against the original histories of both incidents. Identify which row changed, who wrote it and when.

## One possible solution

**What does each hypothetical result establish?**

1. **Insufficient evidence**. An older note might have changed. The keys, author and final contents of the old rows are unknown.
2. **Violates it**. The history changed even though the count and texts match.
3. **Meets the requirement**. GetNextLineNo finds the last line for I1 and adds 10000. Line 10000 on I2 belongs to a different key.

| Action on I1 | I1 | I2 | Total |
| --- | --- | --- | --- |
| OK | Original + new | Original | 3 |
| Cancel | Original | Original | 2 |
| Fault on OK | Original | Original + new | 3 |

Constraint. Only OK can append a row and only to I1. Preserve every field of the two existing rows. The key combines incident and line. A new note on I2 would also give three rows in total.

Given the initial rows, when Ana confirms “A seal is missing” on I1 and reopens both cards, then I1 retains its note and gains a new line of type User with that text, Ana and a timestamp within the test interval. I2 retains its single original row. Without concurrent writes, GetNextLineNo predicts the key (I1, 20000).

Given the same starting rows, when Ana cancels on I1 and reopens both cards, then both collections match the baseline field for field. SubPageLink controls visibility. The record passed to AddComment determines the write. Both tests are proposals.

## Go further

Two sessions add notes to I1. Both read 10000 as the last line before inserting. What could a final count miss? How would you test for a collision without assuming one occurred?

Under that ordering both would calculate (I1, 20000). The primary key prevents duplicate keys. In a controlled test use two distinct texts, record success or failure per session and match each confirmation to its row. Check for blocking, errors or retries. The snippet alone cannot establish the runtime ordering.

Checkpoint answer · **A**. SubPageLink filters the view. AddComment takes the incident and passes its number to InsertComment. A screenshot cannot distinguish an incorrect write from an incorrect filter.

Evidence · [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143) · [Testing](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

[Back](README.md)
