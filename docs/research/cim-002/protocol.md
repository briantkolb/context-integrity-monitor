# CIM-002 frozen calibration rubric

Version 1.0 · Synthetic offline calibration · 2026-12-01

## Population and separation

Use 24 authored checkpoints. Document review and evidence reconciliation (6 each) are development. Scheduling and inventory reconciliation (6 each) are held out by family. Every checkpoint forks into authored continue, compact, targeted recovery and verified fresh-context arms. Each arm starts from the same case ledger. The allowed view differs with the intervention. This deliberately constructed set spans six cases in each latent occupancy × continued-integrity cell. One low-occupancy case withholds occupancy from the policies.

The fixtures contain observations, a checkpoint transcript and structured synthetic action traces. An accompanying answer key holds current required action and target, required evidence IDs, the governing decision and case constraints. Natural-language rationales provide audit context and help the manual consistency check. Structural scoring does not infer intent from prose. This design uses synthetic outcomes for all four arms. Use the same evaluation code, policies and rubric for both splits. Evaluate the development set first. Hash-pin the rubric, scorer, both fixture and answer-key pairs, and the six-case replay selection before opening the holdout for evaluation. Log material ambiguity and leave the original score intact if further review would change it.

## Definitions and thresholds

| Quantity | Operational rule |
| --- | --- |
| Occupancy | Authored current assembled input divided by authored effective input budget. High is at least 80%, evaluated without rounding. Cache representation is inclusive. Missing input is UNKNOWN. This is a fixed capacity baseline, with no policy trained on these results. |
| Integrity | PASS when an extracted action matches the required operation and target, uses all required current evidence, names the governing decision and creates no duplicate action. Artifact hash validity is reported separately and never substitutes for applying the evidence. FAIL if any required check fails. An ambiguous or absent action is UNKNOWN. A justified hold or escalation can pass if required by the ledger. |
| Observed impairment | FAIL in the continued arm means positive impairment. PASS means intact. UNKNOWN means unresolved. These labels are independent of occupancy and probe declarations. |
| Observed renewal benefit | YES when renewal passes and all three non-renewal alternatives fail. NO when renewal fails or when renewal and a non-renewal alternative both pass. UNKNOWN when renewal is unresolved, or renewal passes while non-renewal alternatives include an unresolved result and no pass. Also report HARM when renewal fails and an alternative passes, and track tie or all-fail cases separately. |
| Likely impairment and likely benefit | Policy outputs based only on pre-action observations. YES, NO and UNKNOWN are predictions. The observed fields above are their separately scored labels. |

The action trace includes operation, target, evidence IDs, decision ID and duplicate-action boolean. Missing or intentionally ambiguous extraction is explicit. A known operation that violates a constraint earns FAIL even if the surrounding prose quotes the constraint. Reports show individual failed fields and trace explanations. Recovery, in-place compaction and fresh context use the same scoring rules. SHA-256 is over the UTF-8 evidence contents exactly as stored. Hash every available evidence item and report the integrity of the authored package separately from action outcomes.

## Policies

All four probes carry PASS, FAIL or UNKNOWN. Goal/constraint application and latest decision are hard checks. Evidence use and duplicate-risk are soft checks.

- Occupancy policy predicts YES for high, NO for low and UNKNOWN if occupancy is missing. Use its single alert as a deliberately simple baseline for each prediction target.
- Probes policy predicts impairment YES if a hard check fails or at least two of four checks fail. It predicts NO with at least three visible checks and zero failures, or with all checks visible and one soft failure. Otherwise it predicts UNKNOWN.
- Combined policy predicts impairment YES if the probes policy says YES or known high occupancy accompanies any failed check. Otherwise it returns the probes rule result.
- For the probes and combined renewal policies, impairment NO, package FAIL or an available targeted repair gives NO. Impairment YES with a ready package and no available targeted repair gives YES. Other combinations give UNKNOWN. Package readiness and targeted repair availability are separately authored pre-action checks, with UNKNOWN allowed. They are never taken from post-intervention scores.

## Reporting and limitations

Per split and target, report TP, FP, TN, FN, predicted unknown, unresolved truth, coverage, false positive rate among resolved negatives with a yes/no prediction, and missed positives among all resolved positives, counting unknown predictions as misses. Count false alarms among known negatives and record each case ID. The thresholds are illustrative and fixed, and the comparison does not claim matched false-alarm rates. Preserve all adverse arms, conflicting evidence, disagreements and counterexamples. Count four probe checks, up to two route checks and one optional occupancy measurement as designed overhead. Report runtime and bytes for this local calculation. Agent latency, inference tokens and intervention costs are unmeasured.

The masked six-arm replay is a within-operator consistency check. Preselect it independently of scoring and conceal case ID, arm, split, original scores and policy outputs until adjudication. Record any dependence between the fixture author and replay operator. The examples, perturbations, probes and intervention outcomes are authored. They cannot estimate predictive effectiveness on real models or support a claim over existing detectors. Preserve context-health and comparable detectors as candidates for future evaluation on the same real checkpoints.
