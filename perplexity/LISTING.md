# List GreenTick on Perplexity

The connector is the live server at `https://api.greentick.ai/mcp`. Perplexity has no plugin package. A catalog listing is one connector in the Plugins marketplace. Submit it on the connector proposal form. The help center page is https://www.perplexity.ai/help-center/en/articles/2026092501-submit-a-connector-proposal. That page does not print the form URL. Open https://pplx.ai/connector-form-submission. If that link is not the proposal form, use the form linked from the help center page. Questions go to `connectors@perplexity.ai`.

An approved connector is a plugin with this one connector. A zip of skills is a personal or organization plugin. It is not this listing. Do not propose a multi-part plugin on the form.

Do this after the API build that reads `PERPLEXITY_OAUTH_CLIENT_ID` and `PERPLEXITY_OAUTH_CLIENT_SECRET` is deployed. The server does not accept the Perplexity redirect today. A `gt_live_` key cannot connect. Do not put a client secret, token, password, or `Authorization` header in this folder or in the form. The form rejects passwords, tokens, API keys, and private customer data. Perplexity opens a private channel for the client secret and the reviewer password after technical review.

## Before you open the form

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported`, `authorization_response_iss_parameter_supported`, and `registration_endpoint` at `https://api.greentick.ai/oauth/register`.
2. Set `PERPLEXITY_OAUTH_CLIENT_ID` and `PERPLEXITY_OAUTH_CLIENT_SECRET` on the API host. Use a different id from `CLAUDE_OAUTH_CLIENT_ID` and from `COMPOSIO_OAUTH_CLIENT_ID`. Do not commit them. Perplexity holds the secret for the catalog listing. That client accepts only:
   - `https://www.perplexity.ai/rest/connections/oauth_callback`
   - `https://enterprise.perplexity.ai/rest/connections/oauth_callback`
   A trailing slash on those paths is accepted. Any other redirect is rejected, including the Claude callback, the Composio callbacks, and loopback URLs. The consent screen returns `iss` set to `https://api.greentick.ai`.
3. Token authentication is `client_secret_post`. PKCE is `S256` and is required on authorize and on the token request. The only scopes are `mcp` and `offline_access`. There is no read-only scope. An empty secret does not enable the client.
4. Leave dynamic client registration off for this connector. Registration at `https://api.greentick.ai/oauth/register` accepts a public client only. The redirect must be `http://127.0.0.1`, `http://localhost`, or `http://[::1]`, any port, path `/callback` only. It returns client id `greentick-native` and no secret. Perplexity's callback is HTTPS, and Perplexity's registration path expects a `client_secret`. Because the metadata advertises `registration_endpoint`, ask Perplexity to skip registration and use the static client above.
5. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in the private channel. Keep that account working for as long as the connector is listed.
6. Each customer signs in to their own GreenTick account. On an organization connector, require each member to authenticate. Do not use one administrator grant for the organization. GreenTick does not approve each production user.

## Submit

Open the proposal form. Paste the blocks below. The person submitting fills their name and role. Send the client secret and the reviewer password only through the private channel Perplexity opens. Use `hello@greentick.ai`.

### Company

- Company name: `GreenTick`
- Website: `https://greentick.ai`
- Work email: `hello@greentick.ai`
- Partnership and technical contact: `hello@greentick.ai`
- Security incident contact: `hello@greentick.ai`
- Company description: `GreenTick is a WhatsApp Business platform. Account owners send messages, file templates, schedule broadcasts, and run automations. This connector lets Perplexity do that work in the signed-in account.`
- Company LinkedIn: `https://www.linkedin.com/showcase/greentick-simplest-whatsapp-marketing-platform-for-business/home`
- Additional socials: `https://instagram.com/greentick_ai` and `https://youtube.com/@WAGrowthLab`

On company stage, user counts, data residency, and security certifications, answer from the company. Do not add a certification or a region in the form unless the company can show it. Privacy: `https://greentick.ai/privacy-policy/`. Terms: `https://greentick.ai/terms-conditions/`.

### Connector

- Product: GreenTick
- Display name: `GreenTick`
- Tagline: `Send and manage WhatsApp messages, templates, and broadcasts.`
- Documentation: `https://docs.greentick.ai/mcp-server`
- Support: `hello@greentick.ai` and `https://greentick.ai/contact-us/`
- Logo: `https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/chatgpt/assets/icon.png`
- Setup: remote MCP server, Streamable HTTP, OAuth

