# Public repository and website proposal

Use GitHub Pages as the static host and Starlight as the documentation frontend, pending approval. Use the repository slug `context-integrity-monitor` after the owner confirms a namespace and the name is checked there. The initial release can use GitHub's native Markdown rendering and the repository README while a local site build is assessed.

| Option | Search | Fit for CIM |
| --- | --- | --- |
| GitHub README and Markdown | Repository navigation and GitHub search | Smallest launch surface. Useful before the website exists. |
| Astro Starlight on GitHub Pages | Built-in Pagefind full-text search after a production build | Recommended. Static search avoids a hosted indexing account. Requires a pinned Node dependency set and a link/slug compatibility check for Markdown vault links. |
| MkDocs on GitHub Pages | Default Lunr search plugin | Lightweight Python alternative with simple navigation. Check release and ecosystem compatibility when choosing versions. |
| Docusaurus on GitHub Pages | Official Algolia DocSearch integration and community local-search options | Suitable for a larger versioned documentation site. Search setup and the React stack add more moving parts for this project. |

Official documentation: [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Starlight search](https://starlight.astro.build/guides/site-search/) · [Astro on GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [MkDocs search](https://www.mkdocs.org/user-guide/configuration/#search) · [Docusaurus search](https://docusaurus.io/docs/search).

## Proposed content and build

Keep the root README and a single canonical `docs/` collection. Use the same source cards, research notes, templates and journal in GitHub and Obsidian. A future build can load the approved collection directly or transform relative Markdown links and frontmatter in an ephemeral staging directory. Set the GitHub project-site base path to `/context-integrity-monitor/` when applicable. Pin dependencies, validate internal links and stable source IDs, and verify that a production preview serves searches for a source title and a method term under the configured base path. Upload only built static files from the approved content tree through a Pages workflow.

Before approving a public repository, review the entire proposed release tree and any commit metadata that would become visible. Prefer a fresh release commit from an explicit allowlist after the owner chooses attribution and licensing. Proposed options are CC BY 4.0 for original notes and Apache-2.0 for future original code, subject to owner choice and third-party terms. Keep source articles as links and original summaries. Verify rights separately before incorporating any benchmark data or upstream code. The owner approves the namespace, initial release and any site deployment.
