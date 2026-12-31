# FeaturePulse MCP for Codex and Claude Code

Use [FeaturePulse](https://featurepul.se) to prioritize feature requests by votes and revenue, plan a change against your codebase, and match a release to customer feedback. The plugins connect through the Model Context Protocol (MCP). You’ll need a FeaturePulse Enterprise account and at least one project.

| Choose one setup | Authentication | What you get |
| --- | --- | --- |
| [Plugin for Codex or Claude Code](#install-the-plugin) | Browser sign-in | Three skills, five read tools, two optional status tools and individual or batch text edits |
| [Local MCP server](#local-mcp-server) for clients that require stdio | Scoped automation key | Five read tools, two optional status tools and individual or batch text edits |

## Release versions

Starting with 1.1.0, the hosted MCP server, the npm package and both plugins use the same release number. Check the plugin version in Codex or Claude Code. For the server version, check `serverInfo.version` in the MCP initialization response.

The hosted server updates on deployment. Update your plugin through its marketplace and restart the client to load the new skills. If you run a local server, use the [versioned command below](#local-mcp-server). Earlier versions used separate numbers.

## Install the plugin

### Codex CLI

Run in your terminal.

```sh
codex plugin marketplace add featurepulse/featurepulse-mcp
codex plugin add featurepulse@featurepulse-plugins
```

### Claude Code

Run inside Claude Code.

```text
/plugin marketplace add featurepulse/featurepulse-mcp
/plugin install featurepulse@featurepulse-plugins
/reload-plugins
```

### Connect and check access

1. Start a new session and open `/mcp`. Select FeaturePulse and sign in through your browser.
2. Choose the projects to share. Leave all optional permissions off for read-only access.
3. Ask **“Which FeaturePulse projects can you see?”** Check that the answer matches your selection.

The [plugin](./plugins/featurepulse/README.md) connects to `https://featurepul.se/api/mcp`. It requires no local server or API key. If you already configured this URL manually, keep just one connection active to avoid using the wrong permissions.

### Choose permissions

**Read feedback** is always required. The two optional switches are independent and off by default.

| Permission | What it allows | MCP scopes |
| --- | --- | --- |
| **Read feedback** | View requests, votes and revenue insights for shared projects. | `feedback:read` |
| **Edit titles and descriptions** | Review one pending request at a time or up to ten together. Saving text keeps requests pending and cannot publish them. | `feedback:edit` for individual edits and `feedback:bulk_edit` for batches |
| **Manage statuses and priorities** | Change statuses, priorities and public status messages. A status change can make a request visible in the app. | `feedback:write` |

One editing switch covers both text tools for new automation keys and for OAuth clients that request both scopes. The consent screen shows only the permissions the client requests. If it requests just one text tool, the switch describes and enables only that tool.

Existing connections and keys keep their original permissions. To add batch editing, reconnect with a client that requests batch edits or create a new automation key. Enable **Edit titles and descriptions** and check that the description includes batches.

## Try the three skills

These examples use a fictional app. Replace Trail Journal and the feature names with your own.

| Skill | Example prompt |
| --- | --- |
| `prioritize-feedback` | “Which Trail Journal requests have the most votes? Where do paying customers disagree?” |
| `plan-feature` | “Find the Offline maps request. Inspect this repository and propose acceptance criteria and tests.” |
| `sync-release` | “Trail Journal 2.1 shipped GPX export. Match the release to open requests and draft status changes for review.” |

Ranking and planning are read-only. The release skill asks you to approve each proposal and shows a server preview for batch changes.

Monthly recurring revenue (MRR) reflects the subscription value associated with voters. A subscriber can vote for several requests, so adding their MRR across requests can count the same revenue more than once.

## Review a pending request

Only pending requests without a linked GitHub issue qualify for text editing.

> Review the vague titles in Trail Journal. Show the full original and proposed wording for one request at a time. Wait for my decision before moving on.

Choose **Save edit**, **Revise** or **Skip** in chat. Each revision gets a new preview. Saving keeps the request pending. Use a trusted client because it asks for confirmation and can submit both the preview and the save.

### Review a batch of edits

> Find five vague titles among the pending requests in Trail Journal. Number the requests and preview each original and proposed title and description. Wait for me to choose which to save.

After reviewing the full preview, try “Save 1 and 4, revise 2, skip the rest.” Only 1 and 4 should change. Review revised wording in a new preview. If nothing looks right, skip the whole batch.

Each batch covers up to ten eligible requests in one project. A conflict requires a fresh preview. The selected edits save together and stay pending. Publishing requires a separate decision and **Manage statuses and priorities**.

## Local MCP server

Skip this section if you installed the plugin. The [npm package](https://www.npmjs.com/package/featurepulse-mcp) runs a local process that calls the FeaturePulse API over HTTPS. It requires Node.js 18 or later and npm.

1. In [Connected apps](https://featurepul.se/dashboard/connections), select **Create an automation key**. Choose the minimum projects and [permissions](#choose-permissions) you need. A single project is simplest for local use.
2. Use your client’s secret manager or a private environment variable to supply `FEATUREPULSE_API_KEY` to the child process. Keep the key out of shared configuration, chat and shell history.
3. Configure the stdio command below. Restart the client and ask for a summary of your project.

```json
{
  "mcpServers": {
    "featurepulse": {
      "command": "npx",
      "args": ["-y", "featurepulse-mcp@1.1.0"]
    }
  }
}
```

For Claude Code, if you already supply the key through the environment, register the same process from your terminal.

```sh
claude mcp add --transport stdio --scope user featurepulse -- npx -y featurepulse-mcp@1.1.0
```

The optional `FEATUREPULSE_URL` sets the API origin and defaults to `https://featurepul.se`. Only use a trusted origin because the process sends your key there.

To upgrade from an older version or a GitHub release archive, set the package argument to `featurepulse-mcp@1.1.0` and restart the client.

The local server checks project access on startup. If your key covers several projects, provide the project ID explicitly. Automatic selection requires the current directory name to match a project name after ignoring case, spaces, hyphens and underscores.

## MCP tools

Both list and search return a 200-character preview by default. To read a longer request, pass `include_full_descriptions: true` on a small page of results. FeaturePulse estimates the language on its server using the original description. If the result is uncertain, it falls back to a cached language hint or `unknown`. A cached hint may come from the title. Listing and searching never trigger translation. Check the full text before choosing a reply language.

| Tool | Purpose |
| --- | --- |
| `list_projects` | Check project access. For multiple projects, specify the intended `project_id` on subsequent calls. |
| `list_feature_requests` | Filter by status, priority or title. Inspect votes and voter MRR. |
| `get_project_stats` | See project totals and the top ten requests by votes and MRR. |
| `search_feedback` | Find requests by title. |
| `analyze_feedback_by_group` | Compare request counts and MRR by status or priority. |
| `update_feature_status` | Immediately update one request’s status, priority or public message with write access. |
| `bulk_update_feature_status` | Preview a change for up to 100 requests with the same status in one project. Confirm the reviewed change with the returned preview ID. |
| `update_feature_request` | Preview a title or description edit for one eligible request. After approval, repeat the exact proposal with its preview ID to save it. |
| `bulk_update_feature_requests` | Preview 1–10 distinct text edits. Repeat the ordered `edits` with the returned `preview_id` and only the approved request IDs in `selected_ids`. |

## Access and support

- **Missing project?** Open [Connected apps](https://featurepul.se/dashboard/connections) and check **Manage → Project access**. For the local server, verify that the client passes the automation key to the process.
- **Updates unavailable?** Check the connection’s permissions. The hosted and local servers list only the tools your connection permits. Updating the plugin or package preserves existing permissions. You can revoke any connection in Connected apps.
- **Need help?** [Open an issue](https://github.com/featurepulse/featurepulse-mcp/issues) with your client version, setup method and a redacted example. Report security issues [privately](./SECURITY.md).

Feedback can include personal information. Review your AI provider’s data controls before sharing a project. See the [FeaturePulse privacy policy](https://featurepul.se/privacy-policy) and [terms](https://featurepul.se/tos).

## Contributing

If you change an MCP tool, check its name, inputs, permissions and results against the [Codex and Claude skills](./plugins/featurepulse/skills). Update the affected examples and both plugin manifests together. Test read-only access and any write confirmation with fictional data. Keep credentials, customer content, account identifiers and private logs out of issues and pull requests.

For a release, match the version in `package.json`, `package-lock.json` and both manifests under `plugins/featurepulse/`. Update the example commands in this guide. Run `npm run build` to compare the package and plugin versions. The release workflow sets `RELEASE_TAG` so the same build checks the tag and both lockfile versions before publishing to npm.

### Develop the local server

From the repository root, with a test automation key in the environment, run `npm ci` and `npm run build`. Use `npm run dev` to run the TypeScript source or `npm start` to run the compiled server. To inspect the local build, run `npx @modelcontextprotocol/inspector node dist/index.js`.

## License

MIT
