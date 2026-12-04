# List GreenTick on Cue

The connector is the live server at `https://api.greentick.ai/mcp`. Cue has no plugin package. A catalog app is a connector Cue maintains: the owner finds it in Apps, or in Explore apps on Cue Desktop, and signs in. Skills are instructions. A skill does not connect this server.

Cue publishes no submit form for a new app. The Apps screen only offers apps already in the catalog. Send one email. Use `hello@greentick.ai`.

Do this after the OAuth server is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, or `Authorization` header in this folder or in the email. Cue's redirect is not registered yet. The email asks Cue to send it.

## Before you send the email

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported`, `authorization_response_iss_parameter_supported`, and `registration_endpoint` at `https://api.greentick.ai/oauth/register`. Registration accepts a public client only. The redirect must be `http://127.0.0.1`, `http://localhost`, or `http://[::1]`, any port, path `/callback` only. It returns client id `greentick-native` and no secret. Cue's catalog callback is an HTTPS URL, so that registration rejects it.
2. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in a private reply. Keep that account working for as long as the connector is listed.
3. Leave the redirect unregistered until Cue sends the exact URL. An HTTPS callback on a Cue or Manus host is rejected today. When they send it:
   - If they send a public Client ID Metadata Document, allow that document's redirect on the authorization server, the same way the Muse client is allowed. `client_id` is the document URL. It has no secret. `token_endpoint_auth_method` is `none`. PKCE is `S256`. The consent screen returns `iss` set to `https://api.greentick.ai`.
   - If they send one fixed HTTPS callback for a confidential client, register that exact URL, set the client id and secret on the API host, and do not commit the secret. Token authentication is `client_secret_post`. PKCE is `S256`.
4. Settings > Messaging > WhatsApp in Cue is the channel where a person chats with their Cue agent. That connection is separate from this connector. This connector uses the owner's WhatsApp Business account in GreenTick.

Cue's own docs leave a catalog submission unfinished:

- Apps are pre-built. Open Apps, or Explore apps on Cue Desktop, browse categories, and authorize the account. Help: https://help.cue.im/en/articles/18457320-how-can-i-connect-and-manage-apps-in-cue. The page does not publish an add-by-URL control, a redirect URI, or a Client ID Metadata Document.
- A connector in that catalog is a pre-built module. Cue's privacy policy: https://cue.im/privacy.
- Manus and Cue share an account for some apps. GitHub management can open a Manus page because they use the same GitHub App. Cue help does not say a server added in Manus appears in Cue Apps.
- Manus documents a private custom MCP at Connectors > Create > Add MCP by URL: https://manus.im/features/connectors. The older page also asks for an API key or bearer token: https://manus.im/docs/integrations/custom-mcp. Neither page publishes an OAuth redirect. A `gt_live_` key cannot connect, so that form is not a sign-in.
- Skills are created or imported at Settings > Skills. Help: https://help.cue.im/en/articles/18457311-how-can-i-use-and-troubleshoot-skills-in-cue. A skill added there stays on that account. It is not a marketplace listing.
- The help article for support points at https://cue.im/feedback. That form asks for a Cue User ID and is for a problem in an account. The Play listing for Cue names `contact@manus.im` and `support@manus.ai`. Send the catalog request to `contact@manus.im`.
- https://partner.manus.im is the Business Partner Program for consultancies. https://open.manus.ai/docs/v2/open-app is an app that calls the Manus API, and its support address is `api-support@manus.ai`. `privacy@manus.im` is for privacy requests. None of those is this listing.

## Submit

To: `contact@manus.im`

Subject: `GreenTick connector listing for Cue Apps`

```
GreenTick is a WhatsApp Business platform. We want GreenTick listed in Cue Apps, on web and Cue Desktop, so an owner can connect their own GreenTick account.

The connector is a hosted MCP server. Tool calls go to the signed-in owner's GreenTick account, then to WhatsApp through Meta. Cue stores the OAuth tokens. There is no local executable, telemetry, background process, or credential file.

This is separate from Settings > Messaging > WhatsApp. That setting lets a person chat with their Cue agent. GreenTick lets the signed-in owner use their WhatsApp Business account.

From a Cue chat, the signed-in owner can list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, send a message or an approved template they asked to send, schedule or cancel a broadcast, file a template with Meta, import contacts, and publish an automation. A send, schedule, enroll, or publish runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time.

Name: greentick
Display name: GreenTick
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
That endpoint accepts a public client whose redirect is http://127.0.0.1, http://localhost, or http://[::1], any port, path /callback only. The client id is greentick-native. There is no client secret. An HTTPS catalog callback is rejected there.
A gt_live_ API key cannot connect. Do not configure an Authorization header.

Please send the redirect URI your OAuth client uses, or the URL of your Client ID Metadata Document. We will allow that redirect and reply with a reviewer account. The account is a Starter, Standard, or Premium owner and has no second factor. Login URL: https://dashboard.greentick.ai

If the same connector should also appear in Manus Connectors, say so in the reply. A custom MCP added by URL in one Manus account is not this request.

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

The name `greentick` does not change after release.

## Before the listing is live

There is no install path that signs in. Cue Apps only shows catalog connectors. A skill added at Settings > Skills does not connect `https://api.greentick.ai/mcp`.

Manus Connectors > Create > Add MCP by URL saves a server on that Manus account. The published form has no OAuth redirect, and a bearer token in the authentication field is rejected. Cue help does not show that control.

After Cue sends the redirect and the authorization server allows it, sign in from Apps once and run the five reads above. Leave the secret empty when the client is public.

## Updates

A connector change is an API deploy. The listed tools stay the ones Cue approved. A new tool is not available in Apps until that tool is sent to the same address and accepted.
