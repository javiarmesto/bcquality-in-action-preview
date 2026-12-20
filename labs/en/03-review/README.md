[Workshop](../../../README.md) · [Castellano](../../es/03-review/README.md)

# BRI-03 · Would you block this five-line PR?

The assistant wants to block a proposed change. How would you judge the finding?

## Review code

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

al-code-review checks an AL change against relevant practices. A pull request (PR) proposes merging code. Its diff shows which lines were added or removed. To defend a finding, identify the line, explain its effect and verify the cited rule.

**PR diff → Line and applicable rule → Verifiable finding**

Set the scope. Use pr-diff for a particular change, file-path for one file or folder-path for a directory. If the agent makes a claim about a table outside the diff, ask for the table definition and symbol version before accepting that part of the report.

## Guided demo

Barista needs to send incidents to a provider. The pull request proposes storing its API key in sales setup. The five lines shown are the entire change. The export is still pending. What can you prove from this diff?

**Before watching** · Separate two claims in the recording. The agent questions where the key would be stored and says all companies would see the same data. What evidence does each claim need?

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

## From demo to exercise

This PR proposes storing a provider API key in a Text[250] field. The author suggests hiding the page control and retaining CustomerContent. The agent challenges the storage choice and claims that the table shares rows across companies. The BC 29 symbols contradict the latter claim.

After removing the claim “the table is global”, what changes in the review?

- A. We can accept the field if each company has its own account.
- B. Revise the scope explanation. Keep the objection to the field.

## Your exercise

New information for this exercise. A and B rotate keys independently. Ana configures A only. The job queue runs as Luis and must read its own company’s configuration. Compare three IsolatedStorage designs within one module using the same logical key and a dummy value. Both users can run the test. Start with empty storage for each design.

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
