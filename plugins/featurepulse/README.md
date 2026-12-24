# FeaturePulse for Codex and Claude

Connect the requests in [FeaturePulse](https://featurepul.se) to the code you ship. The plugin includes three skills and one hosted MCP connection. It needs a FeaturePulse Enterprise account with at least one project. You can start with read-only access.

## Install

Use the GitHub commands below when installing from the published repository. If you have the marketplace ZIP instead, unzip it to a permanent folder and replace `featurepulse/featurepulse-mcp` in the first command for your client with the absolute path to that folder.

In a terminal with Codex CLI installed, run

```sh
codex plugin marketplace add featurepulse/featurepulse-mcp
codex plugin add featurepulse@featurepulse-plugins
```

In Claude Code, run

```text
/plugin marketplace add featurepulse/featurepulse-mcp
/plugin install featurepulse@featurepulse-plugins
/reload-plugins
```

Start a new session. Open `/mcp` and sign in to FeaturePulse if prompted. Select the projects to share. Leave **Allow updates** off for a read-only connection. If you already added the same server manually, use only one connection at a time so the assistant uses the intended permissions.

Ask “Which FeaturePulse projects can you see?” and check the list before continuing. If a project is missing, review **Manage → Project access** in [Connected apps](https://featurepul.se/dashboard/connections). To change write access, reconnect and review the permissions.

## Try the skills

| Skill | Example request |
| --- | --- |
| `prioritize-feedback` | Which three requests for my iOS app should we tackle next? Show where votes and paying customer demand disagree. |
| `plan-feature` | Find the request for offline mode. Check this repository and propose acceptance criteria and tests. |
| `sync-release` | Compare these release notes with open requests. Show me the matches and draft status updates without applying them. |

The first two workflows only read feedback. With **Allow updates**, the release workflow can update status, priority and public status messages after you approve the changes. Changing a status can make a request visible in the app. Batch changes require a server preview and confirmation. The plugin cannot create or delete requests.

## Data and access

The assistant sends tool arguments to `https://featurepul.se/api/mcp` over HTTPS. Its responses can include project and request names, descriptions, IDs, votes, status messages and monthly revenue associated with voters. Feedback may contain personal information. Review your AI provider’s data controls before sharing a project. Never paste a token, API key or customer list into a prompt.

Revoke access in [Connected apps](https://featurepul.se/dashboard/connections). Uninstalling the plugin alone may leave the authorization active. See the [privacy policy](https://featurepul.se/privacy-policy) and [terms](https://featurepul.se/tos).

## Support

For sign-in or connection problems, contact [FeaturePulse support](mailto:featurepulse.sdk@gmail.com). Include the client name, plugin version and the step that failed. Report reproducible issues on [GitHub](https://github.com/featurepulse/featurepulse-mcp/issues) using synthetic examples. Keep account details, credentials, project data and private logs out of public reports.
