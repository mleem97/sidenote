import { execFileSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const version = JSON.parse(await readFile(resolve(root, "package.json"), "utf8")).version;
const outputRoot = resolve(root, "..", "release");
const chromiumArchive = resolve(outputRoot, `sidenote-chromium-${version}.zip`);
const edgeArchive = resolve(outputRoot, `sidenote-edge-${version}.zip`);
const firefoxArchive = resolve(outputRoot, `sidenote-firefox-${version}.xpi`);
const thunderbirdArchive = resolve(outputRoot, `sidenote-thunderbird-${version}.xpi`);
const sourceArchive = resolve(outputRoot, `sidenote-source-${version}.zip`);
const marketingArchive = resolve(outputRoot, `sidenote-marketing-${version}.zip`);
const completeArchive = resolve(outputRoot, `sidenote-complete-release-${version}.zip`);
const stageRoot = await mkdtemp(resolve(tmpdir(), "sidenote-package-"));

await mkdir(outputRoot, { recursive: true });
await Promise.all([
  rm(chromiumArchive, { force: true }),
  rm(edgeArchive, { force: true }),
  rm(firefoxArchive, { force: true }),
  rm(thunderbirdArchive, { force: true }),
  rm(sourceArchive, { force: true }),
  rm(marketingArchive, { force: true }),
  rm(completeArchive, { force: true }),
]);
const extensionFiles = ["_locales", "assets", "src", "sidepanel.html", "LICENSE"];

async function makeBrowserPackage({ manifestName, destination, exclude = [] }) {
  const stage = resolve(stageRoot, basename(destination));
  await mkdir(stage, { recursive: true });
  for (const entry of extensionFiles) {
    await cp(resolve(root, entry), resolve(stage, entry), { recursive: true });
  }
  for (const entry of exclude) {
    await rm(resolve(stage, entry), { force: true, recursive: true });
  }
  await cp(resolve(root, manifestName), resolve(stage, "manifest.json"));
  execFileSync("zip", ["-q", "-r", destination, "."], { cwd: stage });

  const packagedFiles = execFileSync("unzip", ["-Z1", destination], { encoding: "utf8" });
  for (const entry of exclude) {
    if (packagedFiles.split("\n").includes(entry)) {
      throw new Error(`${basename(destination)} unexpectedly contains ${entry}`);
    }
  }
}

await makeBrowserPackage({ manifestName: "manifest.json", destination: chromiumArchive, exclude: ["src/background-firefox.js"] });
await makeBrowserPackage({ manifestName: "manifest.edge.json", destination: edgeArchive, exclude: ["src/background-firefox.js"] });
await makeBrowserPackage({ manifestName: "manifest.firefox.json", destination: firefoxArchive, exclude: ["src/background.js"] });
await makeBrowserPackage({
  manifestName: "manifest.thunderbird.json",
  destination: thunderbirdArchive,
  exclude: ["src/background.js", "src/background-firefox.js"],
});

execFileSync("zip", ["-q", "-r", marketingArchive, "."], { cwd: resolve(root, "marketing") });

execFileSync(
  "zip",
  [
    "-q", "-r", sourceArchive, ".",
    "-x", ".git/*", ".git/**/*", "node_modules/*", "node_modules/**/*",
    "website/node_modules/*", "website/node_modules/**/*", "website/dist/*", "website/dist/**/*",
    "website/public/downloads/*", "website/public/downloads/**/*",
    "*.zip", "*.xpi", "marketing/generated/*", "marketing/generated/**/*",
  ],
  { cwd: root },
);

const completeStage = resolve(stageRoot, "complete-release");
await mkdir(completeStage, { recursive: true });
for (const archive of [chromiumArchive, edgeArchive, firefoxArchive, thunderbirdArchive, sourceArchive, marketingArchive]) {
  await cp(archive, resolve(completeStage, basename(archive)));
}
execFileSync("zip", ["-q", "-r", completeArchive, "."], { cwd: completeStage });

await rm(stageRoot, { recursive: true, force: true });
console.log([chromiumArchive, edgeArchive, firefoxArchive, thunderbirdArchive, sourceArchive, marketingArchive, completeArchive].join("\n"));
