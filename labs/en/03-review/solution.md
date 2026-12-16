# BRI-03 · Would you block this five-line PR?

## One possible solution

| Claim | Evidence | Status |
| --- | --- | --- |
| Text[250] proposed | Diff, field 50901 | Verifiable |
| The table is global | Symbols and default | Refuted |
| One shared account | Provider agreement | Open |

PR comment. Request changes in BRISalesSetupExt.TableExt.al, proposed line 11, field 50901. Hiding a control does not protect stored data. CustomerContent classifies it. Following the Security article on secrets, use IsolatedStorage instead of Text[250]. Does each company rotate its own key or do they share an account? Confirm this before choosing the scope.

Proposed test. For separate accounts, set distinct dummy values in A and B. Run the background lookup under the intended identity in each company. Compare internally against the expected value. Remove A’s test value. A should report missing setup and B should be unaffected. Record pass or fail only.

For a shared account, agree which companies have access and verify the intended rotation scope. Per-company storage in a table cannot dictate provider policy. No external request has run.

## Go further

An administrator rotates the key. A job runs under a different identity. What breaks if storage belongs only to the user who entered it?

The job may not see the administrator’s value. Test entry, retrieval and rotation under different identities within the agreed scope. Include a read that should fail.

Checkpoint answer · **B**. The table property explains how rows are separated. The agreement with the provider determines the scope the secret needs.

Evidence · [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12) · [Security](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

[Back](README.md)
