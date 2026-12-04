# List GreenTick on OpenBot

The connector is the live server at `https://api.greentick.ai/mcp`. OpenBot has no plugin package. A Marketplace app is a pull request on `nightly-labs/openbot` that adds `marketplace/plugin-catalog/plugins/greentick/plugin.json`. OpenBot installs that entry as an HTTP server and signs in itself. The catalog source is https://github.com/nightly-labs/openbot/blob/main/marketplace/plugin-catalog/README.md.

Do this after the OAuth server is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, or `Authorization` header in the pull request.

## Before you open the pull request

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `registration_endpoint` at `https://api.greentick.ai/oauth/register`, `client_id_metadata_document_supported`, and `authorization_response_iss_parameter_supported`. `code_challenge_methods_supported` is `S256`. `scopes_supported` is `mcp` and `offline_access`.
2. OpenBot uses that registration endpoint, because the metadata publishes one. It does not use `https://openbot.run/oauth/mcp-client.json` while registration is advertised. Registration is a public client. It returns client id `greentick-native` and no secret. `token_endpoint_auth_method` is `none`. The redirect must be `http://127.0.0.1`, `http://localhost`, or `http://[::1]`, any port, path `/callback` only, and at most four URIs. PKCE is `S256` and is required. The consent screen returns `iss` set to `https://api.greentick.ai`.
3. On the computer that runs OpenBot, sign-in registers `http://127.0.0.1:28417/callback` first. That path is accepted. When port 28417 is already in use, OpenBot picks another port. Any port on `/callback` is accepted. A sign-in opened from another computer, including a joined server and a live view, registers `http://127.0.0.1:28417/mcp-auth` only. Registration rejects that path. Say that in the pull request. Sign in on the computer that runs OpenBot.
4. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in a private reply. Keep that account working for as long as the app is listed.
5. In OpenBot, add `https://api.greentick.ai/mcp` under MCP servers and select Sign in, as a Starter, Standard, or Premium owner, on the computer that runs OpenBot. Ask it to list accounts and approved templates, and do not send anything.

## Submit

Open a pull request on `nightly-labs/openbot`. The change type is a new provider, MCP app, or connector. Leave `featured` and `updatedAt` in `catalog.json` as they are. In `order`, put `greentick` after `greenhouse`.

`marketplace/plugin-catalog/plugins/greentick/plugin.json`:

```json
{
  "slug": "greentick",
  "name": "GreenTick",
  "tagline": "WhatsApp messages and broadcasts",
  "description": "GreenTick lets agents list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, and send a message, template, or broadcast the owner asked to send. Each user signs in to their own GreenTick account through the browser. A send, schedule, enroll, or publish runs only after the owner asks for that action.",
  "category": "productivity",
  "creatorName": "GreenTick",
  "iconUrl": "https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/chatgpt/assets/icon.png",
  "version": "1.0.0",
  "prompts": [
    {
      "id": "prompt-accounts",
      "text": "List my WhatsApp Business accounts and the saved default. Do not send anything."
    },
    {
      "id": "prompt-templates",
      "text": "List my approved WhatsApp templates with name and language. Do not send anything."
    },
    {
      "id": "prompt-draft-reply",
      "text": "Draft a reply for the latest open chat. Do not send it."
    }
  ],
  "apps": [
    {
      "id": "app-greentick-mcp",
      "name": "GreenTick",
      "description": "WhatsApp accounts, templates, chats, broadcasts, and automations, over GreenTick's MCP server with browser sign-in.",
      "iconUrl": "https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/chatgpt/assets/icon.png",
      "server": {
        "name": "greentick",
        "transport": "http",
        "url": "https://api.greentick.ai/mcp",
        "auth": [{ "id": "greentick-oauth", "kind": "link", "label": "Sign in" }]
      }
    }
  ],
  "skills": [],
  "websiteUrl": "https://greentick.ai",
  "privacyPolicyUrl": "https://greentick.ai/privacy-policy/",
  "termsUrl": "https://greentick.ai/terms-conditions/"
}
```

`skills` stays `[]`. The slug `greentick` does not change after release. Raise `version` when the listing text or the sign-in changes.

Add this section to `marketplace/plugin-catalog/README.md`:

