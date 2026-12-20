# BCQuality in Action

**English** · [Castellano](README.es.md)

[Interactive presentation](https://javiarmesto.github.io/bcquality-in-action-preview/#en/talk/1) · [Barista labs](https://javiarmesto.github.io/bcquality-in-action-preview/#en/labs) · [Download ZIP](https://github.com/javiarmesto/bcquality-in-action-preview/archive/refs/heads/main.zip)

**BCQuality Task Force** is the interactive session. Move with the arrow keys or choose a slide. On each case, watch the recorded run, try the optional arcade challenge or open the exercise. Return from the lab to the same case. The four skill introductions are [Knowledge](https://javiarmesto.github.io/bcquality-in-action-preview/#en/talk/9), [Planning](https://javiarmesto.github.io/bcquality-in-action-preview/#en/talk/11), [Review](https://javiarmesto.github.io/bcquality-in-action-preview/#en/talk/13) and [Feature Design](https://javiarmesto.github.io/bcquality-in-action-preview/#en/talk/15).

BCQuality brings together Business Central development practices. Learn how to check an assistant’s recommendations against the sources and your AL code. All four labs use Barista, an extension that helps technicians manage coffee machine faults.

**Start in two minutes.** Download the repository ZIP, extract it and open [index.html](index.html) in a browser. Select EN or ES. If you are reading on GitHub, follow the Markdown links below. The interactive reader runs from the extracted folder. Keep the recordings and workshop folders beside it.

No account, paid assistant, server or sandbox is needed for the exercises. Budget about **70 minutes** at your own pace. Familiarity with AL tables and pages helps. New to BCQuality? Start with [the field guide](docs/guide.en.md).

| Lab | What the demo shows | What you will produce |
| --- | --- | --- |
| [01 · Knowledge](labs/en/01-knowledge/README.md) · 15 min | Why a FlowField can still count resolved incidents | A comparison of three filters on five rows and a drill-down test |
| [02 · Planning](labs/en/02-planning/README.md) · 20 min | Would the plan catch a note saved on Cancel? | A constraint and two tests for comments on different incidents |
| [03 · Review](labs/en/03-review/README.md) · 15 min | The risk of storing an API key in a text field | A PR comment and a company isolation test |
| [04 · Feature Design](labs/en/04-feature/README.md) · 20 min | How to hand over an incident without leaving it unassigned | A state table and two tests for a stale screen |

Each lab goes from a rule to the source files, a recorded Copilot CLI run, a new problem and a worked solution. Check your predictions before writing your proposal. The site explains each answer and retains your choices when you switch languages. You make the final case for your decision. The five recordings retain their Spanish terminal output. The reader offers timed English and Spanish explanations. These cues summarise key steps. They are not verbatim translations.

New to BCQuality? Start with the presentation. Experienced AL developers can jump to a case and try its optional challenge. Select a timestamp to pause the video on a claim you can check.

## Choose a way to work

- **Offline.** Use the reader or the Markdown files. Write in the notebook and export Markdown before closing it. The browser may restrict storage for local files. The checkboxes record self-assessment only.
- **With an assistant.** Follow [setup and evidence](docs/setup.en.md). Open [Barista.code-workspace](Barista.code-workspace) in VS Code. Use the lab prompt in a new chat. ALDC is optional.
- **With Business Central.** The [BC 29 application](app/app.json) is optional. Only use an isolated demo sandbox. The static exercises need no deployment.
- **Run a workshop.** See the [facilitator guide](docs/teach.en.md). To contribute, see [CONTRIBUTING](CONTRIBUTING.md).

The recorded AL feature design pilot was separate from the workshop's 1.11 baseline. The [adapter in upstream source](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) is experimental. Check what your host exposes.

[Source history and reuse](NOTICE.md) · [Microsoft BCQuality](https://github.com/microsoft/BCQuality) · [Recording guide](recordings/README.md)

[Javier Armesto · @javiarmesto](https://github.com/javiarmesto)
