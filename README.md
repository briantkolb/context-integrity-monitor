# Context Integrity Monitor

An experimental research project on context integrity and operational reliability in AI agents. We compare observable indicators with task behavior and test when a fresh context helps, ties or harms the next action. The research is preliminary. Novelty and effectiveness remain open questions.

- [Research home](docs/index.md)
- [Charter](docs/charter.md)
- [Authoritative roadmap](docs/roadmap.md)
- [Prior-art review](docs/research/prior-art.md)
- [Source catalog](docs/sources/index.md)
- [Implementation inventory](docs/research/implementations.md)
- [Development journal](docs/journal.md)

For Obsidian, open this repository directory as a vault and start at `docs/index.md`. Notes use relative Markdown links and YAML metadata on source cards. The [research site](https://briantkolb.github.io/context-integrity-monitor/) uses GitHub Pages and Starlight.

See [licensing and attribution](LICENSE.md).

To preview the documentation, use Node.js 24, run **npm ci --ignore-scripts** and **npm run build**, then use **npm run preview**. Set CIM_BASE and CIM_SITE to reproduce a GitHub project-site prefix. The Pages workflow is manually dispatched after Pages is configured for GitHub Actions.

[CIM-002 findings](docs/research/cim-002/findings.md) and [reproduction materials](docs/research/cim-002/reproduce.md) are available in this edition.

[CIM-003A paired feasibility](docs/research/cim-003a-feasibility.md) reports the first hosted checkpoint. Both arms passed, with no demonstrated operational advantage from renewal.

[CIM-004 startup observations](docs/research/cim-004-startup.md) compare three Claude Desktop readings with first-response input. The headline totals agree within rounding. The Messages breakdown remains unresolved.
