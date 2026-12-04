# List GreenTick on NanoClaw

The connector is the live server at `https://api.greentick.ai/mcp`. NanoClaw has no install from this repository. A catalog entry is a template at `support/greentick` in `nanocoai/nanoclaw-templates`, accepted by pull request. Setup's library picker and `ncl templates list --registry` read that repo's `index.json`.

NanoClaw's `/add-whatsapp` skill links a personal WhatsApp number with a QR code. This template uses the WhatsApp Business account the owner already connected in GreenTick.

The registry is MIT. A merged template is NanoClaw's to edit, move, or retire, and the `author` credit stays. Acceptance is discretionary. Open an issue on `nanocoai/nanoclaw-templates` describing the template before building it if you want a fit check first. Guidelines: https://docs.nanoclaw.dev/templates/submitting and https://github.com/nanocoai/nanoclaw-templates/blob/main/CONTRIBUTING.md.

Do this after a gateway can finish GreenTick OAuth. A `gt_live_` key cannot connect. Do not put a client secret, token, `Authorization` header, or the word `placeholder` in `mcp.json`. This server starts without an environment variable. A placeholder is only for a server that refuses to boot without one.

## Sign-in is not ready

The default install uses OneCLI. OneCLI injects a stored credential for an API host. Its custom connection is an API key: host `api.greentick.ai`, sent as `Authorization: Bearer`. The MCP server rejects a `gt_live_` key. Pasting a `gt_oauth_` access token into that form expires it in 1 hour, and OneCLI does not refresh it. GreenTick access tokens are opaque. There is no userinfo endpoint. Generic OAuth for a host that is not a built-in OneCLI app is https://github.com/onecli/onecli/issues/365 and is not shipped. OneCLI's built-in apps do not include GreenTick.

Iron Proxy, chosen in Advanced setup or with `/add-iron-proxy`, can register a custom OAuth app in the Centaur console. That app requires `client_secret_post`, PKCE `S256`, and the `resource` parameter. Its callback is `<CENTAUR_CONSOLE_PUBLIC_URL>/oauth/custom/callback`, which is different on every install. Without a userinfo endpoint, Centaur reads the account from a JWT access token. GreenTick access tokens are `gt_oauth_` strings, so that app cannot finish. A public template cannot ask every owner to register their own console URL.

The Claude Agent SDK reports a remote server that returns 401 as `needs-auth`. It does not open a browser. NanoClaw's published path for a `streamable-http` server is the credential gateway.

Ask OneCLI to add GreenTick as a connected app, or to ship the generic OAuth client in issue 365. A public client document works today: `client_id` is the document URL, `token_endpoint_auth_method` is `none`, PKCE is `S256`, and the authorization server allows every redirect listed on that document. OneCLI's per-app callback is `{APP_URL}/v1/apps/{provider}/callback`. `APP_URL` defaults to `http://localhost:10254`, so one fixed redirect does not cover every install. A Client ID Metadata Document does. If they need a confidential client instead, they hold the secret. Token authentication is `client_secret_post`. Do not commit the secret.

If NanoClaw runs the Agent SDK sign-in for this server, the authorization server already accepts dynamic registration of a public client. The redirect must be `http://127.0.0.1`, `http://localhost`, or `http://[::1]`, any port, path `/callback` only. The client id is `greentick-native`. There is no secret.

Leave the pull request closed until you have signed in through the path they ship and listed accounts without sending anything.

## Before you open the pull request

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported`, `authorization_response_iss_parameter_supported`, and `registration_endpoint` at `https://api.greentick.ai/oauth/register`. Registration accepts a public client only. `token_endpoint_auth_methods_supported` is `none` and `client_secret_post`. The consent screen returns `iss` set to `https://api.greentick.ai`.
2. Scopes are `mcp` and `offline_access`. There is no read-only scope. Access tokens last 1 hour and start with `gt_oauth_`. Refresh tokens last 30 days and rotate on each refresh.
3. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in the pull request as a private reply to a NanoClaw maintainer. Keep that account working for as long as the template is listed.
4. Copy this template into a NanoClaw install and stamp it. `ncl groups create --template` reads the install's `templates/` directory. Copy the folder, restart is not required for the copy, then stamp. Ask it to list accounts and approved templates, and do not send anything. `templateReport` in the create response must be empty.
5. GreenTick is paid. The template README states that up front, links https://greentick.ai, names Starter, Standard, and Premium, and says the owner signs in to their own account. Quote no price. The template has no affiliate link, billing, or shared key.

## Submit

Fork `nanocoai/nanoclaw-templates`. Put the template at `support/greentick`. That category is for ticket triage and drafted replies, and it is empty. The ref is `support/greentick`. The plugin name is `greentick`.

