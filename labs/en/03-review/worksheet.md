# BRI-03 · How to choose a credential scope in IsolatedStorage

al-code-review

In a Business Central extension, one person configures an API key and a different user runs the job that needs it. Each company must be able to rotate its key independently. Compare three ways to scope the credential in IsolatedStorage, the extension’s isolated store.

There are two companies, A and B. Ana configures a key for A only. The job queue runs as Luis and must read its own company’s configuration. Compare three IsolatedStorage designs within one module using the same logical key and a dummy value. Both users can run the test. Start with empty storage for each design.

Write a PR comment of up to 100 words with your decision, location, rule and alternative. Add the test separately.

| DataScope | Partition within the module |
| --- | --- |
| Company | Company |
| CompanyAndUser | Company and user |
| Module | Neither company nor user |

Reference material · [BRI-03](README.md)

**Where would Luis find the value Ana stored in A?**

Choices · Only in A / In both A and B / In neither

1. Write and read with CompanyAndUser.<br>
   Prediction and reason · …
2. Write and read with Module.<br>
   Prediction and reason · …
3. Write and read with Company.<br>
   Prediction and reason · …

## 1. Locate the field on proposed line 11. Respond to the suggestion to hide the control and keep CustomerContent.

…

## 2. Choose a scope under the new requirements. Explain how each alternative would fail. Distinguish storage scope from permission to rotate the key.

…

## 3. Design a test without printing values or contacting the provider. Start with B unconfigured. Then configure B, rotate A and check both background reads.

…

Optional challenge · The provider offers one shared account for A and B. Company C joins tomorrow without a contract. What test would challenge a convenient choice of Module?

## Source, line and limits

Article and section ·

AL file and line ·

Still to verify ·

- [ ] I identify the risk without claiming a leak.
- [ ] I distinguish classification, storage and scope.
- [ ] My test checks what the job retrieves without displaying secrets.
