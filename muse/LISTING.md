# List GreenTick on Muse

The connector is the live server at `https://api.greentick.ai/mcp`. Muse has no plugin package. Submit the hosted server at https://platform.muse.ai. Guidelines are at https://platform.muse.ai/docs. The Connector Terms at https://platform.muse.ai/terms and the Connector Policies at https://platform.muse.ai/policies took effect on December 1, 2026.

Do this after the OAuth server is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, or `Authorization` header in this folder.

## Before you open the portal

1. Sign in at https://platform.muse.ai/login with the business that publishes GreenTick. The business name, site, and support address must match https://greentick.ai. The person submitting can deploy `https://api.greentick.ai` and has authority to submit this connector.
2. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported` and `authorization_response_iss_parameter_supported`. It does not implement dynamic client registration.
3. Use the redirect Muse shows on the form.
   - If Muse gives a public client document, the authorization server already fetches that document and allows a redirect listed on it. `client_id` is that document's URL. It has no secret. `token_endpoint_auth_method` is `none`. PKCE is `S256`.
   - If Muse asks for a confidential client, register that redirect on GreenTick's authorization server and set the client id and secret on the API host. Do not commit them. Muse holds the secret. The consent screen returns `iss` set to `https://api.greentick.ai`.
4. The only scopes are `mcp` and `offline_access`. There is no read-only scope. Say that on the form. Do not claim a read-only connection, and do not describe a write as a read. Muse asks on the first use of a read or a non-sensitive write. The user can then choose Always allow. A sensitive write asks every time. The choices are Allow once or Deny. Sensitive writes cannot be set to Always allow.
5. Leave these tools out of the submission. Connector Policies section 2.2 prohibits initiating or conducting bulk-messaging campaigns or unsolicited outreach: `create_broadcast`, `delete_broadcast`, `schedule_broadcast`, `preview_broadcast`, `list_broadcasts`, `get_broadcast`, `list_broadcast_deliveries`. A message or approved template goes to one chat the owner named. That is not a campaign.
6. Prepare a reviewer test account: a Starter, Standard, or Premium owner with the records each submitted tool needs. Include more than one WhatsApp Business account, some contacts, one label, one approved template, and one open chat. Add a disposable record for each submitted write that creates, changes, or deletes something. Sign-in must finish without an SMS code, email code, magic link, interactive multifactor prompt, or a developer. Put the password only in the portal. Keep that account, its permissions, and its test data working for the whole review and for as long as the connector is listed. Muse retests it, including automated checks.
7. Accept the Connector Platform Terms at https://platform.muse.ai/terms and the policies at https://platform.muse.ai/policies.
8. When the portal asks to verify the MCP server, set `MUSE_CHALLENGE` on the API host to the 64-character token in the file URL. Do not include the `muse-challenge=` prefix, and do not commit the token. Deploy, then confirm the file URL returns that one line as `text/plain` with HTTP 200 and no redirect. Choose Verify file. The check expires on the date the portal shows.

## Submit

Open the submission form. Paste the blocks below. Fix any extra intake field the form adds. Send credentials only through the form's secure field. The portal does not yet have a field for tool class. These classes are the annotation for guideline section 5.6 until that field opens.

### Connector overview

GreenTick is for account owners on a Starter, Standard, or Premium plan who already run WhatsApp Business in GreenTick. It is not a service for people under 18. Availability follows the owner's WhatsApp Business account. This submission does not add a country list.

From a Muse chat, the signed-in owner can list WhatsApp Business accounts and approved templates, read an open chat, draft a reply, send a message or an approved template they asked to send to one chat, schedule or cancel that one template, file a template with Meta, import contacts, and publish an automation. A send, schedule, enroll, or publish runs only after the owner asks for that action. A draft is not a send. A scheduled message is not delivered until its time. Allow once covers the recipient, template, and body shown on that prompt. A later call with a different recipient, template, body, or time is a new write.

This is better than browsing the dashboard. Muse uses the signed-in account, the approved template, and the customer-service window, and it returns the result in the chat. It does not hand the owner a link to finish the send.

The connector does not buy, change, pause, or cancel a plan. Those stay on Manage Plan in the dashboard. It does not take payment and it does not start Muse Checkout. A product card is a WhatsApp message. The customer pays in WhatsApp. The connector does not collect a card, a wallet credential, or other Restricted Checkout Data. It does not message a label or start a broadcast. It is not for people under 18.

