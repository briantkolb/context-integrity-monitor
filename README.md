# Context Integrity Monitor

An experimental research project on when an AI agent should renew its context window. We compare available token telemetry with task behavior and evidence that a successor can resume correctly. The research is preliminary. Novelty and effectiveness remain open questions.

- [Research home](docs/index.md)
- [Charter](docs/charter.md)
- [Authoritative roadmap](docs/roadmap.md)
- [Prior-art review](docs/research/prior-art.md)
- [Source catalog](docs/sources/index.md)
- [Implementation inventory](docs/research/implementations.md)
- [Development journal](docs/journal.md)

For Obsidian, open this repository directory as a vault and start at `docs/index.md`. Notes use relative Markdown links and YAML metadata on source cards. The draft website architecture is described in the [publishing proposal](docs/publishing.md).

See [licensing and attribution](LICENSE.md).

To preview the documentation, use Node.js 24, run **npm ci --ignore-scripts** and **npm run build**, then use **npm run preview**. Set CIM_BASE and CIM_SITE to reproduce a GitHub project-site prefix. The Pages workflow is manually dispatched after Pages is configured for GitHub Actions.

[CIM-002 findings](docs/research/cim-002/findings.md) and [reproduction materials](docs/research/cim-002/reproduce.md) are available in this edition.
