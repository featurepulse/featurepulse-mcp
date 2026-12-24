# FeaturePulse MCP Server

A Model Context Protocol (MCP) server for [FeaturePulse](https://featurepul.se) feedback management. Connect FeaturePulse to any MCP-compatible AI client to query feature requests, analyze MRR impact, and manage your product roadmap through natural language.

## FeaturePulse plugin for Codex and Claude Code

Use the [FeaturePulse plugin](./plugins/featurepulse/README.md) to compare requests by votes and monthly revenue, turn a request into an implementation plan, or match release notes to requests and preview updates.

### Codex CLI

```sh
codex plugin marketplace add featurepulse/featurepulse-mcp
codex plugin add featurepulse@featurepulse-plugins
```

### Claude Code

```text
/plugin marketplace add featurepulse/featurepulse-mcp
/plugin install featurepulse@featurepulse-plugins
/reload-plugins
```

Start a new session, open `/mcp` and sign in to FeaturePulse. Choose the projects to share. Read-only access is the default. Enable **Allow updates** to review and apply changes to status, priority and public messages. Manage access in [Connected apps](https://featurepul.se/dashboard/connections).

The plugin uses the hosted server at `https://featurepul.se/api/mcp` and requires FeaturePulse Enterprise. It includes five read tools and two optional update tools. No npm package or API key is needed for the plugin.

## Local stdio server

The sections below cover the separate `featurepulse-mcp` npm package for clients that run a local MCP process. If you installed the plugin, skip this setup.

### Features

- **Feedback tools** — Projects, feature requests, stats, search, grouping and status updates
- **MRR Data** — Every request includes revenue impact from paying customers
- **Search & Filter** — By status, priority, votes, or free-text search
- **Write Access** — Update feature request status and priority directly

## Prerequisites

- **Node.js** v18+
- **MCP Client** — Claude Code, Claude Desktop, Cursor, Windsurf, or any MCP-compatible client
- **FeaturePulse automation key** — Create a scoped key in [Connected apps](https://featurepul.se/dashboard/connections) with an Enterprise account

## Local stdio setup with Claude Code

The fastest way to start — run `npx` directly through Claude Code. No clone, no build.

### Step 1: Get Your API Key

1. Go to your [FeaturePulse dashboard](https://featurepul.se/dashboard)
2. Open **Connected apps** and choose **Create an automation key**
3. Choose the projects and permissions, then copy the key shown once

### Step 2: Add the MCP Server

```bash
claude mcp add --transport stdio featurepulse \
  --scope user \
  --env FEATUREPULSE_API_KEY=<YOUR_API_KEY> \
  -- npx -y featurepulse-mcp
```

Replace `<YOUR_API_KEY>` with your API key.

### Step 3: Restart Claude Code

Quit and reopen Claude Code for the new server to load.

### Step 4: Verify

Ask Claude:

```
List the available FeaturePulse tools.
```

You should see tools including `list_feature_requests` and `get_project_stats`.

## Setup with Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "featurepulse": {
      "command": "npx",
      "args": ["-y", "featurepulse-mcp"],
      "env": {
        "FEATUREPULSE_API_KEY": "your-api-key-here"
      }
    }
  }
}
```

## Setup with Cursor / Windsurf

Add the same configuration to your editor's MCP settings file. Both Cursor and Windsurf support the MCP standard.

## Available Tools

| Tool | Type | Description |
|------|------|-------------|
| `list_projects` | Read | Find projects available to the local server. |
| `list_feature_requests` | Read | Browse and filter feature requests with MRR data. Filter by status, priority; sort by votes, MRR, or date. |
| `get_project_stats` | Read | High-level overview — total requests, votes, MRR by status and priority. Top 10 by votes and MRR. |
| `search_feedback` | Read | Full-text search across feature request titles. |
| `analyze_feedback_by_group` | Read | Group requests by status or priority with aggregated counts and MRR. |
| `update_feature_status` | Write | Change the status, priority, or status message of a feature request. |

## Example Prompts

- "What are the top feature requests by MRR?"
- "Show me all pending high-priority requests"
- "How much revenue is behind planned features?"
- "Search for feedback about dark mode"
- "Mark the dark mode request as in_progress"
- "Give me a summary of feature requests grouped by status"

## Configuration

| Variable | Required | Description |
|----------|----------|-------------|
| `FEATUREPULSE_API_KEY` | Yes | Your scoped automation key from Connected apps |
| `FEATUREPULSE_URL` | No | API base URL (defaults to `https://featurepul.se`) |

## How It Works

```
AI Assistant  ←→  MCP Server (stdio/JSON-RPC)  ←→  FeaturePulse API (HTTPS)
```

The MCP server communicates over stdio using JSON-RPC. When your AI assistant calls a tool (e.g. `list_feature_requests`), the server makes authenticated requests to the FeaturePulse API and returns formatted results.

## Development

```bash
cd featurepulse-mcp
npm install
npm run dev    # Run with tsx (auto-reload)
npm run build  # Compile TypeScript
npm start      # Run compiled version
```

### Testing with MCP Inspector

```bash
npx @modelcontextprotocol/inspector npx featurepulse-mcp
```

## License

MIT
