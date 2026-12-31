import assert from "node:assert/strict";
import { lstatSync, readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const versionFiles = [
  "package.json",
  "plugins/featurepulse/.codex-plugin/plugin.json",
  "plugins/featurepulse/.claude-plugin/plugin.json",
];

export function validateVersion(version) {
  assert.ok(typeof version === "string" && /^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/.test(version),
    "Expected a release version in X.Y.Z format");
}

// Packaging passes committed Git blobs. The CLI checks the working tree.
export function checkMcpVersion(read, releaseTag) {
  const [pkg, ...plugins] = versionFiles;
  const version = JSON.parse(read(pkg)).version;
  validateVersion(version);
  for (const path of plugins) {
    assert.ok(JSON.parse(read(path)).version === version, path + " must match package.json");
  }
  if (releaseTag !== undefined) {
    assert.ok(releaseTag === "v" + version, "Release tag must match package.json");
    const lock = JSON.parse(read("package-lock.json"));
    assert.ok(lock.version === version && lock.packages?.[""]?.version === version,
      "Lockfile versions must match package.json");
  }
  return version;
}

export function readManifest(path) {
  const file = new URL(path, import.meta.url);
  assert.ok(lstatSync(file).isFile(), "Expected a regular file at " + path);
  return readFileSync(file, "utf8");
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const version = checkMcpVersion(readManifest, process.env.RELEASE_TAG);
  console.log("MCP server, Codex and Claude share version " + version);
}
