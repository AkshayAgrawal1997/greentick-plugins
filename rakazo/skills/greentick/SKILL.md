---
name: greentick
description: "Use a signed-in GreenTick account for WhatsApp messages, templates, broadcasts, contacts, and automations. Load this before any GreenTick action."
---

# GreenTick

Use the signed-in owner's GreenTick account. Tools come from the `greentick` MCP server. Load `choose-account` before the first tool call, then load the skill that matches the request.

Nothing is sent, published, scheduled, booked, enrolled, enabled, or deleted until the user asks for that action. This connection does not buy, change, pause, cancel, or pay a plan.

## When to use

Follow the skill that matches the request:

| Request | Skill |
| --- | --- |
| Choose the WhatsApp account or phone line | `choose-account` |
| Send an approved template | `send-approved-template` |
| Reply in an open chat | `reply-in-open-chat` |
| Draft a reply and wait | `suggest-reply` |
| Preview or schedule a broadcast | `schedule-broadcast` |
| Schedule or cancel one template | `schedule-or-cancel-message` |
| File a template or header image | `submit-template` |
| Save contacts, labels, or attributes | `import-contacts` |
| Create or publish a workflow | `publish-workflow` |
| Enroll people in a published automation | `enroll-automation` |
| Set up or enable an AI bot | `enable-ai-bot` |
| Assign a Live Chat thread | `assign-live-chat` |
| Share or add a catalog product | `send-catalog-product` |
| Publish or send a WhatsApp Flow | `send-whatsapp-flow` |
| Book, move, or cancel an appointment, or send the booking form | `manage-bookings` |
| Read the plan, usage, or an invoice | `check-plan-usage` |

## Pitfalls

- A 401 means GreenTick is not signed in on this Rakazo server. Stop and tell the user to open Integrations, edit the GreenTick server, and choose Sign in. The client id is `https://api.greentick.ai/.well-known/rakazo-client.json` and it has no secret. Do not invent a token, and do not retry with a `gt_live_` key or a different host.
- If no GreenTick tool appears, ask the user to choose Use in this bot for the GreenTick server.
- A failed send is not a delivery. Say what the tool returned.
- Text and media need an open 24-hour window. An approved template does not.

## Verification

A read such as `list_wabas` or `list_templates` returns this owner's accounts or templates. A send, publish, schedule, enroll, enable, or delete has not run unless the user asked for it and the tool result says it did.