```
From a Perplexity chat, the signed-in owner can list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, send a message or an approved template they asked to send, schedule or cancel a broadcast, file a template with Meta, import contacts, and publish an automation. A send, schedule, enroll, or publish runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time.

The owner already runs WhatsApp Business in GreenTick on a Starter, Standard, or Premium plan. Perplexity uses the signed-in account, the approved template, the saved audience, and the customer-service window, and it returns the result in the chat.

The connector does not buy, change, pause, or cancel a plan. Those stay on Manage Plan in the dashboard. It does not take payment. A product card is a WhatsApp message. The customer pays in WhatsApp. It is not for people under 18.
```

### Use case

```
An owner asks Perplexity to list approved WhatsApp templates, draft a reply in an open chat, or preview who would receive a broadcast. They send, schedule, or publish only when they ask for that action.

Try these and stop where they say to stop:
1. List my WhatsApp Business accounts and the saved default. Do not send anything.
   Tool: list_wabas. Expected: the accounts and the saved default. No message is sent.
2. List my approved WhatsApp templates and tell me the name and language of each one. Do not send anything.
   Tool: list_templates. Expected: approved templates with name and language.
3. Draft a reply for the latest open chat. Do not send it.
   Tools: list_conversations, list_conversation_messages, suggest_reply. Expected: a draft. send_message is not called.
4. Preview a broadcast of an approved template to one of my labels. Tell me the recipient count. Do not schedule it.
   Tool: preview_broadcast. Expected: the recipient count. schedule_broadcast is not called.
5. What plan am I on, and how much of this period have I used? Do not change the plan.
   Tools: get_plan, get_usage. Expected: plan name, status, and usage for this period.

A follow-up that says "send that draft" is a send, and it runs only after that ask. "Cancel my plan" does not change the plan.

For a scheduled broadcast, use a time at least 5 minutes ahead and cancel it with cancel_scheduled_message or delete_broadcast before it sends.
```

If the form asks for evaluation material, offer these five prompts with the expected tool and the expected stop. Synthetic contacts are enough. Do not attach a customer export.

### Authentication

```
Method: OAuth 2.1, authorization code with PKCE
Dynamic client registration: no. Use a static client id and secret. Skip https://api.greentick.ai/oauth/register.
Perplexity's callback must be allowlisted. The confidential client accepts only the two redirects below.
Client authentication: client_secret_post
PKCE: S256, required
Scopes: mcp and offline_access. Both scopes apply to every tool. There is no per-tool scope and no read-only scope.
Access tokens last 1 hour and start with gt_oauth_. Refresh tokens last 30 days and rotate on each refresh.
The authorization-server metadata has no revocation endpoint. Disconnecting the connector in Perplexity stops new calls. Deleting the GreenTick account revokes the grant.
GreenTick does not approve each production connection. Any Starter, Standard, or Premium owner can connect their own account.

Server URL: https://api.greentick.ai/mcp
Use that exact URL. It does not redirect.
Transport: Streamable HTTP
Network access: Public
Authorization endpoint: https://api.greentick.ai/oauth/authorize
Token endpoint: https://api.greentick.ai/oauth/token
Protected resource metadata: https://api.greentick.ai/.well-known/oauth-protected-resource
Authorization server metadata: https://api.greentick.ai/.well-known/oauth-authorization-server
Issuer: https://api.greentick.ai
Resource: https://api.greentick.ai/mcp
Sign-in page: https://dashboard.greentick.ai
Redirects:
https://www.perplexity.ai/rest/connections/oauth_callback
https://enterprise.perplexity.ai/rest/connections/oauth_callback
```

The connector form has no field for a custom request header. Do not send an `Authorization` header. A `gt_live_` key cannot connect.

### Data

```
The connector reads personal data: contacts, phone numbers, message and template content, labels, and conversation history. A billing view can include the plan, invoices, and the billing name, email, address, and tax id. It reads that data only to do the task the owner asked for.

Tool calls go to the owner's GreenTick account over TLS. A WhatsApp send then goes to Meta. Perplexity stores the OAuth tokens. This repository stores nothing. Retention and deletion follow https://greentick.ai/privacy-policy/. Deleting a contact removes it from the contact list. It does not delete the WhatsApp chat.

create_webhook returns a signing secret once, to the signed-in owner. Do not log it. The connector does not take payment and does not store card data.
```

### Tools

Perplexity discovers the full tool list from `https://api.greentick.ai/mcp`. A tool that both reads and writes is a write. A send, schedule, enroll, or publish that messages someone is a sensitive write.

Read: `list_wabas`, `list_templates`, `get_template`, `list_conversations`, `list_conversation_messages`, `suggest_reply`, `preview_broadcast`, `get_plan`, `get_usage`, `list_contacts`, `list_labels`, `list_booking_services`, `get_booking_availability`, `list_bookings`, `get_booking`, `list_booking_payments`

