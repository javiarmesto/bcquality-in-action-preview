[Workshop](../../../README.md) · [Castellano](../../es/04-feature/README.md)

# BRI-04 · How to design an AL feature before planning the work

Use the experimental al-feature-design skill to decide where to store a handover request and who may accept it. Then challenge the design with two users acting on the same incident from different sessions.

## How to turn a requirement into an AL design

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

The experimental al-feature-design skill reads the feature request and the existing code. It proposes AL objects, state changes and tests and identifies decisions for the team. The recording uses the PR 293 pilot separately from the BCQuality 1.11 snapshot used in the other demos.

**User request → Objects and states → Design and open decisions**

In the design, find the owner of the state, the operation that may change it and the record left when it succeeds. Separate sourced decisions from those needing team agreement. An approved design can inform the plan you would review with Planning.

## How to hand over an incident without leaving it unassigned

Barista tracks equipment faults in Business Central. AssignIncident currently changes the technician immediately. David’s shift is ending and a customer expects his call. Support wants him to remain responsible until another technician accepts. Choose who may accept and compare that policy with the agent’s design.

**Before watching** · The agent proposes a design that has yet to be implemented. In variant A, check how the system would identify the one person authorised to accept. In B, look for what would prevent two technicians from accepting the same handover.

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
- [BRIIncidentManagement.Codeunit.al · L18–31](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L18-L31)
- [BRIIncidentManagement.Codeunit.al · L99–115](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L99-L115)
- [BRIIncidentCard.Page.al · L163–184](../../../app/src/Pages/BRIIncidentCard.Page.al#L163-L184)
- [BRIIncidentCard.Page.al · L227–246](../../../app/src/Pages/BRIIncidentCard.Page.al#L227-L246)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/business-state-must-have-a-domain-owner.md)

- A · Only Carmen may accept · [Prompt](prompt-A.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-A.mp4) · [VTT](../../../recordings/BRI-04-A.en.vtt)
- B · Any authorised technician on shift may accept · [Prompt](prompt-B.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-B.mp4) · [VTT](../../../recordings/BRI-04-B.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

Trace the operation from the card to the codeunit. Check whether the report credits AssignIncident with an identity check absent from its code. Then compare the selected policy with the other variant.

<details><summary>What happened in the recorded run</summary>

AssignIncident checks that the target technician exists and is active. The snippet does not map that code to the signed-in user. The Data Modeling article describes a Job Queue entry that may disappear when a task finishes. Apply that idea to the shift alert. Deleting it should not determine handover state. Authorisation and concurrency need separate decisions.

In A, the final follow-up corrects a mix-up between reassignment today and acceptance in the proposed design. In B, the proposed test expects a single acceptance and one assignment comment. Both scenarios still need implementation and runtime verification.

</details>

## How to prevent conflicting changes from two Business Central sessions

In Barista, an extension for managing equipment faults, David asks another technician to take over an incident. While Carmen has the request open, David resolves the fault. What should the server check when Carmen selects Accept on a screen that still shows the incident as open?

### How to verify who is accepting a handover

David offers the handover to Carmen alone. Bob, another technician, submits Carmen’s active technician code. What would prevent him from accepting as Carmen?

- A. Look up the code in BRI Support Technician and check Active.
- B. Resolve the signed-in user to a technician through a trusted mapping and compare with the recipient.

### Your exercise

Start with an In Progress incident assigned to David and a pending handover Carmen is authorised to accept. For this exercise Support proposes two rules. Only the current assignee may resolve, and resolving cancels a pending handover. David has a valid resolution summary. Both opened the card before the first change. Reset for each trial.

**What should happen to the second operation?**

Choices · Allow it / Reject it / Policy undecided

1. David resolves via ResolveIncident. Carmen tries to accept from the stale card.<br>
   Prediction and reason · …
2. Carmen accepts. David then tries to resolve from his stale card.<br>
   Prediction and reason · …
3. Carmen accepts and then resolves the issue herself with a valid summary.<br>
   Prediction and reason · …
4. Nobody responds before the shift deadline. A supervisor tries to force reassignment.<br>
   Prediction and reason · …

1. Separate the incident state from handover state. Map transitions with actor, guard, assignee and audit trail.
2. Reverse the order of acceptance and resolution. Identify what to reread and how to prevent two sessions committing against the same earlier state.
3. Write two tests. Trace AssignIncident, ResolveIncident and UpdateStatus to predict the comment types. Leave one decision for Support.

**Deliverable** · A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.

**Go further** · Find Resolve and ChangeStatus on page 50913. If you only change ResolveIncident, which path could leave a pending handover on a resolved incident?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I distinguish assignment from acceptance.
- [ ] I specify a server decision for a stale screen.
- [ ] I distinguish my policy from current behaviour.

[Compare with a solution](solution.md)

Choose one decision in your own extension. Write down what you know, the source you can open and the check still outstanding.

[Home](../../../README.md)
