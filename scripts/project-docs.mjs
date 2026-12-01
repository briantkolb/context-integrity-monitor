// Turn the portable Markdown collection into Starlight routes at build time.
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, posix } from "node:path";

const source = "docs";
const destination = "src/content/docs";
const base = (process.env.CIM_BASE || "").replace(/\/+$/u, "");

async function markdownFiles(directory) {
  const result = [];
  for (const item of await readdir(join(source, directory), { withFileTypes: true })) {
    const slug = posix.join(directory, item.name);
    if (item.isDirectory()) result.push(...await markdownFiles(slug));
    else if (item.isFile() && item.name.endsWith(".md")) result.push(slug);
  }
  return result;
}

function route(file) {
  return file === "index.md" ? "" : file.replace(/(?:\/index)?\.md$/u, "").toLowerCase().replace(/\./gu, "");
}

const reproducibilitySource = "research/cim-002";
const reproducibilityFiles = new Set([
  "freeze-manifest.json", "replay-selection.json", "score.py",
  "fixtures/development-cases.jsonl", "fixtures/development-keys.jsonl",
  "fixtures/heldout-cases.jsonl", "fixtures/heldout-keys.jsonl",
  "results/development.json", "results/heldout.json", "results/masked-replay.json",
]);
for (const file of reproducibilityFiles) {
  const destination = join("public/repro/cim-002", file);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(source, reproducibilitySource, file), destination);
}

const files = await markdownFiles("");
if (new Set(files.map(route)).size !== files.length) throw new Error("Duplicate documentation route");
await rm(destination, { recursive: true, force: true });
for (const file of files) {
  const input = await readFile(join(source, file), "utf8");
  const frontmatter = input.match(/^---\n([\s\S]+?)\n---\n/u);
  const afterFrontmatter = frontmatter ? input.slice(frontmatter[0].length) : input;
  const heading = afterFrontmatter.match(/^\s*# ([^\n]+)\n/u);
  if (!heading) throw new Error("Missing title in " + file);

  const metadata = frontmatter
    ? Object.fromEntries(frontmatter[1].split("\n").map((line) => {
        const delimiter = line.indexOf(": ");
        return [line.slice(0, delimiter), JSON.parse(line.slice(delimiter + 2))];
      }))
    : null;
  const citation = metadata
    ? [
        "",
        "**Source record** · " + metadata.id,
        "",
        metadata.authors + " · " + metadata.version,
        "",
        "Evidence type: " + metadata.kind + ". Review depth: " + metadata.review_depth +
          ". Accessed: " + metadata.accessed + ".",
        "",
      ].join("\n")
    : "";
  const body = afterFrontmatter.slice(heading[0].length).replace(
    /\]\(([^)\s]+?\.md)(#[^)\s]+)?\)/gu,
    (original, target, fragment = "") => {
      if (/^(?:[a-z]+:|\/)/iu.test(target)) return original;
      const resolved = posix.normalize(posix.join(posix.dirname(file), target));
      if (!files.includes(resolved)) throw new Error("Broken Markdown link in " + file + ": " + target);
      const slug = route(resolved);
      return "](" + base + "/" + (slug ? slug + "/" : "") + fragment + ")";
    },
  );
  const projected = body.replace(/\]\(([^)\s]+)\)/gu, (original, target) => {
    if (!file.startsWith(reproducibilitySource + "/") || !reproducibilityFiles.has(target)) return original;
    return "](" + base + "/repro/cim-002/" + target + ")";
  });
  const output = join(destination, (route(file) || "index") + ".md");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, "---\ntitle: " + JSON.stringify(heading[1]) + "\n---\n" + citation + projected);
}
