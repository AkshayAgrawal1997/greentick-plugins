---
name: schedule-broadcast
description: "Preview and schedule a WhatsApp broadcast. Use when the user wants to message a label or a list of contacts at once."
version: 1.0.0
author: GreenTick
license: Apache-2.0
platforms: [linux, macos, windows]
tags: [WhatsApp, GreenTick, Broadcasts]
related_skills: [choose-account]
---

Resolve the account with the greentick:choose-account skill first. Do not pass `waba_id` as `all`.

1. Call `list_templates` and use an `APPROVED` template.
2. Call `create_broadcast` with the audience. If it returns `needsInput`, ask every question and wait.
3. Call `preview_broadcast` and tell the user the recipient count.
4. Call `schedule_broadcast` only after the user accepts that count and asks to schedule. That tool schedules the broadcast. Do not tell the user to schedule it in the GreenTick dashboard.
5. Pass `scheduledDateTime` at least 5 minutes ahead and within 30 days. Use the account timezone from `get_account` when the user does not name a zone. Pass an ISO offset when they name one, for example `2026-12-16T10:00:00+05:30`.
6. Tell the user the time it will send. A scheduled broadcast is not delivered yet.