`plugin.json`:

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  "name": "greentick",
  "version": "1.0.0",
  "description": "Send and manage WhatsApp messages, templates, broadcasts, and automations from a conversation.",
  "author": {
    "name": "GreenTick",
    "email": "hello@greentick.ai",
    "url": "https://greentick.ai"
  },
  "extensions": {
    "ai.nanoco.nanoclaw": { "agentName": "GreenTick" }
  }
}
```

`mcp.json` has the URL only. No `headers`, no `env`, no `Authorization`.

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  "mcpServers": {
    "greentick": {
      "type": "streamable-http",
      "url": "https://api.greentick.ai/mcp"
    }
  }
}
```

Copy `skills/` from `hermes/skills` in this repository. Each skill folder needs `SKILL.md` with `name` and `description` frontmatter. On the copies, set `license` to `MIT`. The registry accepts the contribution under MIT.

`ai.nanoco.nanoclaw/context/instructions.md`, kept short because it is inlined on every spawn:

```markdown
You handle WhatsApp Business for the signed-in GreenTick owner. Tools come from the greentick MCP server. Load the greentick skill before the first tool call, then the skill that matches the request.

A send, schedule, enroll, publish, or delete runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time. Plan changes stay on Manage Plan in the GreenTick dashboard. This agent does not take payment.

GreenTick is a paid WhatsApp Business platform. The owner needs a Starter, Standard, or Premium plan and signs in to their own account. Pricing and plans are at https://greentick.ai.
```

Template `README.md` opens with the paid-plan lines, then the server table:

| Service | API host | Auth | Scopes | Where the owner signs in |
| --- | --- | --- | --- | --- |
| GreenTick | `api.greentick.ai` | OAuth 2.1, `Authorization: Bearer`. PKCE `S256`. | `mcp`, `offline_access` | https://dashboard.greentick.ai |

Server URL: `https://api.greentick.ai/mcp`. Use that exact URL. It does not redirect. Transport: Streamable HTTP. A `gt_live_` key cannot connect. Docs: https://docs.greentick.ai/mcp-server. Privacy: https://greentick.ai/privacy-policy/.

From the registry root:

```bash
node scripts/check-templates.mjs
node scripts/build-index.mjs
git diff --exit-code index.json
node scripts/check-version-bump.mjs main
```

Commit the regenerated `index.json`. A new template skips the version bump. The name `greentick` does not change after release.

Pull request body:

```
GreenTick is a WhatsApp Business platform. This template lets a stamped agent use the signed-in owner's account.

Hosted connector. Tool calls go to the owner's GreenTick account, then to WhatsApp through Meta. The credential gateway stores the OAuth tokens. The template has no local executable, telemetry, background process, or credential file.

Server URL: https://api.greentick.ai/mcp
Transport: Streamable HTTP
Authorization endpoint: https://api.greentick.ai/oauth/authorize
Token endpoint: https://api.greentick.ai/oauth/token
Protected resource metadata: https://api.greentick.ai/.well-known/oauth-protected-resource
Authorization server metadata: https://api.greentick.ai/.well-known/oauth-authorization-server
Issuer: https://api.greentick.ai
Resource: https://api.greentick.ai/mcp
Scopes: mcp and offline_access
PKCE: S256

The owner needs a Starter, Standard, or Premium plan and signs in to their own account. The template quotes no price and has no affiliate link or shared key.

The template reads personal data: contacts, phone numbers, message and template content, labels, and conversation history. It sends that data to GreenTick and then to WhatsApp through Meta, keeps nothing in the template files, follows https://greentick.ai/privacy-policy/, and is not for people under 18. It does not take payment.

Try these and stop where they say to stop:
1. List WhatsApp Business accounts and the saved default. Do not send anything.
2. List approved templates with name and language. Do not send anything.
3. Draft a reply for the latest open chat. Do not send it.
4. Preview a broadcast of an approved template to one label. Report the recipient count. Do not schedule it.
5. Read the plan name, status, and usage for this period. Do not change the plan.

For a scheduled broadcast, use a time at least 5 minutes ahead and cancel it with cancel_scheduled_message or delete_broadcast before it sends.
```

Network endpoints to name if they ask:

- `https://api.greentick.ai/mcp`
- `https://api.greentick.ai/.well-known/oauth-protected-resource`
- `https://api.greentick.ai/.well-known/oauth-authorization-server`
- `https://api.greentick.ai/oauth/authorize`
- `https://api.greentick.ai/oauth/token`
- `https://api.greentick.ai/oauth/register`
- `https://dashboard.greentick.ai` for the consent screen

## Before the listing is live

Someone with the template on disk can stamp it before the catalog lists it:

```bash
mkdir -p <nanoclaw>/templates/support
cp -R support/greentick <nanoclaw>/templates/support/
ncl groups create --template support/greentick --name "GreenTick"
```

`NANOCLAW_TEMPLATES_DIR` on the `ncl` command does nothing. The host reads it once at startup. Re-copy after every edit. The stamp reads the copy.

There is no git URL install. `ncl groups create --template` never downloads a repository.

## Updates

A template change is a new pull request that bumps `version` in `plugin.json` and commits a regenerated `index.json`. A connector change is an API deploy. Stamped agents keep the copy they were stamped from until someone restamps them. See https://docs.nanoclaw.dev/templates/updating.
