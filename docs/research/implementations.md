# Existing implementations and reuse

Status as of 2026-12-01. Entries summarize public documentation. Reuse decisions involving code or data require verifying the specific release, license and execution requirements.

| Implementation | Documented role | CIM reuse decision |
| --- | --- | --- |
| Context Health Detector for Claude Code (MIT) | Status line with context fill, tool repetition and errors, goal similarity and optional contradiction detection. Fixture runner scores alerts. [CIM-S018](../sources/CIM-S018.md) | First monitor to compare. Inspect thresholds and scoring before proposing a plugin. Keep optional model-backed detection out of the offline calibration. |
| ContinuityBench and Handoff Debt | Experiment designs with frozen checkpoints, alternative handoffs, task outcomes and recovery effort. [CIM-S015](../sources/CIM-S015.md), [CIM-S016](../sources/CIM-S016.md) | Reuse matched-state experimental design and measures. Verify executable artifacts and rights if later adapted. |
| Handover benchmark | Deterministic scorer and public pilot cases for recovering continuation state. [CIM-S017](../sources/CIM-S017.md) | Study its schema and scorer before building one. Verify source license for reuse and retain separate held-out cases. |
| ContextBench (Shao et al.) and CompactionBench | Constrained state-retention checks and multistep coding compaction evaluation, respectively. [CIM-S009](../sources/CIM-S009.md), [CIM-S014](../sources/CIM-S014.md) | Borrow fixture and trajectory patterns. Defer full suites and coding harness runs. |
| RULER and LongMemEval | Parameterized long-context retrieval/reasoning and multi-session state questions. [CIM-S004](../sources/CIM-S004.md), [CIM-S006](../sources/CIM-S006.md) | Reuse design patterns for variable evidence position, updates and abstention. |
| NOOA (Apache-2.0), Context Language Models and SelfCompact | Editable context, model-selected compaction and archive access. [CIM-S007](../sources/CIM-S007.md), [CIM-S008](../sources/CIM-S008.md), [CIM-S028](../sources/CIM-S028.md) | Compare existing implementations if a later pilot needs them. Use a single harness initially to reduce confounding. |
| Claude Code and Codex | Status-line context telemetry and an experimental new-context route, respectively. [CIM-S020](../sources/CIM-S020.md), [CIM-S021](../sources/CIM-S021.md) | Prefer built-in telemetry or renewal if the selected client has verified availability and the owner has approved the route. |
| Anthropic and OpenAI APIs | Structured request counting. OpenAI also documents manual and server-side compaction. [CIM-S022](../sources/CIM-S022.md), [CIM-S023](../sources/CIM-S023.md) | Document field mappings now. Start calibration with authored counters. Any live provider use is a separate decision. |
| Anthropic long-running harness example | Progress record and checkpoint pattern for fresh sessions. [CIM-S019](../sources/CIM-S019.md) | Adapt the artifact pattern with state and evidence checks. |
| OpenTelemetry GenAI | Open usage and trace conventions. [CIM-S024](../sources/CIM-S024.md) | Reuse field names and metadata conventions if instrumentation becomes necessary. |
| Langfuse | Open-source and hosted observability with token/cost tracking. [CIM-S025](../sources/CIM-S025.md) | Consider local or self-hosted trace tooling only if simple records become inadequate. |
| LangSmith | Commercial observability and token/cost tracing. [CIM-S026](../sources/CIM-S026.md) | Keep as feature comparator. Any service use, trace transfer or expense requires separate scope. |
| MemGPT and Recursive Language Models | Hierarchical memory and programmatic external retrieval. [CIM-S011](../sources/CIM-S011.md), [CIM-S012](../sources/CIM-S012.md) | Borrow recovery concepts. Begin with a frozen lookup against synthetic originals. |
| vLLM and SideQuest | Prefix reuse and model-directed KV selection, respectively. [CIM-S013](../sources/CIM-S013.md), [CIM-S027](../sources/CIM-S027.md) | Reference serving trade-offs. Engine integration can wait until a behavior signal has measurable value. |

The first milestone needs Markdown, Git and a task-state rubric. Existing status lines, trace stores, context managers and cache engines should cover most implementation needs if empirical results later justify adapting them.
