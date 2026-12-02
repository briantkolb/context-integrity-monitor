---
id: "CIM-S030"
authors: "Zezi Zeng et al. (Microsoft)"
year: 2026
kind: "industry research preprint"
version: "arXiv:2612.02442v1, 2026-12-01"
accessed: "2026-12-02"
canonical: "https://arxiv.org/html/2612.02442v1"
review_depth: "full text and official repository documentation"
---

# Freehand: The Bitter Lesson Comes to Agent Harnesses

**Evidence and locator.** Section 3 and Appendix C describe a lightweight agent harness with a shell, an editable `transcript.json` in the provider's message schema, and a resource footer appended after each turn. The model can prune, condense or reorganize earlier messages and images, or leave the transcript alone. The footer reports active context size and cumulative usage, cost and elapsed time. A smaller active context is a footprint measure. Cumulative tokens and task cost are resource measures. The final task score is an operational outcome. Those measures do not directly test whether current facts, constraints and evidence remain usable at a decision point.

**Controlled ablations.** Section 5.2, Appendix E Table 6 and Appendix G.4 Table 12 compare GPT-6-astra under the same Freehand loop. Arrows below run from 90% threshold auto-compaction to direct context self-management. The comparison also changed the edit instructions and resource footer and used a minimal image helper in the threshold arm, so it estimates the effect of a bundle.

| Benchmark | Cost per task | Accuracy | Paired inference reported by the authors |
| --- | --- | --- | --- |
| Agents' Last Exam, 105 tasks and 3 rounds | $2.28 → $1.92 | 67.7% → 67.5% | Accuracy change was not statistically significant (p = 0.820). The 90% interval of −2.0 to +2.6 percentage points met the authors' ±3-point equivalence margin. Cost differed (p < 0.001). |
| Terminal-Bench 4, 63 tasks and 5 rounds | $3.35 → $3.12 | 56.8% → 57.1% | Accuracy change was undetected (p = 1.00). The 90% interval of −5.1 to +4.4 points did not establish equivalence at ±3 points. The cost difference was inconclusive (p = 0.058). |

The accuracy columns give aggregate point estimates. Appendix G's paired analysis uses its stated contrast and study-specific margin. Cumulative input fell from 0.92M to 0.59M tokens per task on Agents' Last Exam and from 1.40M to 0.99M on Terminal-Bench 4. AutomationBench gains occurred with zero context edits in 99.8% of runs, which evidences performance of the broader harness under that workload. Reintroducing the Codex prompt and tools increased costs in both controlled ablations. The associated Agents' Last Exam accuracy drop had raw p = 0.016 and Holm-adjusted p = 0.064 across the four ablation accuracy tests. The Terminal-Bench 4 accuracy drop was inconclusive (p = 0.428).

**Capability dependence and caveats.** Section 5 and Appendix G.4 report that the default harness improved the score of the evaluated frontier tiers on Terminal-Bench 4, while GPT-6 Sol and Claude Sonnet 5.5 scored lower in Freehand than in their first-party harnesses. The paired harness-by-tier interaction on 63 shared tasks was +13.7 points for Claude (95% CI +4.1 to +23.5), +8.3 points for GPT-6 (95% CI −1.6 to +18.1, permutation p = 0.052), and +11.0 points when pooled (95% CI +3.7 to +18.6). The separate GPT-family evidence is borderline. Across the 11 reported frontier settings the authors observed the highest score and lowest per-task cost with Freehand among the tested harnesses. These comparisons depend on the models, configurations and workloads studied. The context ablation covered one model and two benchmarks, and priced provider usage at unified list prices. This is an author-reported preprint and repository documentation review without replication.

**Comparison with NOOA.** NVIDIA's [study](CIM-S001.md) and [NOOA repository](CIM-S028.md) study model-triggered context edits using dedicated APIs, budget guidance and recoverable original events. Freehand makes the active transcript editable through the existing shell and exposes resource feedback. Both inform comparator design. Neither measures whether a pre-action signal forecasts a context-related error or identifies a checkpoint at which clean-root renewal improves constraint application.

**Relevance to CIM.** Freehand could serve as a future reference harness for low-prescription context editing, alongside a matched no-intervention arm and NOOA-style recoverable edits. A separately approved comparison would pin the harness, model, provider route, common task state and scoring and require independent containment for shell access. The MIT repository documents an alpha harness without an internal shell sandbox or approval system. Harbor setup and reproduction instructions are available. This review used the official README (Git blob `8184b8e9bb5f55704bfa06241a5cd0f8c423c96b`) and benchmark guide (Git blob `8e0322889b5757553599c82fc69c8a9891d35d61`).

One CIM hypothesis is that optional, externally observable evidence and constraint diagnostics can inform a choice to continue, recover evidence or renew while leaving discretion to the agent. A future design should validate impairment and intervention-benefit predictions separately, include cases where continuing is preferable, account for probe or alert interference, and score next-action quality and costs independently. This source supplies mechanisms and benchmark evidence. It supplies no results for the CIM hypotheses.

[Canonical text](https://arxiv.org/html/2612.02442v1) · [arXiv record](https://arxiv.org/abs/2612.02442) · [Official PDF](https://arxiv.org/pdf/2612.02442) · [Repository](https://github.com/microsoft/FreeHand) · [Project page](https://microsoft.github.io/FreeHand/) · [Benchmark guide](https://github.com/microsoft/FreeHand/blob/main/docs/benchmarks.md)
