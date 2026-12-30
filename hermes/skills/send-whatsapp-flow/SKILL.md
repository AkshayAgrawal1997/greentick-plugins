---
name: send-whatsapp-flow
description: "Publish a WhatsApp Flow and send it in a chat. Use when the user wants a form published or sent."
version: 1.0.0
author: GreenTick
license: Apache-2.0
platforms: [linux, macos, windows]
tags: [WhatsApp, GreenTick, Flows]
related_skills: [choose-account]
---

Resolve the account with the greentick:choose-account skill first.

1. Call `get_limits`, then `validate_flow` before `create_flow` or `update_flow`.
2. Call `publish_flow` only after the draft is valid and the user asks to publish.
3. Call `send_flow` only after the Flow is published and the user asks to send it. Pass `metaFlowId` from `list_flows`, `get_flow`, or `create_flow`. It is numeric. Do not send a 24-character id.
4. Sending needs an open 24-hour window. If the window is closed, say so.
5. A Flow with `systemKind` `bookings` in `list_flows` is the booking form. Do not update, publish, or send it with a Flow tool. They return `FLOW_MANAGED_BY_BOOKINGS`. Use the greentick:manage-bookings skill and `send_booking_form`.
