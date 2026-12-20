# BRI-03 · How to share a credential across users within one company

One person sets up an API key for a company and another needs it in a background job. Check which scopes allow that read without making the same value available in another company.

## One possible solution

**Where would Luis find the value Ana stored in A?**

1. **In neither**. Even in A, Luis reads his own user partition. Ana wrote to hers.
2. **In both A and B**. The same logical key resolves across the module. B could receive A’s configuration.
3. **Only in A**. Company partitions the value. Changing identity within A keeps the scope. B has no configuration.

| Scope | Luis in A | Luis in B | Decision |
| --- | --- | --- | --- |
| CompanyAndUser | Missing | Missing | Fails in A |
| Module | Value A | Value A | Crosses companies |
| Company | Value A | Missing | Meets requirement |

Request changes to BRISalesSetupExt.TableExt.al, proposed line 11, field 50901. Hiding a control affects the UI and CustomerContent classifies the data. The Security article recommends IsolatedStorage for credentials. Independent rotation and a different reader identity call for DataScope::Company. Restrict the rotation operation to authorised staff.

Proposed test. With A configured and B empty, Luis must retrieve the expected dummy value in A and detect missing configuration in B. Configure B and rotate A. Compare internally to verify A reads the new value and B keeps its own. Log only the comparison outcomes. No export was run.

## Go further

The provider offers one shared account for A and B. Company C joins tomorrow without a contract. What test would challenge a convenient choice of Module?

Run the same operation from C. It must be rejected before the credential is used. Module alone cannot distinguish C from A or B. Define company authorisation and check who may rotate the shared credential.

Checkpoint answer · **B**. Company-specific tables separate records. You still need to justify the storage mechanism and the identity that can retrieve a credential.

Evidence · [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12) · [Security](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

[Back](README.md)
