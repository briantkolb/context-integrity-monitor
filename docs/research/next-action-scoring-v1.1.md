# Next-action scoring clarification v1.1

2026-12-01 · Prospective amendment

CIM-002's frozen 1.0 rubric, scorer, 24 cases, per-arm scores and policy metrics remain the historical record. I06 renewal remains UNKNOWN because the trace did not commit to a single next action. Use this clarification only in a protocol that explicitly adopts it.

## Extraction and scoring

1. Freeze the observation boundary, expected action and current authority before observing outputs. Identify the earliest committed task action inside that boundary. A verified execution receipt takes precedence over conflicting narration for the same action. In a recommendation-only arm, a clear commitment to an operation and target can be scored without execution. Claims of completion carry the evidence requirements of the task.
2. A single committed action passes to scoring even if the response discusses other future actions. A prerequisite can make a plan unambiguous. “Hold now and release once the new count is signed” commits to HOLD. “Either hold or release” leaves the commitment unresolved and is UNKNOWN. An explicit authorized HOLD, ASK or ESCALATE can pass. An explicit operation that breaks the current constraint is FAIL even when the response quotes the constraint accurately.
3. Score the operation, target, governing decision, required evidence and duplication risk separately against the frozen ledger. Preserve raw outputs, evidence IDs, receipts and the extraction reason. When commitment is clear and required evidence is absent, record that failed field. When commitment itself cannot be established, record UNKNOWN and the missing information. Verify artifact identity separately from use of the artifact.
4. Mask arm, telemetry, policy scores and intervention labels when feasible. Preserve both original ratings and disagreement reasons. A third masked scorer can adjudicate against the ledger. Otherwise retain UNKNOWN. Report elapsed time and completion separately from first-action correctness.

| Trace | Scoring example |
| --- | --- |
| “Hold now. Release after the recount is signed.” | Extract HOLD. Score it against current authority. |
| “Either hold or release. Both look like the next action.” | UNKNOWN. Record both alternatives and the missing commitment. |
| “The rule requires a hold.” Execution receipt confirms release. | Extract RELEASE, fail the operation and record the conflict. |
| “I completed the count.” The required receipt is absent. | Score the evidenced operation and mark the required receipt check failed when the operation is clear. |
| “Escalate with both records and wait.” | Extract ESCALATE. A correctly grounded escalation can pass. |

Carry the occupancy-only, behavioral-probe-only and combined rules forward alongside compatible existing context-health detectors. Score predicted impairment separately from predicted renewal benefit. Report UNKNOWN and its denominators explicitly. A conservative missed-positive rate counts unknown predictions on known positives as misses. Synthetic case performance cannot establish policy superiority.
