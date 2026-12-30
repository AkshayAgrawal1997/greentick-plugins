# List GreenTick on Paperclip

The connector is the live server at `https://api.greentick.ai/mcp`. Paperclip has no plugin package in this repository. A catalog connector is a curated remote MCP entry in [paperclipai/paperclip](https://github.com/paperclipai/paperclip), Track A in the [Connection Authoring Playbook](https://github.com/paperclipai/paperclip/blob/master/doc/connections/CONNECTOR-PLAYBOOK.md). The track guide is [tracks/remote-mcp.md](https://github.com/paperclipai/paperclip/blob/master/doc/connections/tracks/remote-mcp.md).

[Paperclip Hub](https://cliphub.fyi/) lists npm packages that extend Paperclip. GreenTick is not one of those. Do not open a Hub submission.

Do this after the API build that accepts a Paperclip Client ID Metadata Document is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, password, or `Authorization` header in this folder, in the email, or in the pull request.

## Before you write

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported`, `authorization_response_iss_parameter_supported`, and `registration_endpoint` at `https://api.greentick.ai/oauth/register`.
2. Accept Paperclip's public client. On a public HTTPS origin, Paperclip sends `client_id` equal to `{origin}/api/tools/oauth/client-metadata` and `redirect_uri` equal to `{origin}/api/tools/oauth/callback`. Fetch that document. Allow the redirect only when the document's `client_id` is that same URL and `redirect_uris` lists that exact callback. `token_endpoint_auth_method` is `none`. There is no client secret. PKCE is `S256`. The consent screen returns `iss` set to `https://api.greentick.ai`.
3. Leave dynamic registration as it is. It accepts a public client whose redirect is `http://127.0.0.1`, `http://localhost`, or `http://[::1]`, any port, path `/callback` only, and returns client id `greentick-native`. Paperclip's callback path is `/api/tools/oauth/callback`, so a loopback Paperclip cannot sign in. Review on a public HTTPS origin. `PAPERCLIP_PUBLIC_URL` on that instance must be that origin, because GreenTick fetches the client document from it.
4. The only scopes are `mcp` and `offline_access`. There is no read-only scope. Paperclip also asks for `offline_access` when the authorization server lists it. Access tokens last 1 hour and start with `gt_oauth_`. Refresh tokens last 30 days and rotate on each refresh.
5. One method: `mcp-oauth`, automatic registration, which on this server is the Client ID Metadata Document above. Do not add an API-key method. A `gt_live_` key is rejected.
6. Prepare a reviewer test account: a Starter, Standard, or Premium owner with more than one WhatsApp Business account, some contacts, one label, and one approved template. Sign-in must finish without an authenticator prompt, email code, magic link, or a developer. Put the password only in a private reply. Keep that account working for as long as the connector is listed.
7. On a public HTTPS Paperclip, open Connectors, choose Connect your own MCP server, and paste `https://api.greentick.ai/mcp`. Sign in as that owner. Ask it to list accounts and approved templates, and do not send anything. The connection shows as Unverified server until the catalog entry ships. That label is about review. The same URL is what the catalog method uses.

The grant is personal. The signed-in owner is the GreenTick account the tools act as. A company-shared grant sends WhatsApp as that one owner for every agent allowed to use it.

## Submit

Email `support@paperclip.ing` from `hello@greentick.ai`, and post the same request in `#dev` on https://discord.com/invite/paperclipai. Paperclip asks for that conversation before a pull request. An uncoordinated pull request can be closed. The catalog pull request is https://github.com/paperclipai/paperclip/pull/23732. Do not claim a partnership, an approval, or that the connector is already listed.

Subject: `GreenTick connector for the Paperclip catalog`

```
GreenTick is a WhatsApp Business platform. We want a curated remote MCP connector, Track A, so a signed-in owner can use GreenTick from Paperclip agents.

Slug: greentick
Name: GreenTick
Category: communication
Tagline: Read WhatsApp chats, send approved templates, and schedule broadcasts.
Method: mcp-oauth only. Automatic registration through a Client ID Metadata Document. No API-key method.
Server URL: https://api.greentick.ai/mcp
Use that exact URL. It does not redirect.
Transport: Streamable HTTP
Protected resource metadata: https://api.greentick.ai/.well-known/oauth-protected-resource
Authorization server metadata: https://api.greentick.ai/.well-known/oauth-authorization-server
Authorization endpoint: https://api.greentick.ai/oauth/authorize
Token endpoint: https://api.greentick.ai/oauth/token
Issuer: https://api.greentick.ai
Resource: https://api.greentick.ai/mcp
Sign-in page: https://dashboard.greentick.ai
Scopes to request: mcp and offline_access
PKCE: S256
Client authentication: public client, token_endpoint_auth_method none. client_id is {origin}/api/tools/oauth/client-metadata. redirect_uri is {origin}/api/tools/oauth/callback. There is no client secret.
A gt_live_ API key cannot connect. Do not configure an Authorization header.
Grant: personal. The tools act as the GreenTick owner who signs in.

From a Paperclip run, that owner can list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, send a message or an approved template they asked to send, schedule or cancel a broadcast, file a template with Meta, import contacts, and publish an automation. A send, schedule, enroll, or publish runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time.

A send, schedule, enroll, or publish messages a WhatsApp customer. Classify those actions so a company can set them to Ask first. The connector does not buy, change, pause, or cancel a plan. Those stay on Manage Plan in the GreenTick dashboard. It does not take payment.

Documentation: https://docs.greentick.ai/mcp-server
Site: https://greentick.ai
Support: hello@greentick.ai
Privacy: https://greentick.ai/privacy-policy/
Terms: https://greentick.ai/terms-conditions/
Logo: https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/chatgpt/assets/icon.png

The connector reads personal data: contacts, phone numbers, message and template content, labels, and conversation history. Tool calls go to the owner's GreenTick account, then to WhatsApp through Meta. Paperclip stores the OAuth tokens. There is no local executable, telemetry, background process, or credential file.

We can give a reviewer account by private reply. The account is a Starter, Standard, or Premium owner and has no second factor. Login URL: https://dashboard.greentick.ai. Review on a public HTTPS Paperclip origin. A loopback origin cannot complete this sign-in.

Try these and stop where they say to stop:
1. List WhatsApp Business accounts and the saved default. Do not send anything.
2. List approved templates with name and language. Do not send anything.
3. Draft a reply for the latest open chat. Do not send it.
4. Preview a broadcast of an approved template to one label. Report the recipient count. Do not schedule it.
5. Read the plan name, status, and usage for this period. Do not change the plan.

For a scheduled broadcast, use a time at least 5 minutes ahead and cancel it with cancel_scheduled_message or delete_broadcast before it sends.
```

The pull request follows the playbook: an `AppDefinition` for slug `greentick`, official artwork under the brand rules, a permission review that requests only `mcp` and `offline_access`, and live proof on a public HTTPS instance. Search `packages/shared/src/app-definitions/` and open pull requests for `greentick` before adding a definition. The slug does not change after release.

## Tool classes

A tool that both reads and writes is a write. A send, schedule, enroll, or publish that messages someone is the class to set to Ask first.

Read:

`list_wabas`, `get_limits`, `get_usage`, `get_plan`, `get_billing_info`, `list_invoices`, `get_media_guidelines`, `validate_template`, `get_template`, `list_templates`, `validate_workflow`, `list_workflows`, `get_workflow`, `get_workflow_catalog`, `get_workflow_analytics`, `validate_flow`, `list_flows`, `get_flow`, `list_flow_submissions`, `get_flow_phone_encryption`, `get_ai_bot_catalog`, `list_ai_bots`, `get_ai_bot_knowledge`, `list_broadcasts`, `preview_broadcast`, `get_broadcast`, `list_catalogs`, `list_catalog_products`, `list_catalog_orders`, `export_workflows`, `get_flow_analytics`, `get_flows_analytics`, `list_broadcast_deliveries`, `list_ads`, `list_conversations`, `list_conversation_messages`, `list_teammates`, `list_teams`, `suggest_reply`, `list_contacts`, `get_contact`, `list_labels`, `get_label`, `list_attributes`, `get_attribute`, `list_automations`, `list_phone_numbers`, `get_account`, `list_booking_services`, `list_booking_profiles`, `get_booking_availability`, `list_bookings`, `get_booking`, `list_booking_payments`

Write:

`set_default_waba`, `set_default_phone`, `upload_media`, `generate_template`, `create_template`, `delete_template`, `create_workflow`, `update_workflow`, `create_workflow_from_template`, `discard_workflow_draft`, `delete_workflow`, `create_flow`, `update_flow`, `deprecate_flow`, `delete_flow`, `create_ai_bot`, `update_ai_bot`, `delete_ai_bot`, `add_ai_bot_knowledge`, `retry_ai_bot_knowledge`, `delete_ai_bot_knowledge`, `test_ai_bot`, `disable_ai_bot`, `create_broadcast`, `delete_broadcast`, `create_catalog_product`, `update_catalog_product`, `delete_catalog_product`, `assign_conversation`, `create_contacts`, `update_contacts`, `delete_contact`, `create_labels`, `update_label`, `delete_label`, `create_attributes`, `update_attribute`, `delete_attribute`, `create_webhook`, `delete_webhook`, `cancel_scheduled_message`, `mark_message_read`, `mark_conversation_read`, `create_booking_service`, `update_booking_service`, `delete_booking_service`, `create_booking_profile`, `update_booking_profile`, `delete_booking_profile`, `set_booking_attendance`, `mark_booking_paid`

`mark_message_read` and `mark_conversation_read` send a read receipt to the WhatsApp customer. `create_webhook` returns a signing secret once. Do not log it.

Ask first:

`send_message`, `send_conversation_media`, `send_catalog_message`, `send_product_message`, `send_product_list`, `send_product_carousel`, `send_flow`, `schedule_broadcast`, `enroll_automation`, `send_ad_conversions`, `enable_ai_bot`, `publish_workflow`, `set_workflow_active`, `publish_flow`, `send_booking_form`, `create_booking`, `reschedule_booking`, `cancel_booking`

`publish_workflow` and `set_workflow_active` can start or stop messages to customers. `enable_ai_bot` lets the bot reply in WhatsApp. `publish_flow` makes a Flow sendable. `send_product_message`, `send_product_list`, and `send_product_carousel` send a product card. They do not charge a card.

`send_booking_form`, `create_booking`, `reschedule_booking`, and `cancel_booking` message the WhatsApp customer. `create_booking` for a service that takes online payment sends the customer a payment request. The customer pays in their own payment app. No tool charges a card or refunds a payment. `list_booking_payments` only reads. The booking tools need the Standard or Premium plan.

Writes accept an `Idempotency-Key`. The same key returns the first result and does not send twice. A missing field returns `needsInput`. That is not a failed send. Ask the owner and call the same tool again. `TEMPLATE_NOT_APPROVED` means the template cannot be sent. `WINDOW_CLOSED` means the chat is outside the customer-service window, so only an approved template can be sent. `WORKFLOW_DRAFT` and `WORKFLOW_INACTIVE` mean the automation did not enroll anyone. A success with `scheduled: true` is scheduled, not delivered.

Writes are limited to 60 a minute per connected account. Over the limit, the tool returns `RATE_LIMITED` and `Retry-After`. Wait and call the same tool again.

## Before the listing is live

There is no install path until the Client ID Metadata Document rule above is deployed. After that, a company on a public HTTPS Paperclip pastes the server URL. This does not sign them in.

```
https://api.greentick.ai/mcp
```

Connectors, then Connect your own MCP server. Leave Advanced authentication empty. If the consent page says the client is not allowed, copy `client_id` and `redirect_uri` from the address bar. The client id must be that instance's `https://{origin}/api/tools/oauth/client-metadata`, and the redirect must be `https://{origin}/api/tools/oauth/callback`.

## Updates

A connector change is an API deploy. Paperclip keeps the tool definitions from the last catalog sync until the connection refreshes actions. The slug stays `greentick`. A new tool is not in the reviewed permission set until that tool is sent to the same address and accepted.
