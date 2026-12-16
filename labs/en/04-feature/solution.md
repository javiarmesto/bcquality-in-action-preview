# BRI-04 · Who owns the callback?

## One possible solution

| Before | Action and condition | New request state | Owner |
| --- | --- | --- | --- |
| No request | David asks | Pending | David |
| Pending | Valid acceptance | Accepted | Carmen |
| Pending | David resolves | Cancelled | David at resolution |
| Cancelled | Late acceptance | Cancelled | Unchanged |
| Pending | Deadline passes | Escalated | David until replaced |

Proposed policy. David remains responsible and the request records who initiated it. At confirmation the server must check current state, identity and permissions together. A second session cannot commit the same transition.

Test 1. David resolves first. Cancel the request and preserve the resolution. Tell Carmen the state changed. Her late acceptance neither reassigns the incident nor creates an acceptance comment.

Test 2. Carmen accepts first. Record one acceptance and one change of technician. Under this proposed policy only the current owner can resolve. The server rereads the incident, rejects David’s resolution and keeps Carmen assigned. Support must confirm that policy and decide when an unanswered request should escalate.

## Go further

Could someone bypass your rule by using the existing reassignment action? Where would you enforce the same policy and how would you test both routes?

Enforce the condition in the business logic that authorises reassignment. Try the existing action with a pending request and verify that it follows the same decision or records an authorised exception.

Checkpoint answer · **B**. Validating a target technician and authorising the current user are distinct checks. B must also prevent a second acceptance.

Evidence · [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50) · [Data modeling](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

[Back](README.md)
