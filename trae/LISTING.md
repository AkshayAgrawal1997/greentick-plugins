# List GreenTick on TRAE

The connector is the live server at `https://api.greentick.ai/mcp`. The plugin is this `trae/` folder. TraeWork reads `.trae-plugin/plugin.json`, `skills/`, and `mcp.json` here. It does not run code from the repository. The marketplace has no public submit form. A catalog listing is a partnership email.

Do this after the OAuth server is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, or `Authorization` header in this folder or in the email.

## Before you send the email

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported`, `authorization_response_iss_parameter_supported`, and `registration_endpoint` at `https://api.greentick.ai/oauth/register`. Registration accepts a public client only. The redirect must be `http://127.0.0.1`, `http://localhost`, or `http://[::1]`, any port, path `/callback` only. It returns client id `greentick-native` and no secret.
2. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in a private reply. Keep that account working for as long as the connector is listed.
3. Make this repository public before the listing goes live. It can stay private while you write the email. The source to name is `https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/trae`.
4. Copy `skills/` into `~/.trae/skills` on international TRAE, or `~/.trae-cn/skills` on TRAE China. Paste `mcp.json` at Settings > MCP > Add > Create Manually. Ask it to list accounts and approved templates, and do not send anything. Authenticate appears only after TRAE sends a redirect this server allows.

TRAE's own docs leave sign-in unfinished for this server:

- TraeCode and Trae Work manual MCP config is a JSON `url` plus optional `headers`. The documented header is `Authorization: Bearer`. That cannot connect. The add-server pages are https://docs.trae.ai/ide/add-mcp-servers and https://docs.trae.cn/work_remote-mcp-server.
- TraeCode v3.5.51 (14 April 2026) added a full MCP OAuth flow: authorize, run, call, and revoke. The add-server page still does not publish the redirect URI or say that Client ID Metadata Documents are accepted. Changelog: https://docs.trae.ai/ide/changelog.
- TRAE CLI documents browser OAuth for an SSE server that exposes RFC 8414 metadata and a `registration_endpoint` (RFC 7591). GreenTick is Streamable HTTP at `https://api.greentick.ai/mcp` and has no registration endpoint. CLI page: https://docs.trae.cn/cli_model-context-protocol. CLI 2.0's config example in `~/.trae/traecli.toml` is a local command and has no HTTP OAuth field: https://docs.trae.cn/cli_config-file.

Ask TRAE for the redirect their client actually sends, and for Client ID Metadata Documents on the HTTP server. When they send a public client document, the authorization server already fetches that document and allows a redirect listed on it. `client_id` is that document's URL. It has no secret. `token_endpoint_auth_method` is `none`. PKCE is `S256`. The consent screen returns `iss` set to `https://api.greentick.ai`. If they send one fixed HTTPS callback instead, register that exact URL on a confidential client and do not commit the secret.

## Submit

The marketplace opened in TraeCode v3.5.97–3.5.104 on 20 September 2026. User docs cover install only: https://docs.trae.ai/ide/marketplace and https://docs.trae.cn/ide_marketplace. On 5 September 2026 an official reply on a plugin listing request in the Chinese community said the listing was not open. On 30 October 2026 the same community said an app still cannot be uploaded to the market, and an uploaded skill stays on the sender's account.

Send one email per store. Use `hello@greentick.ai`.

| Store | To | Docs |
| --- | --- | --- |
| TRAE international | `feedback@mail.trae.ai` | https://docs.trae.ai/ide/support |
| TRAE United States | `ussupport@mail.traeai.us` | https://docs.trae.ai/ide/support |
| TRAE China | `feedback@mail.trae.cn` | https://docs.trae.cn/ide_contact-us and https://docs.trae.cn/work_support |

Subject: `GreenTick plugin listing for the TRAE marketplace`

