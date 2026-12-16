[Workshop](../../../README.md) · [Castellano](../../es/04-feature/README.md)

# BRI-04 · Who owns the callback?

What does the team need to decide before a new feature has a plan or a diff?

## Design a feature

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

al-feature-design starts with a request and the repository. It proposes objects, data changes and open decisions. The recording uses an experimental pilot separate from BCQuality 1.11. Its output is a proposal to discuss before planning.

**User request → Objects and states → Design and open decisions**

## Guided demo

David’s shift is ending and a customer expects a call. Today AssignIncident changes technicians immediately. Support wants David to remain responsible until someone accepts. Choose who can take over and consider what the server should reject.

AssignIncident checks that the target code belongs to an active technician. The procedure itself does not tie the signed-in user to the recipient. ResolveIncident changes incident status. The handover request would be a new record. The Data Modeling article covers deleting dependent rows with an owning record. It cannot settle permissions or concurrency.

**Before watching** · Pick a recording. In A watch who may accept. In B consider two authorised technicians acting at the same time. Neither handover is implemented.

- BRI-04-A · 01:03 · What is proposed for Bob?
- BRI-04-A · 01:27 · Is a proposal confused with code?
- BRI-04-A · 01:36 · What does the agent correct?
- BRI-04-B · 00:53 · What would a request create?
- BRI-04-B · 01:00 · What must happen only once?

[Ticket](ticket.md)

- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [BRIIncidentManagement.Codeunit.al · L57–68](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L57-L68)
- [BRIIncident.Table.al · L95–100](../../../app/src/DataModel/BRIIncident.Table.al#L95-L100)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

- A · Only Carmen may accept · [Prompt](prompt-A.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-A.mp4) · [VTT](../../../recordings/BRI-04-A.en.vtt)
- B · Any authorised technician on shift may accept · [Prompt](prompt-B.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-B.mp4) · [VTT](../../../recordings/BRI-04-B.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

In A, the final follow-up corrects a mix-up between reassignment today and acceptance in the proposed design. In B, the proposed test expects a single acceptance and one assignment comment. Both scenarios still need implementation and runtime verification.

</details>

## From demo to exercise

Barista can reassign an incident immediately. The new requirement separates asking for a handover from accepting it. Whether the offer is for Carmen alone or the whole shift, assume she may accept while it remains pending.

Is it enough to check that Carmen is an active technician?

- A. Yes, it proves who pressed Accept.
- B. We must also check that the caller may accept this request.

## Your exercise

Use a case that works under both policies. David owns the callback and Carmen is authorised. She opens the pending request. David resolves the incident before she presses Accept. Her screen still shows an open request. What should happen when she confirms?

1. Distinguish incident state from handover state. For each transition give the action, condition and owner. Include the case where nobody accepts.
2. Compare two orders. Commit resolution before acceptance. Then start again and reverse the order. What must the server read again each time?
3. Write two tests with expected history and one question for Support. Distinguish your proposed policy from existing Barista behaviour.

**Deliverable** · A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.

**Go further** · Could someone bypass your rule by using the existing reassignment action? Where would you enforce the same policy and how would you test both routes?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I distinguish assignment from acceptance.
- [ ] I specify a server decision for a stale screen.
- [ ] I distinguish my policy from current behaviour.

[Compare with a solution](solution.md)

Choose one decision in your own extension. Write down what you know, the source you can open and the check still outstanding.

[Home](../../../README.md)
