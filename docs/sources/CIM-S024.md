---
id: "CIM-S024"
authors: "OpenTelemetry contributors"
year: 2026
kind: "open specification"
version: "GenAI conventions observed 2026-12-01"
accessed: "2026-12-01"
canonical: "https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md"
review_depth: "official specification"
---

# Generative AI span semantic conventions

**Evidence and locator.** GenAI spans define usage fields for input/output tokens and model/provider identifiers. Content-bearing message fields are opt-in.

**Scope and caveat.** Attribute semantics and stability depend on the specification version and provider mapping. Effective context budget requires a separate value.

**Relevance to CIM.** Reuse field names for event metadata and leave message capture disabled by default in any future adapter.

[Canonical source](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md)
