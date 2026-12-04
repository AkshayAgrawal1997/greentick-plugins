# List GreenTick on Composio

The connector is the live server at `https://api.greentick.ai/mcp`. Composio has no plugin package. A catalog toolkit is a Provider MCP: Composio connects to that server, syncs its tools, and lists the toolkit for every project. Submit it at https://composio.dev/partnerships/toolkit. Partnership type is Composio Toolkit Partnership.

Do this after the API build that reads `COMPOSIO_OAUTH_CLIENT_ID` and `COMPOSIO_OAUTH_CLIENT_SECRET` is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, password, or `Authorization` header in this folder or in the form. The form asks for secrets through a private, expiring link.

## Before you open the form

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported` and `authorization_response_iss_parameter_supported`. It does not implement dynamic client registration, and it does not advertise a registration endpoint. `token_endpoint_auth_methods_supported` is `none` and `client_secret_post`.
2. Set `COMPOSIO_OAUTH_CLIENT_ID` and `COMPOSIO_OAUTH_CLIENT_SECRET` on the API host. Use a different id from `CLAUDE_OAUTH_CLIENT_ID`. Do not commit them. Composio holds the secret. That client accepts only:
   - `https://backend.composio.dev/api/v1/auth-apps/add`
   - `https://staging-backend.composio.dev/api/v1/auth-apps/add`
   A trailing slash on those paths is accepted. Any other redirect is rejected, including the Claude callback and loopback URLs. The first URL is Composio production. The second is Composio staging. The same client also accepts `https://backend.composio.dev/api/v3/toolkits/auth/callback`. The consent screen returns `iss` set to `https://api.greentick.ai`.
3. Token authentication is `client_secret_post`. PKCE is `S256` and is required on authorize and on the token request. The only scopes are `mcp` and `offline_access`. There is no read-only scope. An empty secret does not enable the client.
4. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in the private link. Keep that account working for as long as the toolkit is listed.
5. Leave Composio Instant unchecked. Each customer signs in to their own GreenTick account. GreenTick does not give Composio a company key to bill through.

## Custom MCP cannot sign in

A Custom MCP toolkit in one Composio project is not this listing. Composio's Custom MCP OAuth works only through Dynamic Client Registration. GreenTick does not implement that, and Composio does not accept a Client ID Metadata Document or a pre-registered client on that path. `https://api.greentick.ai/mcp` also rejects a `gt_live_` key, so the API-key auth scheme cannot connect either. Creating `CUSTOM_GREENTICK` will not produce a working sign-in.

Ask Composio to register a catalog Provider MCP with the confidential client above. Preferred slug: `greentick`. The slug does not change after release.

## Submit

Open https://composio.dev/partnerships/toolkit. Paste the blocks below. The person submitting fills Full name, role, and personal LinkedIn. Send the client secret and the reviewer password only through a private, expiring link.

### Company

- Work email: `hello@greentick.ai`
- Company name: `GreenTick`
- Website: `https://greentick.ai`
- Partnership type: Composio Toolkit Partnership
- Company description: `GreenTick is a WhatsApp Business platform. Account owners send messages, file templates, schedule broadcasts, and run automations. This toolkit lets an agent do that work in the signed-in account.`
- Company LinkedIn: `https://www.linkedin.com/showcase/greentick-simplest-whatsapp-marketing-platform-for-business/home`
- Additional socials: `https://instagram.com/greentick_ai` and `https://youtube.com/@WAGrowthLab`

### Toolkit integration

- Developer documentation: `https://docs.greentick.ai/mcp-server`
- Product logo URL: `https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/chatgpt/assets/icon.png`
- Technical contact: `hello@greentick.ai`
- Composio Instant: leave unchecked
- Integration surfaces: Remote MCP server (HTTPS)
- Authentication methods: OAuth 2.0 / 2.1
- Test account: Yes, with the relevant features enabled
- Paid plan, allowlist, or approval: Yes, a plan applies. The owner needs Starter, Standard, or Premium.
- Account, app, and billing: Yes, company owned

Workflows:

```
From a Composio session, the signed-in owner can list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, send a message or an approved template they asked to send, schedule or cancel a broadcast, file a template with Meta, import contacts, and publish an automation. A send, schedule, enroll, or publish runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time.

Try these and stop where they say to stop:
1. List WhatsApp Business accounts and the saved default. Do not send anything.
2. List approved templates with name and language. Do not send anything.
3. Draft a reply for the latest open chat. Do not send it.
4. Preview a broadcast of an approved template to one label. Report the recipient count. Do not schedule it.
5. Read the plan name, status, and usage for this period. Do not change the plan.

For a scheduled broadcast, use a time at least 5 minutes ahead and cancel it before it sends.
```

Anything else:

```
Hosted connector. Tool calls go to the user's GreenTick account, then to WhatsApp through Meta. Composio stores the OAuth tokens. There is no local executable, telemetry, background process, or credential file.

Server URL: https://api.greentick.ai/mcp
Use that exact URL. It does not redirect.
Authorization endpoint: https://api.greentick.ai/oauth/authorize
Token endpoint: https://api.greentick.ai/oauth/token
Issuer: https://api.greentick.ai
Resource: https://api.greentick.ai/mcp
Sign-in page: https://dashboard.greentick.ai
Redirects:
https://backend.composio.dev/api/v1/auth-apps/add
https://staging-backend.composio.dev/api/v1/auth-apps/add
The same client also accepts https://backend.composio.dev/api/v3/toolkits/auth/callback
Scopes: mcp and offline_access
PKCE: S256, required
Client authentication: client_secret_post
Access tokens last 1 hour and start with gt_oauth_. Refresh tokens last 30 days and rotate on each refresh.
```

The form field stops at that line. Do not paste anything after it.

## Before the listing is live

There is no install path that signs in. A Custom MCP entry in a Composio project cannot complete OAuth against this server.

## Updates

A connector change is an API deploy. Composio keeps the tool definitions from the last sync until someone syncs the toolkit again. The slug stays `greentick`.
