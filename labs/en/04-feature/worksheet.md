# BRI-04 · How to prevent conflicting changes from two Business Central sessions

al-feature-design

In Barista, an extension for managing equipment faults, David asks another technician to take over an incident. While Carmen has the request open, David resolves the fault. What should the server check when Carmen selects Accept on a screen that still shows the incident as open?

Start with an In Progress incident assigned to David and a pending handover Carmen is authorised to accept. For this exercise Support proposes two rules. Only the current assignee may resolve, and resolving cancels a pending handover. David has a valid resolution summary. Both opened the card before the first change. Reset for each trial.

A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.

Reference material · [BRI-04](README.md)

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

## 1. Separate the incident state from handover state. Map transitions with actor, guard, assignee and audit trail.

…

## 2. Reverse the order of acceptance and resolution. Identify what to reread and how to prevent two sessions committing against the same earlier state.

…

## 3. Write two tests. Trace AssignIncident, ResolveIncident and UpdateStatus to predict the comment types. Leave one decision for Support.

…

Optional challenge · Find Resolve and ChangeStatus on page 50913. If you only change ResolveIncident, which path could leave a pending handover on a resolved incident?

## Source, line and limits

Article and section ·

AL file and line ·

Still to verify ·

- [ ] I distinguish assignment from acceptance.
- [ ] I specify a server decision for a stale screen.
- [ ] I distinguish my policy from current behaviour.
