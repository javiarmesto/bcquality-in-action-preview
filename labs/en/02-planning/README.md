[Workshop](../../../README.md) · [Castellano](../../es/02-planning/README.md)

# BRI-02 · Would you approve this plan?

How would you spot a flaw in a dialog before anyone builds it?

## Challenge a plan

[al-plan-guidance](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-plan-guidance/SKILL.md) · 20 min · Testing

al-plan-guidance reviews a written plan before development. It is a preview in this workshop. Match each requirement to an observable check. A constraint describes what must hold. A test describes how to detect a violation.

**Existing plan → Requirement and guidance → Constraint and test**

## Guided demo

In Barista, Add Comment just shows a message. The plan would let a technician enter a note, save it with OK or discard it with Cancel. Step 4 is the entire functional test proposed for this change.

The Testing article recommends checking the outcome of an action. The ticket defines the outcome that matters. SubPageLink filters visible notes. AddComment receives the incident to write to. A correctly filtered pane cannot guarantee a correctly targeted write.

**Before watching** · Watch for two separate questions. What does the card already do? What behaviour did the author forget to test?

- BRI-02 · 01:20 · Which action is missing from step 4?
- BRI-02 · 01:26 · What limit does the agent report?

[1 · Plan](plan.md) → [Ticket](ticket.md)

- [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143)
- [BRIIncidentCard.Page.al · L207–226](../../../app/src/Pages/BRIIncidentCard.Page.al#L207-L226)
- [BRIIncidentManagement.Codeunit.al · L52–55](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L52-L55)
- [BRIIncidentComment.Table.al · L43–43](../../../app/src/DataModel/BRIIncidentComment.Table.al#L43-L43)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [BRIIncidentComment.Table.al · L46–50](../../../app/src/DataModel/BRIIncidentComment.Table.al#L46-L50)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-02.mp4) · [VTT](../../../recordings/BRI-02.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

The agent finds the existing link and flags the missing Cancel test. It reports partial coverage, having read only part of the architect instructions. The dialog is still a proposal. Saving on Cancel is a possible defect this test would miss.

</details>

## From demo to exercise

The plan checks that a confirmed note is visible. There are two paths in AL. SubPageLink connects the comments pane to the card. AddComment receives the record for the write. Investigate what might fail even with a correctly configured pane.

What does SubPageLink control on the card?

- A. Which comments appear when the incident opens.
- B. Which incident will always receive a new note.

## Your exercise

The same customer has two incidents. Enter “A seal is missing” in I1. The history of I2 must stay intact. Start each test from these fictional rows. Both have type User and the times refer to the same date.

| Incident | Line | Original note | Author | Time |
| --- | --- | --- | --- | --- |
| I1 | 10000 | Call | Ana | 09:00 |
| I2 | 10000 | Inspection | Luis | 09:05 |

1. Identify each row by Incident No. and Line No. Why can both rows have the same line number?
2. Imagine a defect that leaves three rows in total after confirmation but writes the new note to the wrong incident.
3. Add step 5 to the plan. Check OK and Cancel separately. After reopening both cards, which keys, types, texts, dates and authors will you compare?

**Deliverable** · One constraint and two Given / When / Then tests. Leave the dialog unimplemented.

**Go further** · Deleting an old note and inserting a new one on Cancel preserves the total. Which comparison would detect that even if the line number were reused?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I check each incident separately.
- [ ] I compare identity and contents as well as counts.
- [ ] I distinguish display filtering from the write path.

[Compare with a solution](solution.md)

Plans help anticipate defects. Once there is a pull request, the author needs to know which line to change and why.

[Next · al-code-review](../03-review/README.md)
