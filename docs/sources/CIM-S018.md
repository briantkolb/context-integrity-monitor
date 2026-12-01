---
id: "CIM-S018"
authors: "s1ddh-rth"
year: 2026
kind: "open-source repository"
version: "default branch, observed 2026-12-01"
accessed: "2026-12-01"
canonical: "https://github.com/s1ddh-rth/context-health"
review_depth: "official repository documentation"
---

# Context Health Detector for Claude Code

**Evidence and locator.** The MIT repository combines occupancy and local trace features such as repetition, errors and goal similarity, with an optional contradiction judge. Its README documents warning thresholds and labeled fixture evaluation with precision and recall.

**Scope and caveat.** Reported implementation and fixture evaluation come from the maintainers. Real-world transportability, threshold semantics and the effect of following its warnings need independent tests.

**Relevance to CIM.** Closest direct monitoring comparator. Audit detector logic and fixtures before designing new detectors. Benchmark the incremental value of task-state probes.

[Canonical source](https://github.com/s1ddh-rth/context-health)
