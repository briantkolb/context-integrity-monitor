---
id: "CIM-S027"
authors: "vLLM contributors"
year: 2026
kind: "open-source documentation"
version: "latest documentation observed 2026-12-01"
accessed: "2026-12-01"
canonical: "https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/"
review_depth: "official documentation"
---

# Automatic Prefix Caching

**Evidence and locator.** The serving engine reuses prefill work for matching prefixes, such as repeated long documents or conversation history.

**Scope and caveat.** Benefits depend on prefix reuse and prefill share. The mechanism targets serving work and leaves a separate question about behavior.

**Relevance to CIM.** Record cache hit and prefill effects separately from the semantic outcome. Avoid engine work during fixture calibration.

[Canonical source](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/)
