# List GreenTick on Rakazo

The connector is the live server at `https://api.greentick.ai/mcp`. The plugin is this `rakazo/` folder. Rakazo reads `plugin.json` and `mcp.json` here. It does not run code from the repository.

Do this after the OAuth change that serves the Rakazo client document is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, `Authorization` header, or a variable placeholder in this folder. Rakazo rejects placeholders instead of prompting for them.

## Before you submit

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported` and `authorization_response_iss_parameter_supported`. It does not implement dynamic client registration, and it does not advertise a registration endpoint.
2. Confirm `https://api.greentick.ai/.well-known/rakazo-client.json` returns the public client. `client_id` is that same URL. It has no secret. `token_endpoint_auth_method` is `none`. PKCE is `S256`. The consent screen returns `iss` set to `https://api.greentick.ai`.
3. That client accepts only:
   - `https://app.rakazo.com/mcp/oauth/callback`
   - `https://app.rakazo.com/mcp/oauth/callback/`
   - `http://127.0.0.1` and `http://localhost`, any port, path `/mcp/oauth/callback` only
   A self-hosted Rakazo on another public origin is not covered. `mcp.json` cannot name this client. The user pastes the client id under Manage MCP servers → edit GreenTick → Advanced, and leaves the secret empty.
4. Make this repository public before the listing goes live. It can stay private while you validate.
5. In Rakazo, open Integrations → + → From GitHub and preview `https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/rakazo`. Fix every skipped part. Connect, paste the client id, and sign in as a Starter, Standard, or Premium owner. Choose Use in this bot. Ask it to list accounts and approved templates, and do not send anything.

## Submit

Open https://rakazo.com/plugins/submit/. The same request is `POST https://app.rakazo.com/api/v1/plugin-submissions`. No account or key is required. Resubmitting the same source URL and email while a submission is pending updates it.

- Email: `hello@greentick.ai`
- Name: `GreenTick`
- Website: `https://greentick.ai`
- Logo: `https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/rakazo/assets/logo.png`
- Source: `https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/rakazo`
- Description: `Send and manage WhatsApp messages, templates, broadcasts, and automations from a conversation.`

Reviewer notes:

```
Hosted connector. Tool calls go to the reviewer's GreenTick account, then to WhatsApp through Meta. Rakazo stores the OAuth tokens. The package has no local executable, telemetry, background process, or credential file.

Sign-in needs the client id https://api.greentick.ai/.well-known/rakazo-client.json under Manage MCP servers → edit GreenTick → Advanced. Leave the secret empty. A gt_live_ key cannot connect. There is no second factor on the reviewer account.

Try these and stop where they say to stop:
1. List WhatsApp Business accounts and the saved default. Do not send anything.
2. List approved templates with name and language. Do not send anything.
3. Draft a reply for the latest open chat. Do not send it.
4. Preview a broadcast of an approved template to one label. Report the recipient count. Do not schedule it.
5. Read the plan name, status, and usage for this period. Do not change the plan.

The plugin reads personal data (contacts, phone numbers, message and template content), sends that data to GreenTick and then to WhatsApp through Meta, keeps nothing in the plugin files, follows https://greentick.ai/privacy-policy/, and is not for people under 18. It does not take payment. Plan changes stay on Manage Plan in the GreenTick dashboard.
```

Network endpoints:

- `https://api.greentick.ai/mcp`
- `https://api.greentick.ai/.well-known/oauth-protected-resource`
- `https://api.greentick.ai/.well-known/oauth-authorization-server`
- `https://api.greentick.ai/.well-known/rakazo-client.json`
- `https://api.greentick.ai/oauth/authorize`
- `https://api.greentick.ai/oauth/token`
- `https://dashboard.greentick.ai` for the consent screen

The name `greentick` does not change after release. Raise `version` in `plugin.json` on every later release, test the new commit, and resubmit the same source. Approval lists the exact commit reviewed. A later push does not update the listing or existing installs.

## Before the listing is live

Someone can install the folder from Integrations → + → From GitHub with the source URL above. They still paste the client id and choose Sign in.

## Updates

A plugin change is a push, then a resubmission that names the new commit. A connector change is an API deploy. Installed copies stay on the reviewed commit until the plugin is removed and installed again. Changing `version` alone does not update an install.
