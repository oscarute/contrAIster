// Reads a setting, treating "unset" the ways MCP hosts can express it:
// missing, empty, or an unresolved "${...}" placeholder (e.g. an optional plugin setting left blank).
//
// As a Claude plugin (CLAUDE_PLUGIN_ROOT is set), settings arrive only as CLAUDE_PLUGIN_OPTION_<NAME>,
// from the plugin's userConfig, and nothing else is read from the user's environment.
const clean = (value) => {
  const v = value?.trim();
  return v && !v.includes("${") ? v : undefined;
};

export const isPlugin = () => Boolean(process.env.CLAUDE_PLUGIN_ROOT);

export function getEnv(name) {
  const option = clean(process.env[`CLAUDE_PLUGIN_OPTION_${name}`]);
  return isPlugin() ? option : option ?? clean(process.env[name]);
}

export const firstEnv = (names) => names.map(getEnv).find(Boolean);
