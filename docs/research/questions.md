# Research questions and hypotheses

| Question | Registered hypothesis and falsifier | State |
| --- | --- | --- |
| RQ1. Do task-specific probes add information beyond occupancy? | H01. On held-out task families, occupancy plus probes yields fewer severe missed failures at a matched false-renewal rate than an occupancy-only rule. Ties and worse performance count against H01. | Untested |
| RQ2. Does a verified fresh session improve the next action? | H02. Among checkpoints flagged before intervention, verified renewal yields higher paired critical-constraint pass rates than continuing and than compaction for at least one preregistered failure family. Null or negative paired differences count against the specified claim. | Untested |
| RQ3. Which conditions make handoffs reliable? | H03. A structured handoff with evidence pointers and supersession history improves grounded recovery versus a minimal handoff. Similar or poorer scores with equivalent access count against H03. | Untested |
| RQ4. Which signals mislead across harnesses or tasks? | H04. A rule calibrated on one family or harness changes false-alarm or missed-failure rates when transferred without recalibration. Comparable rates within a prespecified tolerance count against H04. | Untested |
| RQ5. Do cheaper recovery actions suffice? | H05. Targeted evidence recovery matches renewal on a preregistered subset of stale-decision failures with lower overhead. Worse integrity or higher overhead counts against H05. | Untested |

Define exact thresholds and equivalence margins before each study, using only development examples. Treat severe omissions, mistaken permissions, unsupported evidence and repeated work as separate failure types. Score both detection and intervention. The same checkpoint can be genuinely degraded and still gain nothing from renewal.
