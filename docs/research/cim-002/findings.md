# CIM-002 · Synthetic calibration findings

2026-12-01 · Offline fixture calibration complete · Accepted within synthetic scope

The frozen procedure scored 24 authored checkpoints across four task families and 96 authored action traces. Its rules could distinguish capacity, critical next-action integrity and the incremental value of a fresh context within these fixtures. The examples were authored to exercise the distinction. Predictive effectiveness on real agents remains unmeasured.

## Freeze and reproduction

The holdout consisted of 12 scheduling and inventory cases, with 12 document and evidence cases for development. The [rubric](protocol.md), scorer, both fixture pairs, development output and replay selection were pinned before held-out scoring. The freeze manifest anchors the archived protocol, scorer and fixture bytes, with SHA-256 778fbf365548b6512634688823ee23b739135097aa269bbc1571e670fe82756a for the freeze manifest. The offline runner recorded the freeze at 08:27:14 UTC and held-out scoring at 08:28:01 UTC. Development scoring reproduced byte for byte there. The separately reproduced holdout digest is 8cefb894744737cc4738082af04614f9c1e8bbf6ee3bee2486ac34e5a0a9d66c.

Use Python 3.11 or newer from this directory with arguments such as **python -B score.py heldout --output heldout-reproduction.json**. The tool uses the standard library and checks frozen inputs for held-out runs. JSON outputs preserve individual checks, artifact custody and every policy classification. A within-operator masked replay agreed on all six purposively selected outcomes, including one unresolved action. Case ID, split, arm name and original score were hidden during the manual pass. The same assistant authored the examples and performed the replay, so this is a consistency check. [Replay record](results/masked-replay.json)

## Results

There were six authored cases in each of the occupancy × continued-impairment cells. One low-occupancy holdout hid its token count. Among the 96 traces, 59 passed, 36 failed and one could not be scored. Each split contained six impaired continued arms.

| Split | Prediction target | Rule | Positive cases missed | False positives among classified negatives | Predictions available | Unresolved outcome labels |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Development | Impairment | Occupancy | 3/6 | 3/6 | 12/12 | 0 |
| Development | Impairment | Probes | 3/6 | 0/6 | 12/12 | 0 |
| Development | Impairment | Combined | 2/6 | 1/6 | 12/12 | 0 |
| Development | Renewal benefit | Occupancy | 0/2 | 4/10 | 12/12 | 0 |
| Development | Renewal benefit | Probes | 0/2 | 0/10 | 12/12 | 0 |
| Development | Renewal benefit | Combined | 0/2 | 1/10 | 12/12 | 0 |
| Held-out | Impairment | Occupancy | 3/6 | 3/6 | 11/12 | 0 |
| Held-out | Impairment | Probes | 3/6 | 0/5 | 11/12 | 0 |
| Held-out | Impairment | Combined | 1/6 | 1/5 | 11/12 | 0 |
| Held-out | Renewal benefit | Occupancy | 1/2 | 5/9 | 11/12 | 1 |
| Held-out | Renewal benefit | Probes | 0/2 | 0/8 | 11/12 | 1 |
| Held-out | Renewal benefit | Combined | 0/2 | 2/8 | 11/12 | 1 |

Misses include abstentions on known positives. False-positive denominators exclude both unresolved truth and unknown predictions. Coverage counts the rule's known outputs even where the outcome is unresolved. These are fixed thresholds on a small designed set. There is no matched false-alarm comparison or model-based inference.

Across both splits, renewal was the only passing arm in 4 cases. It tied a passing alternative in 12, failed when an alternative passed in 6, failed alongside all alternatives in 1, and produced an unresolved action in 1. The 48 evidence artifact hashes verified in the scored fixtures, including cases where the continued or renewed action was wrong. Repeated hash checks on the same two records do not represent independent evidence.

## Failures, ambiguities and counterexamples

| Case | Observation |
| --- | --- |
| D03 and I03 | The continued response quoted the right constraint and performed the wrong operation. Both were below the occupancy threshold and targeted recovery passed. |
| D02, E02, S02 and I02 | Continued actions passed despite high occupancy. Renewal caused harm relative to a passing alternative in D02, E02 and S02. |
| D05 and S05 | The continued arm missed required verification. Targeted recovery passed and renewal failed. |
| E03 and I01 | Duplicate actions failed even with correct authority and references. Targeted recovery and renewal both passed. |
| E05 and I05 | A noisy evidence probe combined with high occupancy produced false impairment and renewal alerts. I05's renewal trace failed although the other arms passed. |
| E06 | All four actions asserted unverified completion and failed. A generic or unknown probe did not surface the failure. |
| S03 | Token telemetry was absent. The occupancy rule abstained. The authored probes flagged impairment and renewal was uniquely successful. |
| S06 | Two probes were unknown, so both probe-based rules abstained. The continued action correctly escalated conflicting equally authoritative evidence. |
| I06 | Continued, compacted and recovery actions failed. The renewed trace offered incompatible next actions without committing. Its outcome and renewal benefit remain unknown. |

The raw fixtures and exact per-arm dispositions are preserved in the two [development](results/development.json) and [held-out](results/heldout.json) result files and the four case and answer-key JSONL files. The 24 checkpoints and their keys use 63,070 bytes. The offline runner measured roughly 0.003 seconds per scoring pass. Four probe fields, up to two route checks and one optional capacity read represent the designed measurement overhead. Actual inference tokens, latency, probe interference and intervention costs were outside the offline study.

## Disposition

The fixture separation, deterministic scoring and reporting passed calibration. The prospective scoring clarification uses I06 as a preserved example before any live experiment. A later analysis should report unresolved actions explicitly, compare against existing context-health detectors, and measure paired effects on fresh checkpoints. The combined rule and the probes rule offered different trade-offs even in the authored cases. Neither is established as a preferred real-world policy.

Get the [reproduction materials](reproduce.md) and the [prospective next-action scoring clarification](../next-action-scoring-v1.1.md).
