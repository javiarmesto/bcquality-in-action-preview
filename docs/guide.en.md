[Workshop](../README.md) · [Castellano](guide.es.md)

# When would you accept a recommendation?

BCQuality is an open Microsoft project for Business Central development knowledge and reusable instructions for applying it. A team can check a change against the same source even when it switches assistants.

Imagine someone asks you to add DataClassification to a FlowField. In Barista one such calculated field counts incidents. The [Privacy article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md) explains that the platform automatically classifies FlowFields and FlowFilters as SystemMetadata. Check FieldClass before requesting a fix. The stored data behind the calculation still deserves a separate review.

## Who does what

A host such as Copilot CLI provides an agent. The agent interprets your request and reads permitted files. A **skill** gives it instructions for a task. The **plugin** makes the BCQuality skills and articles available to the host. ALDC provides optional specialist roles. Asking an agent to use two skills does not prove a separate agent reviewed its work.

## From request to evidence

```mermaid
flowchart LR
 A[Request and input] --> B[Select a skill]
 B --> C[Find articles]
 C --> D{Do they apply?}
 D -->|Yes| E[Cite and compare with AL]
 D -->|No| F[State the gap]
 E --> G[Team decision]
 F --> G
```

Entry routes a task. READ describes how to interpret articles, DO how to apply the rules and WRITE how to author knowledge. The knowledge-index.json catalogue supports metadata lookup. Read the actual text before relying on a claim. Some read-only sessions used folder discovery instead. When a report is partial, ask what was left out.

A **layer** identifies provenance. Microsoft holds guidance from its team, Community collects contributions and Custom allows local practices. A **domain** groups topics. Privacy, Security and Testing are technical examples. Inventory and Finance cover business processes. The same formula can raise separate questions about privacy and performance.

An **article** is a Markdown file with scope metadata, a rationale and sometimes examples of good and bad practice. Check version, country and technology before applying it. If the rule describes a different page type, explain the analogy and its limits.

### How to check a citation in under a minute

1. Open the [Privacy article](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md). Its metadata includes `technologies: [al]`, `bc-version: [all]` and `countries: [w1]`. It describes a general AL practice without targeting a specific localisation.
2. Compare **Best Practice** with [the cue declaration](../app/src/DataModel/BRIIncidentCue.Table.al#L13-L19). It has `FieldClass = FlowField`. That explains why the field can omit an explicit classification.
3. Return to David’s question. Those properties tell you nothing about which statuses count. Find `Status` in `CalcFormula` and trace `User ID Filter` separately. You now have a documented claim, a code inference and a question that requires observing the session.

### When the answer is incomplete

[Entry](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/entry.md) combines the goal with available inputs. If it returns `no-match`, check whether any enabled action accepts the material you supplied. Planning, for example, needs a plan. If a knowledge query runs but finds no supporting article, leave that question open. If you see `failed`, examine the failure reason before interpreting the result.

The index is generated in the BCQuality installation when missing or of uncertain freshness. If PowerShell is unavailable or generation fails, discovery can use folders. Ask which paths the agent actually read in this run. An index entry is only a lead.

## Choose the input

| What you have | Skill | What to look for |
| --- | --- | --- |
| A question | al-knowledge | An answer with an applicable citation or a stated gap |
| A written plan | al-plan-guidance, preview | A missing constraint and a test |
| A file or diff | al-code-review | Findings with scope, location and justification |
| A request alone | al-feature-design, experimental | A provisional design and open team decisions |

In the Knowledge demo, the article explains classification. The actual filter value depends on the page and session. Keep that distinction between a source, a code observation and a runtime test throughout the workshop.

[Start BRI-01](../labs/en/01-knowledge/README.md) · [Official guide](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/docs/using-bcquality.md)
