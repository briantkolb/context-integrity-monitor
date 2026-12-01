// Preserve notices for installed dependencies, including code used in the static site.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const seen = new Set();
const notices = [];

async function scanModules(directory) {
  let children;
  try {
    children = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  for (const child of children.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!child.isDirectory() || child.name.startsWith(".")) continue;
    const packagePath = join(directory, child.name);
    if (child.name.startsWith("@")) await scanModules(packagePath);
    else await collectPackage(packagePath);
  }
}

async function collectPackage(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  if (!entries.some(({ name }) => name === "package.json")) return;
  const pkg = JSON.parse(await readFile(join(directory, "package.json"), "utf8"));
  const key = pkg.name + "@" + pkg.version;
  if (!seen.has(key)) {
    seen.add(key);
    const files = entries
      .filter((file) => file.isFile() && /^(?:licen[cs]e|notice|copying)(?:$|[._-])/iu.test(file.name))
      .map((file) => file.name).sort();
    notices.push([
      key + " | " + (pkg.license || "See package terms"),
      ...await Promise.all(files.map(async (file) => file + "\n" + await readFile(join(directory, file), "utf8"))),
    ].join("\n\n"));
  }
  await scanModules(join(directory, "node_modules"));
}

await scanModules("node_modules");
if (!notices.length) throw new Error("No dependency notices found");
await writeFile("dist/third-party-notices.txt",
  "Dependency notices for the Context Integrity Monitor website build.\n" +
  "Includes build dependencies that may not be redistributed in the site.\n\n" +
  notices.sort().join("\n\n----------------------------------------\n\n") + "\n");
