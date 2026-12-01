---
id: "CIM-S023"
authors: "OpenAI API documentation"
year: 2026
kind: "vendor documentation"
version: "documentation observed 2026-12-01"
accessed: "2026-12-01"
canonical: "https://developers.openai.com/api/reference/resources/responses/subresources/input_tokens/methods/count"
review_depth: "official documentation"
---

# OpenAI Responses input counts and compaction

**Evidence and locator.** Responses provides an input-token count method. The separate compaction guide documents automatic threshold-based and explicit manual compaction flows.

**Scope and caveat.** Opaque provider-managed state can limit what the client can inspect. Endpoint behavior depends on model and request settings.

**Relevance to CIM.** Capture public usage and compaction metadata if permitted and measure retained task state externally.

[Canonical source](https://developers.openai.com/api/reference/resources/responses/subresources/input_tokens/methods/count) · [Responses compaction guide](https://developers.openai.com/api/docs/guides/compaction)
