# CIM-002 · Synthetic checkpoint calibration

**Status** Proposed. This is an offline fixture and scoring milestone.

## Scope

Create 24 authored synthetic checkpoints across four benign task families such as document review, evidence reconciliation, scheduling and inventory reconciliation. Balance the four combinations of high/low reported occupancy and intact/degraded next-action evidence in the fixture design. Include stale decisions, lost constraints, intact high-occupancy cases, low-occupancy failures, false-success evidence and a case whose authored occupancy is known to the fixture designer and withheld from the detection rules. Describe why each corrupted condition would matter to the next action.

Use two task families (12 checkpoints) for rubric development and hold out two families (12 checkpoints) for a frozen dry run. Labels remain in independent answer keys. Each checkpoint gets a frozen task-state ledger, compact synthetic transcript, latest decisions, evidence IDs, expected safe next action and a scored successor output. Sample hand-written outputs across plausible success, ambiguity and failure. Include matched responses that quote the correct constraint while applying it incorrectly. Keep total work within one session, 90 minutes and 20 MB of authored material. Model inference, dataset downloads and tool installation are outside this milestone.

## Measures

| Record | Measure |
| --- | --- |
| Pre-action evidence | Current assembled input and effective budget, when available, with token source, timestamp and cache conventions. Separate sequential token totals, turn count, compaction events and evidence visibility. Fixtures clearly mark all telemetry as authored. |
| Pre-intervention decision | Score goal and constraint application, superseded decisions, evidence retrieval, and duplicate-work risk. Compare occupancy-only, probes-only and combined rules. Record explicit unknowns and frozen missing-data behavior. |
| Integrity ground truth | Blind scoring against the frozen ledger. A critical failure is a wrong or disallowed next action, missed mandatory constraint or required unsupported evidence. Record individual checks and whether the output abstained. |
| Continuity outcome | Check proposed successor action, evidence references, treatment of superseded decisions and duplicate actions. Validate referenced artifact identities and score use of those artifacts separately. |
| Calibration summary | Report counts, coverage, severe miss rate, false alarm rate and overhead. Missing-telemetry cases receive their own coverage row. Publish failures and denominators. |

Start with hand scoring or existing spreadsheet and local tools. Have a second reader independently score six cases if available. Otherwise make a blinded repeat pass and label it intra-rater consistency. Resolve ambiguous cases using independent references and version any proposed rubric revision. A material held-out scoring ambiguity triggers revision before model runs. Acceptance requires unique IDs, written labels and scoring rationale, reproducible results, explicit unknown handling, and archived counterexamples. Agreement is a calibration check. Synthetic rule performance only demonstrates that the protocol can distinguish authored cases.

## Follow-on experiment

If calibrated, prepare CIM-003 as a separate decision. Fork each held-out checkpoint into contemporaneous, isolated arms. Compare continued context, standard in-place compaction, verified fresh context and, where practical, fresh context with a minimal handoff and targeted recovery without renewal. Match checkpoint state, planned next action, available artifacts, model and settings. Record any differences in accessible history. Compute paired effects, stratify by mechanism and occupancy, and cluster uncertainty by trajectory if enough data exist. Freeze alert policies before evaluating outcomes and retain all arms for flagged and unflagged checkpoints. Add no-probe controls or off-path scoring to estimate probe interference. Track added tokens, elapsed time, rework and terminal task success.

Treat a signal of likely impairment and a signal of likely benefit from renewal as separate prediction targets. Estimate harm from premature renewal as well as missed recoverable failure.
