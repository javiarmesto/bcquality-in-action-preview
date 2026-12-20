[Workshop](../../../README.md) · [Castellano](../../es/03-review/README.md)

# BRI-03 · How to verify a security finding in an AL code review

Use al-code-review to examine a proposal for storing a provider’s API key. Decide which parts of the review you can support with the AL change and which require the base table definition.

## How to review an AL change with BCQuality

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

The al-code-review skill checks code against BCQuality practices. In a pull request (PR), the diff shows the lines added and removed. Start with the line the agent flags and check whether the cited rule supports the recommendation.

**PR diff → Line and applicable rule → Verifiable finding**

Set the scope. Use pr-diff for a particular change, file-path for one file or folder-path for a directory. If the agent makes a claim about a table outside the diff, ask for the table definition and symbol version before accepting that part of the report.

## The risk of storing an API key in a text field

Barista tracks equipment faults in Business Central. To send incidents to a provider, a developer proposes adding a field to sales setup. These five lines of AL are the entire change. No key has been stored and the export process is still pending.

**Before watching** · The agent questions the use of Text[250] and claims all companies would share the key. Locate the line supporting the first claim and the evidence the presenter supplies to check the second.

- BRI-03 · 00:35 · What proves the table is global?
- BRI-03 · 00:49 · Who supplies the evidence?
- BRI-03 · 00:56 · Would you change the verdict?

[Ticket](ticket.md) · [Diff](../../BRI-03.diff)

- [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-03.mp4) · [VTT](../../../recordings/BRI-03.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

Check the storage recommendation and company scope separately. This demo’s evidence note summarises the symbols for table 311. The workshop does not distribute the symbol package.

<details><summary>What happened in the recorded run</summary>

BRISalesSetupExt extends table 311. In the inspected Base Application 29.0.54011.55644 symbols, Sales & Receivables Setup omits DataPerCompany. Its default is true. Rows are company-specific. This corrects one claim by the agent. The Security guidance to use IsolatedStorage for credentials still stands. CustomerContent classifies the data.

[DataScope](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/methods-auto/datascope/datascope-option) · [DataPerCompany](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/properties/devenv-datapercompany-property) · [IsolatedStorage](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-isolated-storage)

The agent correctly questions the field but mistakenly calls the table global. The presenter supplies BC 29 symbol evidence. The agent revises the scope. That changes who could be affected. The storage concern remains.

</details>

## How to choose a credential scope in IsolatedStorage

In a Business Central extension, one person configures an API key and a different user runs the job that needs it. Each company must be able to rotate its key independently. Compare three ways to scope the credential in IsolatedStorage, the extension’s isolated store.

### What the field type tells you and when you need the table definition

A developer proposes a Text[250] field for the key. The agent objects that the table shares rows across companies. You check its definition and find that rows are company-specific. What changes in the review?

- A. We can accept the field if each company has its own account.
- B. Revise the scope explanation. Keep the objection to the field.

### Your exercise

There are two companies, A and B. Ana configures a key for A only. The job queue runs as Luis and must read its own company’s configuration. Compare three IsolatedStorage designs within one module using the same logical key and a dummy value. Both users can run the test. Start with empty storage for each design.

| DataScope | Partition within the module |
| --- | --- |
| Company | Company |
| CompanyAndUser | Company and user |
| Module | Neither company nor user |

**Where would Luis find the value Ana stored in A?**

Choices · Only in A / In both A and B / In neither

1. Write and read with CompanyAndUser.<br>
   Prediction and reason · …
2. Write and read with Module.<br>
   Prediction and reason · …
3. Write and read with Company.<br>
   Prediction and reason · …

1. Locate the field on proposed line 11. Respond to the suggestion to hide the control and keep CustomerContent.
2. Choose a scope under the new requirements. Explain how each alternative would fail. Distinguish storage scope from permission to rotate the key.
3. Design a test without printing values or contacting the provider. Start with B unconfigured. Then configure B, rotate A and check both background reads.

**Deliverable** · Write a PR comment of up to 100 words with your decision, location, rule and alternative. Add the test separately.

**Go further** · The provider offers one shared account for A and B. Company C joins tomorrow without a contract. What test would challenge a convenient choice of Module?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I identify the risk without claiming a leak.
- [ ] I distinguish classification, storage and scope.
- [ ] My test checks what the job retrieves without displaying secrets.

[Compare with a solution](solution.md)

A sound recommendation can include a faulty assumption. Next we will make design decisions before any new code exists.

[Next · al-feature-design](../04-feature/README.md)
