# CIM-004 · What did Claude Desktop count after Hello?

In three fresh sessions, Claude Desktop showed **99.4K to 100.9K tokens used** after a request for a one-word greeting. The first logged response in each session reported almost exactly that much input. Desktop also assigned **22.9K to 25.3K** to Messages. The records let us check the headline total. They leave the contents of Messages unresolved.

## Three first responses

We observed local Desktop sessions on 2 December 2026 Pacific time (3 December UTC). Each used Claude Code 2.1.334, the Extra effort setting and the same prompt requesting “Hello” without tool use. The cards were captured after the replies. K denotes thousands at the precision shown.

| Session | Desktop used | Messages | Provider input | Output |
| --- | ---: | ---: | ---: | ---: |
| B · Fable 5.2, folder | 100K | 22.9K | 99,951 | 5 |
| C · Opus 5.5, folder | 99.4K | 23.9K | 99,392 | 65 |
| D · Opus 5.5, no folder | 100.9K | 25.3K | 100,896 | 75 |

We matched each card to a local record by prompt, model, reply and time. Each match yielded one distinct logged request. For Opus, separate thinking and text records repeated the same request and message identifiers and usage. We counted usage once per response. Fable had no logged thinking block and still showed 22.9K in Messages. A reply's generated thinking cannot account for input to that same request. Reasoning-token counts remain unknown.

Following [Anthropic's cache accounting](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#tracking-cache-performance), we added uncached input, cache creation and cache reads. We excluded output. The final column converts each rounded headline to tokens and subtracts provider input.

| Session | Uncached | Cache write | Cache read | Headline minus input |
| --- | ---: | ---: | ---: | ---: |
| B | 2 | 99,949 | 0 | ≈ +49 |
| C | 2 | 99,390 | 0 | ≈ +8 |
| D | 2 | 53,284 | 47,610 | ≈ +4 |

Those differences are small enough to be consistent with display rounding. D illustrates why a fresh conversation can have substantial cache reads. Reusing a prefix still consumes input context. Its origin is unknown. These figures describe individual requests. They cannot establish pre-prompt occupancy, total session usage, cost or unobserved provider activity.

## How much text appeared at startup?

[Tool Search](https://code.claude.com/docs/en/mcp#scale-with-mcp-tool-search) can expose tool names while deferring full definitions. We compared the initial local inventory with the later card's deferred Model Context Protocol (MCP) count. The first column of counts includes both MCP and other names. The card separately showed 42 active MCP tools in each session.

| Session | All deferred names | MCP-prefixed | Card deferred MCP | Formatted bytes |
| --- | ---: | ---: | ---: | ---: |
| B | 637 | 614 | 653 | 34,895 |
| C | 674 | 653 | 653 | 36,179 |
| D | 675 | 654 | 654 | 36,214 |

In B, two namespaces were pending. C contained all 614 initial MCP names from B and 39 more across those two namespaces. The later B card's count is consistent with delayed availability. No later B list confirms which names appeared. In C and D, the 21 other names explain the difference between the full inventory and the displayed deferred MCP count. Their precise classification in Desktop is unknown.

We joined formatted inventory lines with one line feed between entries and none at the end. Two offline tokenizers, Pythia and multilingual-e5, gave **17,661 to 18,561 tokens** across the three UTF-8 renderings, excluding special tokens. These are size estimates for local text. They neither measure nor bound Claude's tokenization. The local request summary lacks the message body needed to locate this text. Full deferred schema estimates must stay separate from used context.

The two Opus sessions help distinguish the size of the list from the change between sessions. D had just **one more name**, adding 35 bytes including the separator, or 13 to 14 proxy tokens. Yet Messages rose by about 1,400 and provider input rose by 1,504. D also had a 4,211-byte tagged reminder, estimated at 1,062 to 1,141 proxy tokens. Folder state, system text and cache use differed too. We cannot assign the increase to any one cause.

## What prior work already shows

- [Claude Code issue #110344](https://github.com/anthropics/claude-code/issues/110344) reports input growth with more tools. A [local capture](https://github.com/anthropics/claude-code/issues/110344#issuecomment-6909570457) and an [interactive comparison](https://github.com/anthropics/claude-code/issues/110344#issuecomment-6954480424) examine name placement and first-request cache writes.
- [Issue #82333](https://github.com/anthropics/claude-code/issues/82333) reports a deferred list in a captured request and discrepancies in the client breakdown. [Issue #102333](https://github.com/anthropics/claude-code/issues/102333) discusses Desktop Messages after a greeting. [Issue #111461](https://github.com/anthropics/claude-code/issues/111461) proposes shortening prefixes.
- Picklog's [Tool Search](https://picklog.cc/blog/claude-code-tool-search) and [connector](https://picklog.cc/blog/claude-code-connectors) comparisons include changes in schema loading or server instructions. [Worklore's fixed-count comparison](https://github.com/worklore/worklore-mcp/blob/main/research/tools-count/tables-vague.md) varies the informativeness of names and reports first-call and full-run input.

These reports motivate a narrower question. None identifies the components of the three historical Desktop readings above. The source records remain private. Readers can check the aggregate arithmetic here, but cannot independently reconstruct those sessions.

## Planned comparison

Does adding the same 40-character suffix to each of 96 synthetic deferred tool names change first-request input and the separately displayed Messages row? The plan adds 3,840 ASCII bytes at fixed tool count. It compares four fresh sessions in long, short, short, long order, holding the build, model, effort, instructions, schemas and other tools constant.

Compare each adjacent long–short pair on both measures independently. Both input differences must reach 1,000 tokens. Both Messages differences must reach twice the coarsest display increment. Each difference must also exceed the larger within-condition range for its measure. Missing names, late arrivals, an active fixture schema or a retry invalidate the comparison. Any change in generated wrappers would limit attribution to the combined change.

This is a proposed screen. It supplies no result for either measure. The separate effort comparison remains parked. See [context diagnostics](claude-context-diagnostics.md) for the measurement boundaries and the [roadmap](../roadmap.md) for study status.
