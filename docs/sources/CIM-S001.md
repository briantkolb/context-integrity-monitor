---
id: "CIM-S001"
authors: "Alessio Devoto et al. (NVIDIA)"
year: 2026
kind: "industry research preprint"
version: "arXiv:2611.34147v1"
accessed: "2026-12-01"
canonical: "https://arxiv.org/html/2611.34147v1"
review_depth: "full text"
---

# Letting Models Manage Their Own Context: Where We Stand

**Evidence and locator.** Sections 2–6 compare threshold-triggered compaction with model-triggered history edits and recoverable originals across two workloads. At a 32K budget on OfficeQA Pro v2, GPT-6.1 Sol rose from 21% to 56%. Prompt wording shifted compaction timing. Section 7 reports 4–15% lower prefill compute per request with approximate suffix reuse in a separate single-model setup.

**Scope and caveat.** The compared arms bundled different timing guidance, warnings and available APIs. Budget shrinkage simulated pressure and fallback could drop old events. Four agent models, two task benchmarks, and one cache prototype limit generalization. The cache result measures prefill work. Training explanations were conjectural.

**Relevance to CIM.** Reuse the recoverable history and independent capacity policy as comparator designs. Test renewal and next-action correctness separately.

[Canonical source](https://arxiv.org/html/2611.34147v1)
