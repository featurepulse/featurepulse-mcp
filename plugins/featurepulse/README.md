# FeaturePulse for Codex and Claude

Connect the requests in [FeaturePulse](https://featurepul.se) to the code you ship. The plugin includes three skills and one hosted MCP connection. It needs a FeaturePulse Enterprise account with at least one project. You can start with read-only access.

## Connect your projects

Follow the [setup guide for Codex and Claude Code](https://github.com/featurepulse/featurepulse-mcp). Sign in to FeaturePulse in the browser and select the projects to share. Leave all optional permissions off for a read-only connection. If you already use FeaturePulse in this client, keep one connection active to avoid mixing permissions.

Ask “Which FeaturePulse projects can you see?” and check the list before continuing. If a project is missing, review **Manage → Project access** in [Connected apps](https://featurepul.se/dashboard/connections). To change write access, reconnect and review the permissions.

## Try the skills

| Skill | Example request |
| --- | --- |
| `prioritize-feedback` | Which three requests for my iOS app should we tackle next? Show where votes and paying customer demand disagree. |
| `plan-feature` | Find the request for offline mode. Check this repository and propose acceptance criteria and tests. |
| `sync-release` | Compare these release notes with open requests. Show me the matches and draft status updates without applying them. |

Ranking and planning only read feedback. With **Allow updates**, the release workflow can update status, priority and public status messages after you approve the changes. Changing a status can make a request visible in the app. Batch changes require a server preview and confirmation. The plugin cannot create or delete requests.

For longer requests, ask for full descriptions in list or search results. Both tools preview 200 characters by default. FeaturePulse estimates the language from the original description on its own server. If the result is uncertain, the hint uses the cached translation language or `unknown`. A cached guess can come from the title. Check the full text before choosing a reply language.

## Review a backlog

For pending requests without a linked GitHub issue, reconnect and select **Allow title and description edits**. This permission works independently of **Allow updates**.

> Review the vague titles in my pending requests. Show me the full original and suggested wording one at a time. Wait for my decision on each.

Choose **Save edit**, **Revise** or **Skip** in chat. A revision gets a new preview. Saving leaves the request pending. The client asks for your decision and the server verifies the matching preview. Use a trusted client because a client with edit access can send both calls.

### Review several edits together

For a batch, reconnect with **Allow batch edits to titles and descriptions**. This is a separate permission. Existing connections keep their current access.

> Show the original and proposed wording for five pending requests in Daybook. Number each one. Wait for me to choose which edits to save. Keep them pending.

After reading the preview, you can say “Save 1 and 4, revise 2, skip the rest.” Each preview covers up to ten eligible requests from one project. Only your selection is saved. If a request has changed, review a fresh preview before trying again. Publishing requires a separate decision.

## Data and access

The assistant sends tool arguments to the [FeaturePulse server](https://featurepul.se/api/mcp) over HTTPS. Its responses can include project and request names, descriptions, IDs, votes, status messages and monthly revenue associated with voters. Feedback may contain personal information. Review your AI provider’s data controls before sharing a project. Keep sign-in details and customer lists out of prompts.

Revoke access in [Connected apps](https://featurepul.se/dashboard/connections). Removing the plugin alone may leave the authorization active. See the [privacy policy](https://featurepul.se/privacy-policy) and [terms](https://featurepul.se/tos).

## Support

For sign-in or connection problems, contact [FeaturePulse support](mailto:featurepulse.sdk@gmail.com). Include the client name, plugin version and the step that failed. Report reproducible issues on [GitHub](https://github.com/featurepulse/featurepulse-mcp/issues) using synthetic examples. Keep account details, project data and private logs out of public reports.