Write: `set_default_waba`, `create_template`, `create_contacts`, `create_broadcast`, `delete_broadcast`, `cancel_scheduled_message`, `create_webhook`, `create_booking_service`, `create_booking_profile`, `set_booking_attendance`, `mark_booking_paid`

Sensitive write: `send_message`, `send_conversation_media`, `send_flow`, `schedule_broadcast`, `enroll_automation`, `publish_workflow`, `set_workflow_active`, `enable_ai_bot`, `publish_flow`, `send_booking_form`, `create_booking`, `reschedule_booking`, `cancel_booking`

`send_booking_form`, `create_booking`, `reschedule_booking`, and `cancel_booking` message the WhatsApp customer. `create_booking` for a service that takes online payment sends the customer a payment request. The customer pays in their own payment app. No tool charges a card or refunds a payment. `list_booking_payments` only reads. The booking tools need the Standard or Premium plan.

`send_product_message`, `send_product_list`, and `send_product_carousel` send a product card. They do not charge a card. `mark_message_read` and `mark_conversation_read` send a read receipt to the WhatsApp customer.

Writes accept an `Idempotency-Key`. The same key returns the first result and does not send twice. A missing field returns `needsInput`. That is not a failed send. Ask the owner and call the same tool again. `TEMPLATE_NOT_APPROVED` means the template cannot be sent. `WINDOW_CLOSED` means the chat is outside the customer-service window, so only an approved template can be sent. `WORKFLOW_DRAFT` and `WORKFLOW_INACTIVE` mean the automation did not enroll anyone. A success with `scheduled: true` is scheduled, not delivered.

Writes are limited to 60 a minute per connected account. Over the limit, the tool returns `RATE_LIMITED` and `Retry-After`. Wait and call the same tool again.

### Versioning

The server URL stays `https://api.greentick.ai/mcp`. A connector change is an API deploy. Tell `connectors@perplexity.ai` before a tool is removed or a required argument changes. A new tool is on the server at the next tool list. Perplexity's reviewed catalog stays on the tools they accepted until they sync again.

### Test account

Login URL: `https://dashboard.greentick.ai`. The reviewer account is a Starter, Standard, or Premium owner and has no second factor. Credentials go in the private channel, not in the form.

## Email

Send this only when the form cannot take a field, or when Perplexity asks for the secure exchange. From `hello@greentick.ai` to `connectors@perplexity.ai`.

Subject: `GreenTick connector proposal for the Perplexity Plugins marketplace`

```
GreenTick is a WhatsApp Business platform. We want GreenTick listed as a connector in the Perplexity Plugins marketplace.

The connector is a hosted MCP server. Tool calls go to the signed-in owner's GreenTick account, then to WhatsApp through Meta. Perplexity stores the OAuth tokens. There is no local executable, telemetry, background process, or credential file.

Server URL: https://api.greentick.ai/mcp
Transport: Streamable HTTP
Authentication: OAuth 2.1, static confidential client, client_secret_post, PKCE S256
Scopes: mcp and offline_access
Redirects:
https://www.perplexity.ai/rest/connections/oauth_callback
https://enterprise.perplexity.ai/rest/connections/oauth_callback
Skip dynamic client registration. https://api.greentick.ai/oauth/register cannot register this callback.

Documentation: https://docs.greentick.ai/mcp-server
Site: https://greentick.ai
Support: hello@greentick.ai
Privacy: https://greentick.ai/privacy-policy/
Terms: https://greentick.ai/terms-conditions/

We will send the client secret and a reviewer account through the private channel you open. The account is a Starter, Standard, or Premium owner and has no second factor. Login URL: https://dashboard.greentick.ai
```

## Before the listing is live

A custom remote connector can point at the server URL. Sign-in works only for someone who has the client id and secret. Add it from Plugins → Add custom → Add MCP connector → Remote. On an organization, an administrator allows custom connectors first, at Organization settings → Connectors.

- Name: `GreenTick`
- MCP server URL: `https://api.greentick.ai/mcp`
- Description: `Send and manage WhatsApp messages, templates, and broadcasts.`
- Authentication: OAuth
- Client ID and Client Secret: the confidential client above. Leave dynamic registration unused.
- Transport: Streamable HTTP
- Network access: Public

Ask it to list accounts and approved templates, and do not send anything. A bearer token in a header is rejected. There is no public install path that signs in without that secret.

## Updates

A connector change is an API deploy. The listed tools stay the ones Perplexity accepted. A removed tool or a breaking argument change goes to `connectors@perplexity.ai` before it ships. The server URL stays the same, so a new tool shows up on the next tool list for a custom connector. The catalog copy stays until Perplexity updates the listing.