```markdown
## GreenTick

The listing connects to GreenTick's own MCP server at `https://api.greentick.ai/mcp`
(https://docs.greentick.ai/mcp-server). It answers 401 with a `Bearer` challenge. The
authorization server (`https://api.greentick.ai`) has dynamic client registration with S256
and lists `mcp` and `offline_access`, so the user signs in through the browser and types no
key. Registration returns the public client `greentick-native` and no secret. It accepts a
loopback redirect on `/callback` only, on any port. OpenBot's sign-in on this computer
registers `http://127.0.0.1:28417/callback` first, and another port when 28417 is in use.

A sign-in that another computer opens registers `/mcp-auth` only. GreenTick rejects that
path, so a joined server and a live view cannot finish sign-in. Sign in on the computer
that runs OpenBot.

The owner needs a Starter, Standard, or Premium plan. Access tokens last 1 hour and start
with `gt_oauth_`. Refresh tokens last 30 days and rotate on each refresh. A `gt_live_` API
key cannot connect. There is no read-only scope. A send, schedule, enroll, or publish runs
only after the owner asks for that action. A draft is not a send.

Troubleshooting:

- Registration answers `invalid_redirect_uri`: the callback path is `/mcp-auth`. Sign in on
  the computer that runs OpenBot, which registers `/callback`.
- The consent page says the plan cannot connect: the account is not Starter, Standard, or
  Premium. Use an owner on one of those plans, then sign in again.
- Connect shows "The server answered 401" after sign-in: the access token was rejected.
  Sign out and sign in again. Do not paste a `gt_live_` key.
```

`changelog.d/marketplace-greentick.md`:

```markdown
### Added

- GreenTick in Marketplace › Apps. Sign in with a GreenTick account to list WhatsApp
  Business accounts and templates, read an open chat, and send a message or broadcast
  you asked to send.
```

In the pull request, say the app is a hosted connector: tool calls go to the user's GreenTick account, then to WhatsApp through Meta. OpenBot stores the OAuth tokens. The listing has no local executable, telemetry, background process, or credential file.

Run this in the OpenBot checkout and commit the generated files. Do not edit them by hand.

```
bun run marketplace:build:plugins
bun run marketplace:build:plugins -- --check
```

`bun run test:mcp-catalog` is manual and needs the network. It checks that `https://api.greentick.ai/mcp` answers `initialize` with 401 and a `Bearer` challenge, and that the metadata names registration and `S256`. It does not register a client and does not sign in.

On the disclosure, say the app reads personal data (contacts, phone numbers, message and template content), sends that data to GreenTick and then to WhatsApp through Meta, keeps nothing in the catalog files, follows https://greentick.ai/privacy-policy/, and is not for people under 18. It does not take payment. Plan changes stay on Manage Plan in the GreenTick dashboard.

Offer the reviewer account in a private reply. Login URL: `https://dashboard.greentick.ai`. The account has no second factor.

Try these and stop where they say to stop:

1. List WhatsApp Business accounts and the saved default. Do not send anything.
2. List approved templates with name and language. Do not send anything.
3. Draft a reply for the latest open chat. Do not send it.
4. Preview a broadcast of an approved template to one label. Report the recipient count. Do not schedule it.
5. Read the plan name, status, and usage for this period. Do not change the plan.

For a scheduled broadcast, use a time at least 5 minutes ahead and cancel it before it sends.

Network endpoints to name if they ask:

- `https://api.greentick.ai/mcp`
- `https://api.greentick.ai/.well-known/oauth-protected-resource`
- `https://api.greentick.ai/.well-known/oauth-authorization-server`
- `https://api.greentick.ai/oauth/register`
- `https://api.greentick.ai/oauth/authorize`
- `https://api.greentick.ai/oauth/token`
- `https://dashboard.greentick.ai` for the consent screen

## Before the listing is live

Someone can add the server without the catalog. In MCP servers settings, add `https://api.greentick.ai/mcp` and select Sign in. Do that on the computer that runs OpenBot. Leave any key field empty.

## Updates

A listing change is a pull request that raises `version` and regenerates the catalog. A merge to `main` deploys the account Worker. Desktop, the web client, the phone, and hosts read the new list within 30 minutes. A connector change is an API deploy. The slug stays `greentick`. The installed server URL stays `https://api.greentick.ai/mcp`, so a tool change on the server shows up on the next tool list without a new catalog entry.
