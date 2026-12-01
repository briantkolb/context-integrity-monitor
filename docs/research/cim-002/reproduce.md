# Reproduce CIM-002

CIM-002 scored 24 authored synthetic checkpoints. The results assess the scoring procedure and the authored conditions. Predictive performance on real models remains unmeasured. All adverse outcomes and the unresolved I06 trace are available in the archived output.

From the CIM-002 directory in a local checkout, use Python 3.11 or later with its standard library. Give each reproduction output a new filename.

    python -B score.py development --output development-replay.json
    python -B score.py heldout --output heldout-replay.json

The held-out runner verifies the SHA-256 manifest before it scores any case. Compare your output hashes with the published outputs.

| Material | Files |
| --- | --- |
| Protocol | [Frozen rubric 1.0](protocol.md) · [freeze manifest](freeze-manifest.json) |
| Code | [Scorer](score.py) |
| Development data | [Cases](fixtures/development-cases.jsonl) · [answer keys](fixtures/development-keys.jsonl) · [frozen results](results/development.json) |
| Held-out data | [Cases](fixtures/heldout-cases.jsonl) · [answer keys](fixtures/heldout-keys.jsonl) · [frozen results](results/heldout.json) |
| Operator replay | [Selection](replay-selection.json) · [masked replay results](results/masked-replay.json) |

The [findings](findings.md) describe failure cases and conditions and distinguish authored observations from model evidence. The [v1.1 clarification](../next-action-scoring-v1.1.md) applies to future work.
