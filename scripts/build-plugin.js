// Refreshes the generated parts of the Claude plugin in plugin/ from src/ and package.json:
//   plugin/server/          copy of src/ (without the CLI shebang line)
//   plugin/package.json     runtime dependencies only, so Claude Code installs them with the plugin
//   plugin/package-lock.json
//   "version" in plugin/.claude-plugin/plugin.json
// The rest of plugin/ (.claude-plugin/plugin.json, .mcp.json, README.md, icon) is edited by hand.
// Usage: npm run build:plugin   (commit the result; `npm test` fails if plugin/server is out of date)
import { execSync } from "node:child_process";
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugin");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

// Server code
const server = join(plugin, "server");
rmSync(server, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
cpSync(join(root, "src"), server, { recursive: true });
const entry = join(server, "index.js");
writeFileSync(entry, readFileSync(entry, "utf8").replace(/^#!.*\r?\n/, ""));

// Dependencies
writeFileSync(
  join(plugin, "package.json"),
  JSON.stringify({ name: pkg.name, version: pkg.version, private: true, type: "module", license: pkg.license, dependencies: pkg.dependencies }, null, 2) + "\n"
);
rmSync(join(plugin, "package-lock.json"), { force: true });
execSync("npm install --package-lock-only --no-audit --no-fund", { cwd: plugin, stdio: "inherit" });

// Version
const manifestPath = join(plugin, ".claude-plugin", "plugin.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
writeFileSync(manifestPath, JSON.stringify({ ...manifest, version: pkg.version }, null, 2) + "\n");

// Copy the license so the plugin folder is self-contained
cpSync(join(root, "LICENSE"), join(plugin, "LICENSE"));

console.log(`plugin/ updated to ${pkg.version}: ${readdirSync(server).length} entries in server/`);
