# BRI-04 · Who owns the callback?

Barista can reassign an incident immediately. The new requirement separates asking for a handover from accepting it. Whether the offer is for Carmen alone or the whole shift, assume she may accept while it remains pending.

Use a case that works under both policies. David owns the callback and Carmen is authorised. She opens the pending request. David resolves the incident before she presses Accept. Her screen still shows an open request. What should happen when she confirms?

A transition table with initial state, action, guard, next state and owner. Include two tests and an open question.

## 1. Distinguish incident state from handover state. For each transition give the action, condition and owner. Include the case where nobody accepts.

…

## 2. Compare two orders. Commit resolution before acceptance. Then start again and reverse the order. What must the server read again each time?

…

## 3. Write two tests with expected history and one question for Support. Distinguish your proposed policy from existing Barista behaviour.

…

Optional challenge · Could someone bypass your rule by using the existing reassignment action? Where would you enforce the same policy and how would you test both routes?

## Source, line and limits

Article and section ·

AL file and line ·

Still to verify ·

- [ ] I distinguish assignment from acceptance.
- [ ] I specify a server decision for a stale screen.
- [ ] I distinguish my policy from current behaviour.
