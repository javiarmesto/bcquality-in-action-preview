# BRI-02 · How to test that a note is saved against the right incident

al-plan-guidance

Barista tracks service incidents in Business Central. Technicians want to add notes from an incident card. The plan checks that a note appears after reopening the card. To verify where the note was saved, compare what the pane displays with the rows written to the comment table.

At 10:00 Ana enters “A seal is missing” on I1. I2 belongs to the same customer. OK must append a single User note to I1. Cancel must leave both histories unchanged. Reset to these two User notes from the same day for each trial, with no other sessions active.

One constraint and two Given / When / Then tests. Leave the dialog unimplemented.

| Incident | Line | Original note | Author | Time |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Call | Ana | 09:00 |
| I2 | 10000 | Inspection | Luis | 09:05 |

Reference material · [BRI-02](README.md)

**What does each hypothetical result establish?**

Choices · Meets the requirement / Violates it / Insufficient evidence

1. OK. The new text appears on I1 and there are three rows in total. That is all you know.<br>
   Prediction and reason · …
2. Cancel. Both keys and texts are unchanged. The time on I1 is now 10:00.<br>
   Prediction and reason · …
3. OK. Both rows are intact. The only addition is (I1, 20000), type User, requested text, Ana, 10:00. Each reopened card shows its own rows.<br>
   Prediction and reason · …

## 1. Identify each row by Incident No. and Line No. Why can both rows have the same line number?

…

## 2. Imagine a defect that leaves three rows in total after confirmation but writes the new note to the wrong incident.

…

## 3. Add step 5 to the plan. Check OK and Cancel separately. After reopening both cards, which keys, types, texts, dates and authors will you compare?

…

Optional challenge · Two sessions add notes to I1. Both read 10000 as the last line before inserting. What could a final count miss? How would you test for a collision without assuming one occurred?

## Source, line and limits

Article and section ·

AL file and line ·

Still to verify ·

- [ ] I check each incident separately.
- [ ] I compare identity and contents as well as counts.
- [ ] I distinguish display filtering from the write path.
