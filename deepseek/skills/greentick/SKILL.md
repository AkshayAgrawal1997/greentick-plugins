---
name: greentick
description: Use a signed-in GreenTick account for WhatsApp messages, templates, broadcasts, contacts, and automations. Load this before any GreenTick action.
---

# GreenTick

Use the signed-in owner's GreenTick account. Tools are named `mcp__greentick__` plus the raw name below. Load the skill that matches the request before the first tool call.

Nothing is sent, published, scheduled, booked, enrolled, enabled, or deleted until the user asks for that action. This connection does not buy, change, pause, cancel, or pay a plan.

## When to use

| Request | Skill | First tool |
| --- | --- | --- |
| Choose the WhatsApp account or phone line | choose-account | `mcp__greentick__list_wabas` |
| Send an approved template | send-approved-template | `mcp__greentick__list_templates` |
| Reply in an open chat | reply-in-open-chat | `mcp__greentick__list_conversations` |
| Draft a reply and wait | suggest-reply | `mcp__greentick__list_conversations` |
| Preview or schedule a broadcast | schedule-broadcast | `mcp__greentick__list_templates` |
| Schedule or cancel one template | schedule-or-cancel-message | `mcp__greentick__send_message` |
| File a template or header image | submit-template | `mcp__greentick__get_limits` |
| Save contacts, labels, or attributes | import-contacts | `mcp__greentick__list_labels` |
| Create or publish a workflow | publish-workflow | `mcp__greentick__get_limits` |
| Enroll people in a published automation | enroll-automation | `mcp__greentick__list_automations` |
| Set up or enable an AI bot | enable-ai-bot | `mcp__greentick__get_limits` |
| Assign a Live Chat thread | assign-live-chat | `mcp__greentick__list_conversations` |
| Share or add a catalog product | send-catalog-product | `mcp__greentick__list_catalogs` |
| Publish or send a WhatsApp Flow | send-whatsapp-flow | `mcp__greentick__get_limits` |
| Book, move, or cancel an appointment, or send the booking form | manage-bookings | `mcp__greentick__list_booking_services` |
| Read the plan, usage, or an invoice | check-plan-usage | `mcp__greentick__get_plan` |

Skill steps name tools without the `mcp__greentick__` prefix. Call the prefixed name.

## Pitfalls

- No GreenTick tools means this profile is not signed in. Stop and tell the user to connect GreenTick on the Plugins page. Do not invent a token.
- A failed send is not a delivery. Say what the tool returned.
- Text and media need an open 24-hour window. An approved template does not.
