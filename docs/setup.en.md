[Workshop](../README.md) · [Castellano](setup.es.md)

# Set up your workspace

## Browser only

Extract the entire ZIP. Open index.html, choose EN and start the workshop. Each lab has four views. Learn the concept, inspect the demo and code, write your solution and compare it with a worked example. Export your notes as Markdown. Your notebook stays in the browser. Use fictional data.

## Source and assistant

1. Open the **repository root** in VS Code, for example through [Barista.code-workspace](../Barista.code-workspace). Start on main. No checkout is necessary.
2. In Copilot CLI, if you need the Microsoft plugin, use `copilot plugin install microsoft/BCQuality`. Start a fresh session and check which skills are available. This follows the upstream content. For the recorded baseline see [source history](../NOTICE.md).
3. In Copilot Chat, start a new chat, select Agent and type `/bcquality:`. Check the list in that host. CLI and Chat may have different configurations. If the picker shows a different prefix, select the matching skill and paste the rest of the prompt. If unavailable, follow the recording. With Claude Code, check its own skill picker as well.
4. Open the lab prompt, check the requested files and paste it. ALDC users can select al-architect for Planning or al-reviewer for Review. A design produced by al-architect without the experimental skill is ALDC’s proposal. Attribute it accordingly.
5. Compare each claim with the relevant files. The index belongs to the BCQuality installation. If absent, follow the [upstream instructions](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/entry.md) in a writable copy. Reading the linked articles is sufficient for the exercises.

With Node.js 20 or newer, use **Terminal → Run Task → Barista** in VS Code or run the commands below from the root. They print text or create a worksheet in answers without overwriting existing work. They never submit prompts.

```sh
node tools/check.cjs
node tools/lab.cjs en 02 demo
node tools/lab.cjs en 02 prompt
node tools/lab.cjs en 02 worksheet
```

Replace 02 with 01, 03, 04-A or 04-B. To repeat a lab, start a new conversation and keep your exported notes. Use a fresh copy of the worksheet if needed.

### Review without modifying the app

Use [the five-line diff](../labs/BRI-03.diff) directly. The public workshop stays on main. To check the patch without changing any files, run `git apply --check labs/BRI-03.diff`.

## Optional BC 29 sandbox

Open **app/** as a separate AL project. Use the AL Language extension compatible with BC 29. Create your own launch configuration pointing at an isolated test sandbox, download symbols with **AL: Download Symbols** and run **AL: Package**. Verify app.json, the 50900–50949 object range and the absence of other Barista copies. The workshop app is separate from the seed. Use a demo company without private data.

If you choose to run the app, publish only main to that sandbox. You need sales setup, customer and number series permissions as well as BRI-ADMIN. Check that Sales & Receivables Setup exists. Pick a test series with an open line on the work date and enough available numbers. Open **Barista Incidents Setup Wizard**. Generate demo data only once in a clean company. Open **BRI Incidents** and find **Grinder not working**. Its initial state is In Progress, assigned to David. Resolved is the investigation scenario. Do not reset number series or delete records to repeat the workshop. Installing the baseline does not implement Add Comment, export or handover.
