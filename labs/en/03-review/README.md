[Workshop](../../../README.md) · [Castellano](../../es/03-review/README.md)

# BRI-03 · Would you block this five-line PR?

Which parts of a review would you defend in front of the pull request author?

## Review code

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

A pull request (PR) proposes a change. Its diff shows which lines would change. al-code-review checks those lines against relevant practices. Ask for the location, rule, risk and an alternative. Verify each claim about the environment separately.

**PR diff → Security rule → Verifiable review comment**

## Guided demo

Barista needs to send incidents to a provider. The pull request proposes storing its API key in sales setup. The five lines shown are the entire change. The export is still pending. What can you prove from this diff?

The Security article recommends IsolatedStorage for secrets. CustomerContent classifies data and hiding a control affects presentation. Base table 311, Sales & Receivables Setup, omits DataPerCompany in Base Application 29.0.54011.55644 symbols. Its default is true. The table stores separate company data. A shared provider account remains an open question.

[DataPerCompany](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/properties/devenv-datapercompany-property) · [IsolatedStorage](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-isolated-storage)

**Before watching** · Separate two claims in the recording. The agent questions where the key would be stored and says all companies would see the same data. What evidence does each claim need?

- BRI-03 · 00:35 · What proves the table is global?
- BRI-03 · 00:49 · Who supplies the evidence?
- BRI-03 · 00:56 · Would you change the verdict?

[Ticket](ticket.md) · [Diff](../../BRI-03.diff)

- [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12)
- [Reference article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-03.mp4) · [VTT](../../../recordings/BRI-03.en.vtt)

Inspect the files in order. Use the prompt in a fresh session or follow the Spanish recording with the English cues.

<details><summary>What happened in the recorded run</summary>

The agent correctly questions the field but mistakenly calls the table global. The presenter supplies BC 29 symbol evidence. The agent revises the scope. That changes who could be affected. The storage concern remains.

</details>

## From demo to exercise

The first review questioned storing the key in an ordinary field. The agent then corrected a claim about the table. Respond to the author’s alternative without repeating that assumption.

The table is per company. What decision remains?

- A. None. The table decides who shares an account.
- B. Confirm whether companies share the provider account.

## Your exercise

The author offers to hide the page control, keep CustomerContent and let a background job read the key. Respond as the reviewer. The diff proposes a sales setup field. The provider has yet to confirm whether companies share an account.

1. The first added line would be line 11 of the proposed file. Explain what each measure protects and what risk remains.
2. Compare separate accounts with a shared account across two companies. What would you ask about rotation before choosing storage scope?
3. Design a background test with two companies and fictional values. Include a missing value in one company. Never print values or contact the provider.

**Deliverable** · A PR comment of up to 100 words with a decision, line, source, alternative and open question. Add the test separately.

**Go further** · An administrator rotates the key. A job runs under a different identity. What breaks if storage belongs only to the user who entered it?

Before opening the solution, work on paper or copy [worksheet.md](worksheet.md).

- [ ] I identify the risk without claiming a leak.
- [ ] I distinguish classification, storage and scope.
- [ ] My test checks what the job retrieves without displaying secrets.

[Compare with a solution](solution.md)

A sound recommendation can include a faulty assumption. Next we will make design decisions before any new code exists.

[Next · al-feature-design](../04-feature/README.md)
