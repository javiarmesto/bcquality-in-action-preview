[Workshop](../../../README.md) · [Castellano](../../es/02-planning/README.md)

# BRI-02 · How to find missing tests in a development plan

Use al-plan-guidance to compare a feature request with a developer’s plan. Identify a defect that would pass the proposed test and write a check that would catch it.

## How to review a development plan with BCQuality

[al-plan-guidance](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-plan-guidance/SKILL.md) · 20 min · Testing

The al-plan-guidance skill checks a written plan against BCQuality practices. Use its report to find an untested requirement and design a test that would expose a faulty implementation before development begins. This skill is in preview in the workshop version.

**Existing plan → Requirement and guidance → Constraint and test**

Supply the full development-plan. The app folder helps distinguish existing behaviour from the proposal. Look for a constraint in the report that you can turn into a test. When a rule covers automated tests and the plan proposes a manual one, explain which principle carries over.

## Would the plan catch a note saved on Cancel?

Barista is a Business Central extension for managing equipment faults. Technicians want to add notes from the incident card. Today Add Comment only displays a message. The requirement lets them save or discard their note. Step 4 is the developer’s entire functional test.

**Before watching** · The agent reviews a plan before the dialog exists. Compare the buttons technicians need with the actions tested in step 4. Watch for the limitation the agent reports at the end.

- BRI-02 · 01:20 · Which action is missing from step 4?
- BRI-02 · 01:26 · What limit does the agent report?

[1 · Plan](plan.md) → [Ticket](ticket.md)

- [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143)
- [BRIIncidentCard.Page.al · L207–226](../../../app/src/Pages/BRIIncidentCard.Page.al#L207-L226)
- [BRIIncidentManagement.Codeunit.al · L52–55](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L52-L55)
- [BRIIncidentComment.Table.al · L43–43](../../../app/src/DataModel/BRIIncidentComment.Table.al#L43-L43)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [BRIIncidentComment.Table.al · L46–50](../../../app/src/DataModel/BRIIncidentComment.Table.al#L46-L50)
- [BRIIncidentManagement.Codeunit.al · L75–83](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L75-L83)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-02.mp4) · [VTT](../../../recordings/BRI-02.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

Read step 4 again. Find an implementation that would pass the test while violating the ticket. If using ALDC, check the trace for the instructions the architect read before assessing the report.

<details><summary>What happened in the recorded run</summary>

The Testing article covers automated tests. A handler simulates a UI interaction. Its execution shows that the interaction took place. To learn whether the action saved a note, inspect the history. We apply that principle to the manual test here. The ticket defines what Cancel should do.

The agent finds the existing link and flags the missing Cancel test. It reports partial coverage, having read only part of the architect instructions. The dialog is still a proposal. Saving on Cancel is a possible defect this test would miss.

</details>

## How to test that a note is saved against the right incident

Barista tracks service incidents in Business Central. Technicians want to add notes from an incident card. The plan checks that a note appears after reopening the card. To verify where the note was saved, compare what the pane displays with the rows written to the comment table.

### How to tell a display problem from a write error

You reopen the card and see the new note. What would distinguish a display issue from a write to the wrong record?

- A. Compare stored rows by key with the rows shown in the pane.
- B. Refresh the card and check for a duplicate note.

### Your exercise

At 10:00 Ana enters “A seal is missing” on I1. I2 belongs to the same customer. OK must append a single User note to I1. Cancel must leave both histories unchanged. Reset to these two User notes from the same day for each trial, with no other sessions active.

| Incident | Line | Original note | Author | Time |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Call | Ana | 09:00 |
| I2 | 10000 | Inspection | Luis | 09:05 |

**What does each hypothetical result establish?**

Choices · Meets the requirement / Violates it / Insufficient evidence

1. OK. The new text appears on I1 and there are three rows in total. That is all you know.<br>
   Prediction and reason · …
2. Cancel. Both keys and texts are unchanged. The time on I1 is now 10:00.<br>
   Prediction and reason · …
3. OK. Both rows are intact. The only addition is (I1, 20000), type User, requested text, Ana, 10:00. Each reopened card shows its own rows.<br>
   Prediction and reason · …

1. Identify each row by Incident No. and Line No. Why can both rows have the same line number?
2. Imagine a defect that leaves three rows in total after confirmation but writes the new note to the wrong incident.
3. Add step 5 to the plan. Check OK and Cancel separately. After reopening both cards, which keys, types, texts, dates and authors will you compare?

**Deliverable** · One constraint and two Given / When / Then tests. Leave the dialog unimplemented.

**Go further** · Two sessions add notes to I1. Both read 10000 as the last line before inserting. What could a final count miss? How would you test for a collision without assuming one occurred?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I check each incident separately.
- [ ] I compare identity and contents as well as counts.
- [ ] I distinguish display filtering from the write path.

[Compare with a solution](solution.md)

Plans help anticipate defects. Once there is a pull request, the author needs to know which line to change and why.

[Next · al-code-review](../03-review/README.md)
