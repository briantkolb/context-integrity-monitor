---
id: "CIM-S022"
authors: "Claude API documentation"
year: 2026
kind: "vendor documentation"
version: "documentation observed 2026-12-01"
accessed: "2026-12-01"
canonical: "https://platform.claude.com/docs/en/build-with-claude/token-counting"
review_depth: "official documentation"
---

# Token counting

**Evidence and locator.** The counting endpoint estimates input tokens from structured request fields such as messages, system instructions and tools. The docs note small differences from actual usage.

**Scope and caveat.** A provider estimate and a later metered request can differ. Request serialization and included objects matter.

**Relevance to CIM.** Store before-call estimates separately from after-call metrics. Keep provider credentials outside evaluation fixtures.

[Canonical source](https://platform.claude.com/docs/en/build-with-claude/token-counting)
