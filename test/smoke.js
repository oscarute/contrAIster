// Smoke test: starts the server over stdio, lists the tools and checks the model logic without network access.
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const env = {
  ...process.env,
  CONTRAISTER_CONFIG: join(mkdtempSync(join(tmpdir(), "contraister-")), "config.json"),
  // As MCP hosts may pass optional, unset settings: empty, or an unresolved placeholder
  OPENAI_API_KEY: "${user_config.openai_api_key}",
  XAI_API_KEY: "",
};
const client = new Client({ name: "smoke", version: "0" });
await client.connect(new StdioClientTransport({ command: "node", args: ["src/index.js"], env }));

const { tools } = await client.listTools();
console.log("Tools:", tools.map((t) => t.name).join(", "));

const text = async (name, args = {}) => (await client.callTool({ name, arguments: args })).content[0].text;

const prefs = await text("get_preferences");
console.log(prefs);
if (/openai \[key OK\]|xai \[key OK\]/.test(prefs)) throw new Error("empty/placeholder keys must count as unset");

// With no preferred model and no elicitation, cross_check must ask for one (without calling the network).
const noPref = await client.callTool({ name: "cross_check", arguments: { question: "hi", answer: "hi", provider: "openai" } });
if (!noPref.isError || !/set_preferred_model/.test(noPref.content[0].text)) throw new Error("cross_check should ask for a preferred model");
console.log("OK: no preference -> asks for a model");

if (process.env.GEMINI_API_KEY) {
  console.log((await text("list_models", { provider: "gemini" })).split("\n").slice(0, 8).join("\n"));
}
await client.close();

// The Claude plugin ships a copy of src/ in plugin/server/; it must be regenerated with `npm run build:plugin`.
import { readdirSync, readFileSync as read } from "node:fs";
const list = (d) => readdirSync(d, { recursive: true }).filter((f) => f.endsWith(".js")).sort();
const strip = (s) => s.replace(/^#!.*\r?\n/, "").replace(/\r\n/g, "\n");
const srcFiles = list("src");
if (JSON.stringify(srcFiles) !== JSON.stringify(list("plugin/server"))) throw new Error("plugin/server is out of date: run npm run build:plugin");
for (const f of srcFiles) if (strip(read(join("src", f), "utf8")) !== strip(read(join("plugin/server", f), "utf8"))) throw new Error(`plugin/server/${f} is out of date: run npm run build:plugin`);
const pluginVersion = JSON.parse(read("plugin/.claude-plugin/plugin.json", "utf8")).version;
const pkgVersion = JSON.parse(read("package.json", "utf8")).version;
if (pluginVersion !== pkgVersion) throw new Error(`plugin version ${pluginVersion} != package.json ${pkgVersion}: run npm run build:plugin`);
console.log("OK: plugin/ is in sync with src/");