### Business

- Name: GreenTick
- Site: https://greentick.ai
- Documentation: https://docs.greentick.ai/mcp-server
- Support: hello@greentick.ai and https://greentick.ai/contact-us/
- Security: hello@greentick.ai. An incident that involves data received through Muse is reported to Meta through the developer portal and the contacts in the Connector Terms.
- Privacy: https://greentick.ai/privacy-policy/
- Terms: https://greentick.ai/terms-conditions/
- Logo: https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/chatgpt/assets/icon.png
- Maintainer: the developer who can deploy `https://api.greentick.ai`

The privacy policy URL stays public and is not geoblocked. Keep the business name, site, logo, and support address consistent with https://greentick.ai.

### Data

The connector reads personal data: contacts, phone numbers, message and template content, labels, and conversation history. A billing view can include the plan, invoices, and the billing name, email, address, and tax id. It reads that data only to do the task the owner asked for.

Tool calls go to the owner's GreenTick account over TLS. A WhatsApp send then goes to Meta. Muse stores the OAuth tokens. This repository stores nothing. GreenTick and Meta each act as an independent controller of the data they process. GreenTick keeps the grant until the owner revokes it or it expires. Retention and deletion follow https://greentick.ai/privacy-policy/. Deleting a contact removes it from the contact list. It does not delete the WhatsApp chat. Access stops when the owner revokes the grant.

`create_webhook` returns a signing secret once, to the signed-in owner. Do not log it. Do not put it in a tool description. The connector does not take payment and does not store card data. It does not sell user data, build a profile for advertising, or infer a sensitive attribute the owner did not provide.

### Integration

Production. Not a test server. The Muse Checkout Terms do not apply. This connector does not initiate, authorize, or complete a purchase.

- Server URL: `https://api.greentick.ai/mcp`
- Authorization endpoint: `https://api.greentick.ai/oauth/authorize`
- Token endpoint: `https://api.greentick.ai/oauth/token`
- Scopes: `mcp` and `offline_access`
- PKCE: `S256`
- Resource: `https://api.greentick.ai/mcp`
- Sign-in page: `https://dashboard.greentick.ai`

Writes accept an `Idempotency-Key`. The same key returns the first result and does not send twice. A missing field returns `needsInput`. That is not a failed send. Ask the owner and call the same tool again. `TEMPLATE_NOT_APPROVED` means the template cannot be sent. `WINDOW_CLOSED` means the chat is outside the customer-service window, so only an approved template can be sent. `WORKFLOW_DRAFT` and `WORKFLOW_INACTIVE` mean the automation did not enroll anyone. A success with `scheduled: true` is scheduled, not delivered.

Writes are limited to 60 a minute per connected account. Over the limit, the tool returns `RATE_LIMITED` and `Retry-After`. Wait and call the same tool again. Do not claim the write succeeded.

### Tool classes

Muse classifies each tool. A tool that both reads and writes is a write. A send, schedule, enroll, or publish that messages someone is a sensitive write. Sensitive writes cannot be set to Always allow. Put these classes in the documentation. The portal annotation field is not open yet.

Read:

`list_wabas`, `get_limits`, `get_usage`, `get_plan`, `get_billing_info`, `list_invoices`, `get_media_guidelines`, `validate_template`, `get_template`, `list_templates`, `validate_workflow`, `list_workflows`, `get_workflow`, `get_workflow_catalog`, `get_workflow_analytics`, `validate_flow`, `list_flows`, `get_flow`, `list_flow_submissions`, `get_flow_phone_encryption`, `get_ai_bot_catalog`, `list_ai_bots`, `get_ai_bot_knowledge`, `list_catalogs`, `list_catalog_products`, `list_catalog_orders`, `export_workflows`, `get_flow_analytics`, `get_flows_analytics`, `list_ads`, `list_conversations`, `list_conversation_messages`, `list_teammates`, `list_teams`, `suggest_reply`, `list_contacts`, `get_contact`, `list_labels`, `get_label`, `list_attributes`, `get_attribute`, `list_automations`, `list_phone_numbers`, `get_account`, `list_booking_services`, `list_booking_profiles`, `get_booking_availability`, `list_bookings`, `get_booking`, `list_booking_payments`

