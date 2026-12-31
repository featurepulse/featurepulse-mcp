#!/usr/bin/env node
import { createRequire } from "node:module";
import path from "node:path";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createFeaturePulseServer } from "./tools.js";

const { version }: { version: string } = createRequire(import.meta.url)(
  "../package.json",
);
const FEATUREPULSE_URL =
  process.env.FEATUREPULSE_URL || "https://featurepul.se";
const API_KEY = process.env.FEATUREPULSE_API_KEY;
if (!API_KEY) {
  console.error(
    "FEATUREPULSE_API_KEY is required. Create a scoped MCP key in Connected apps, or use the hosted MCP endpoint with browser login.",
  );
  process.exit(1);
}

const apiFetch: import("./tools.js").McpApiFetch = async (
  endpoint,
  params,
  method = "GET",
  body,
) => {
  const url = new URL(`${FEATUREPULSE_URL}/api/mcp${endpoint}`);
  for (const [key, value] of Object.entries(params || {}))
    url.searchParams.set(key, value);
  const res = await fetch(url, {
    method,
    headers: { "x-api-key": API_KEY!, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  // Preserve repository-based project selection without parsing error prose.
  if (
    !res.ok &&
    res.status === 400 &&
    Array.isArray(json.projects) &&
    !params?.project_id
  ) {
    const normalize = (value: string) =>
      value.toLowerCase().replace(/[\s_-]+/g, "");
    const repo = normalize(path.basename(process.cwd()));
    const project = json.projects.find(
      (p: { name: string }) => normalize(p.name) === repo,
    );
    if (project) {
      url.searchParams.set("project_id", project.id);
      const retry = await fetch(url, {
        method,
        headers: { "x-api-key": API_KEY!, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const result = await retry.json();
      if (!retry.ok)
        throw new Error(result.error || "FeaturePulse request failed");
      return result;
    }
  }
  if (!res.ok) throw new Error(json.error || "FeaturePulse request failed");
  return json;
};
const connection = await apiFetch("/projects");
const server = createFeaturePulseServer(
  apiFetch,
  version,
  Array.isArray(connection.scopes) ? connection.scopes : undefined,
);
await server.connect(new StdioServerTransport());
