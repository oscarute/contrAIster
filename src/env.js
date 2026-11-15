// Reads an environment variable, treating "unset" the ways MCP hosts can express it:
// missing, empty, or an unresolved "${...}" placeholder (e.g. an optional plugin setting left blank).
export function getEnv(name) {
  const value = process.env[name]?.trim();
  return value && !value.includes("${") ? value : undefined;
}

export const firstEnv = (names) => names.map(getEnv).find(Boolean);