Write:

`set_default_waba`, `set_default_phone`, `upload_media`, `generate_template`, `create_template`, `delete_template`, `create_workflow`, `update_workflow`, `create_workflow_from_template`, `discard_workflow_draft`, `delete_workflow`, `create_flow`, `update_flow`, `deprecate_flow`, `delete_flow`, `create_ai_bot`, `update_ai_bot`, `delete_ai_bot`, `add_ai_bot_knowledge`, `retry_ai_bot_knowledge`, `delete_ai_bot_knowledge`, `test_ai_bot`, `disable_ai_bot`, `create_catalog_product`, `update_catalog_product`, `delete_catalog_product`, `assign_conversation`, `create_contacts`, `update_contacts`, `delete_contact`, `create_labels`, `update_label`, `delete_label`, `create_attributes`, `update_attribute`, `delete_attribute`, `create_webhook`, `delete_webhook`, `cancel_scheduled_message`, `mark_message_read`, `mark_conversation_read`, `create_booking_service`, `update_booking_service`, `delete_booking_service`, `create_booking_profile`, `update_booking_profile`, `delete_booking_profile`, `set_booking_attendance`, `mark_booking_paid`

`mark_message_read` and `mark_conversation_read` send a read receipt to the WhatsApp customer. `create_webhook` returns a signing secret once. A reviewer may move any of these three to sensitive.

Sensitive write:

`send_message`, `send_conversation_media`, `send_catalog_message`, `send_product_message`, `send_product_list`, `send_product_carousel`, `send_flow`, `enroll_automation`, `send_ad_conversions`, `enable_ai_bot`, `publish_workflow`, `set_workflow_active`, `publish_flow`, `send_booking_form`, `create_booking`, `reschedule_booking`, `cancel_booking`

`publish_workflow` and `set_workflow_active` can start or stop messages to customers. `enable_ai_bot` lets the bot reply in WhatsApp. `publish_flow` makes a Flow sendable. `send_product_message`, `send_product_list`, and `send_product_carousel` send a product card. They do not charge a card. `send_message` with `scheduledAt` schedules one template to one chat. Cancel it with `cancel_scheduled_message` before it sends.

`send_booking_form`, `create_booking`, `reschedule_booking`, and `cancel_booking` message the WhatsApp customer. `create_booking` for a service that takes online payment sends the customer a payment request. The customer pays in their own payment app. No tool charges a card or refunds a payment. `list_booking_payments` only reads. The booking tools need the Standard or Premium plan.

Withheld under Connector Policies section 2.2:

`create_broadcast`, `delete_broadcast`, `schedule_broadcast`, `preview_broadcast`, `list_broadcasts`, `get_broadcast`, `list_broadcast_deliveries`

### Test account and demo

On the form, give the reviewer account, the login URL `https://dashboard.greentick.ai`, and how to finish sign-in. Say the account has no second factor. The account must be able to run every tool in the classes above. Say on the form when a submitted tool needs a catalog, Flow, or bot the account does not have yet, and add that record before review. There is no checkout test. This connector does not charge a card.

Walk through these and stop where they say to stop:

1. List WhatsApp Business accounts and the saved default. Do not send anything.
2. List approved templates with name and language. Do not send anything.
3. Draft a reply for the latest open chat. Do not send it.
4. List the contacts on one label and the count. Do not message them.
5. Read the plan name, status, and usage for this period. Do not change the plan.

Also show one send the reviewer approves, then the same send refused, so review can see the sensitive-write prompt. For one scheduled template, use `send_message` with `scheduledAt` at least 5 minutes ahead and cancel it with `cancel_scheduled_message` before it sends.

## After review

Approval is not featuring. Approved connectors show up for the Muse agent and in Settings, then Connectors. Featuring is a separate decision. Check status in the portal. Muse does not answer status email.

After approval, say in plain text that the connector works with Muse. Do not say Meta endorses, certifies, or partners with GreenTick.

A connector change is an API deploy. The listed tools stay the ones Muse approved. Submit the connector again and wait for approval before changing its purpose, the tasks it completes, or the data it processes, and before adding a tool. A withheld broadcast tool stays out.