```
GreenTick is a WhatsApp Business platform. We want GreenTick listed in the TRAE plugin marketplace for TraeCode and Trae Work, on the international store and the China store.

The connector is a hosted MCP server. Tool calls go to the signed-in owner's GreenTick account, then to WhatsApp through Meta. TRAE stores the OAuth tokens. There is no local executable, telemetry, background process, or credential file.

From a TRAE chat, the signed-in owner can list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, send a message or an approved template they asked to send, schedule or cancel a broadcast, file a template with Meta, import contacts, and publish an automation. A send, schedule, enroll, or publish runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time.

Plugin folder: https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/trae
Manifest: .trae-plugin/plugin.json
Name: greentick
Version: 1.0.0
Skills: ./skills/
MCP config: mcp.json

Server URL: https://api.greentick.ai/mcp
Use that exact URL. It does not redirect.
Transport: Streamable HTTP
Authorization endpoint: https://api.greentick.ai/oauth/authorize
Token endpoint: https://api.greentick.ai/oauth/token
Protected resource metadata: https://api.greentick.ai/.well-known/oauth-protected-resource
Authorization server metadata: https://api.greentick.ai/.well-known/oauth-authorization-server
Issuer: https://api.greentick.ai
Resource: https://api.greentick.ai/mcp
Sign-in page: https://dashboard.greentick.ai
Scopes: mcp and offline_access
PKCE: S256
Client authentication: public client, token_endpoint_auth_method none, via a Client ID Metadata Document. client_id is the document URL. There is no client secret.
Dynamic client registration: https://api.greentick.ai/oauth/register
That endpoint accepts a public client whose redirect is http://127.0.0.1, http://localhost, or http://[::1], any port, path /callback only. The client id is greentick-native. There is no client secret.
A gt_live_ API key cannot connect. Do not configure an Authorization header.

Please send the redirect URI your OAuth client uses, or the URL of your Client ID Metadata Document. We will allow that redirect and reply with a reviewer account. The account is a Starter, Standard, or Premium owner and has no second factor. Login URL: https://dashboard.greentick.ai

Documentation: https://docs.greentick.ai/mcp-server
Site: https://greentick.ai
Support: hello@greentick.ai
Privacy: https://greentick.ai/privacy-policy/
Terms: https://greentick.ai/terms-conditions/
Logo: https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/trae/assets/logo.png

The connector reads personal data: contacts, phone numbers, message and template content, labels, and conversation history. It sends that data to GreenTick and then to WhatsApp through Meta, keeps nothing in plugin files, follows the privacy policy, and is not for people under 18. It does not take payment. Plan changes stay on Manage Plan in the GreenTick dashboard.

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
- `https://dashboard.greentick.ai` for the consent screen

The name `greentick` does not change after release. Raise `version` in `.trae-plugin/plugin.json` on every later release, then send the new commit to the same address.

## Before the listing is live

Someone can import the server from the install link. This adds the URL only. It does not sign them in, and a bearer token in `headers` will be rejected.

```
trae://trae.ai-ide/mcp-import?type=http&name=greentick&config=eyJ1cmwiOiJodHRwczovL2FwaS5ncmVlbnRpY2suYWkvbWNwIn0%3D
```

The same JSON, pasted at Settings > MCP > Add > Create Manually. In the Agent window, choose Local for local tasks and Cloud for cloud tasks. The manual page is https://docs.trae.ai/ide/add-mcp-servers. Install-link format: https://docs.trae.ai/ide/mcp-server-install-links.

```json
{
  "mcpServers": {
    "greentick": {
      "url": "https://api.greentick.ai/mcp"
    }
  }
}
```

If the panel shows Authenticate, use it and copy the `redirect_uri` from the address bar when the consent page says the client is not allowed. Register that exact URI, then try again. Leave the secret empty.

A skill zip uploaded from Marketplace > Skills stays on that TRAE account. It is not a marketplace listing. Skills describe the task. The MCP server is what sends the WhatsApp message.

## Updates

A connector change is an API deploy. The listed tools stay the ones TRAE approved. A new tool is not available in the marketplace until that tool is sent to the same address and accepted. An install link stays on the URL above, so a tool change on the server shows up on the next tool list without a new link.
