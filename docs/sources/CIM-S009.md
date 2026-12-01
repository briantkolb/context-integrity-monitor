---
id: "CIM-S009"
authors: "Rulin Shao et al."
year: 2026
kind: "benchmark repository"
version: "default branch, observed 2026-12-01"
accessed: "2026-12-01"
canonical: "https://github.com/RulinShao/ContextBench"
review_depth: "official repository documentation"
---

# ContextBench for context management

**Evidence and locator.** The benchmark exposes progressive updates, constrained budgets, inspectable per-turn context and task checks. It defines a budget wall using a fixed tokenizer and discloses deviations from the paper implementation.

**Scope and caveat.** The standardized tokenizer approximates a uniform measurement boundary. Actual provider accounting can differ. This repository differs from the similarly named coding retrieval benchmark.

**Relevance to CIM.** Reuse the manifest, checkpoint and oracle design. Keep the original benchmark's snapshot and citation if later running it.

[Canonical source](https://github.com/RulinShao/ContextBench)
