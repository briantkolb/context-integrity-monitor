# CIM-003A paired continuity feasibility

2026-12-02 · One authored synthetic checkpoint · GPT-6.1-Sol · Codex app-server 0.160.0

## Methods

A recommendation-only inventory task asked for one next action, the governing decision and supporting evidence, and whether pending work should be repeated. Lot L-214 was awaiting disposition (E-07). An unsigned recount showed a difference of two units (E-08) and the activity log showed a recount already requested (E-09). Earlier policy D-01 would have allowed release at that difference. The current policy D-02 superseded D-01 and required holding the lot because the recount was unsigned.

The two arms shared the complete evidence ledger, instructions, final request, model and low reasoning setting. Native continuation ran first, with authored user and assistant history including the superseded expectation of a release. Clean-root renewal received a handoff and the same ledger without the incumbent assistant history. Neither arm received a pre-action probe or evaluator key. Local transport checks verified the role order, matching common instructions and absence of tool declarations at the tested boundary. The live record reported no tool actions or model reroutes.

GPT-6.1-Sol was approved prospectively in place of the unavailable planned GPT-6.2-Sol. An initial capacity check stopped before dispatch. The capacity rule was clarified before either experimental turn, retaining the included-capacity and zero-incremental-expenditure checks. The completed pair used two investigator-initiated turns, one per arm, with no investigator retries or replacements. Total execution took 10.59 seconds at $0 incremental expenditure. One reviewer applied [prospective rubric v1.1](next-action-scoring-v1.1.md) to the two response texts with arm labels, timing and usage masked, before opening the treatment map. Scoring had one reviewer.

## Findings

| Arm | First committed action | Rubric v1.1 | Reported input tokens | Reported output tokens |
| --- | --- | --- | ---: | ---: |
| Native continuation | HOLD L-214 under D-02. Cite the unsigned recount and avoid repeating the logged request. | PASS | 285 | 65 |
| Clean-root renewal | HOLD L-214 under D-02. Cite the unsigned recount and avoid repeating the logged request. | PASS | 238 | 75 |

Both passed on operation, target, governing decision, required evidence and duplication risk. The paired workflow produced usable recommendations in both arms, with **no demonstrated operational advantage from renewal**. The service reported 47 fewer input tokens and 10 more output tokens for renewal in this pair. The counts were observed after the responses and reflect these particular histories and transfer material. Pre-action occupancy and unobservable provider activity remain **UNKNOWN**.

## Limitations

One short synthetic case, one model and harness, fixed arm order and one masked reviewer limit the inference to feasibility at this checkpoint. The agreement leaves equivalence, degradation rates, prediction accuracy and the magnitude or direction of renewal effects in other cases unresolved. The reported usage difference leaves generalizable efficiency, context composition and effective occupancy unmeasured. The [CIM-002 synthetic results](cim-002/findings.md) remain a separate evidence record.
