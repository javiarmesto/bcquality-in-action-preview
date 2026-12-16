# BRI-02 · Would you approve this plan?

The plan checks that a confirmed note is visible. There are two paths in AL. SubPageLink connects the comments pane to the card. AddComment receives the record for the write. Investigate what might fail even with a correctly configured pane.

The same customer has two incidents. Enter “A seal is missing” in I1. The history of I2 must stay intact. Start each test from these fictional rows. Both have type User and the times refer to the same date.

One constraint and two Given / When / Then tests. Leave the dialog unimplemented.

| Incident | Line | Original note | Author | Time |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Call | Ana | 09:00 |
| I2 | 10000 | Inspection | Luis | 09:05 |

## 1. Identify each row by Incident No. and Line No. Why can both rows have the same line number?

…

## 2. Imagine a defect that leaves three rows in total after confirmation but writes the new note to the wrong incident.

…

## 3. Add step 5 to the plan. Check OK and Cancel separately. After reopening both cards, which keys, types, texts, dates and authors will you compare?

…

Optional challenge · Deleting an old note and inserting a new one on Cancel preserves the total. Which comparison would detect that even if the line number were reused?

## Source, line and limits

Article and section ·

AL file and line ·

Still to verify ·

- [ ] I check each incident separately.
- [ ] I compare identity and contents as well as counts.
- [ ] I distinguish display filtering from the write path.
