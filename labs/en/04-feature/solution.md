# BRI-04 · What the server must check on handover and resolution

David and Carmen open the same incident in separate sessions. He tries to resolve it and she tries to accept the handover. Compare the two possible orders and check the resulting assignee and history.

## One possible solution

**What should happen to the second operation?**

1. **Reject it**. Resolution already cancelled the handover. Carmen’s screen is out of date.
2. **Reject it**. David is no longer responsible. Resolution also needs to check the current assignment.
3. **Allow it**. She is now responsible. The earlier acceptance must remain in the history.
4. **Policy undecided**. Support must decide whether an exception exists, who may use it and what to log.

| Action | Incident | Handover | Assignee |
| --- | --- | --- | --- |
| David requests | In Progress | Pending | David |
| Carmen accepts first | In Progress | Accepted | Carmen |
| David resolves first | Resolved | Cancelled | David |
| Reject stale second action | Unchanged | Unchanged | Unchanged |

Proposal. Persist the incident, initial assignee, target, status, identities and timestamps on a request. At confirmation, in a short transaction, protect and reread the incident first and the request second, always in that order. Check actor, state and assignee before updating both records and history. Roll back together on failure. Hold no locks while a person reads the dialog.

David resolves first. ResolveIncident calls UpdateStatus. Expect one Status Change and one Resolution comment. The proposed request becomes Cancelled. Carmen’s late acceptance adds no Assignment.

Carmen accepts first. The request becomes Accepted and AssignIncident records a single Assignment. David may no longer resolve. No Status Change or Resolution is added. If the whole shift is eligible and another technician also tries to accept, only the first valid acceptance may take effect.

The resolution policy is an exercise assumption. Ask Support who can intervene if nobody responds. These tests describe a proposal.

## Go further

Find Resolve and ChangeStatus on page 50913. If you only change ResolveIncident, which path could leave a pending handover on a resolved incident?

ChangeStatus allows Resolved and calls UpdateStatus directly. From In Progress this transition is valid. Centralise the guard in a shared operation or route that option through resolution. Test both entry points, including the summary and exactly one of each expected comment type.

Checkpoint answer · **B**. AssignIncident already performs the first check. The design must explain how to map a signed-in user to a technician and handle missing mappings.

Evidence · [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50) · [Data modeling](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/business-state-must-have-a-domain-owner.md)

[Back](README.md)
