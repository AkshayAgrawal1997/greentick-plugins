---
name: publish-workflow
description: "Save and publish a WhatsApp automation workflow. Use when the user wants an automation created or turned on."
version: 1.0.0
author: GreenTick
license: Apache-2.0
platforms: [linux, macos, windows]
tags: [WhatsApp, GreenTick, Automations]
related_skills: [choose-account]
---

Resolve the account with the greentick:choose-account skill first.

1. Call `get_limits`, then `get_workflow_catalog` if you need the step types.
2. Call `validate_workflow` before `create_workflow` or `update_workflow`.
3. A saved workflow is a draft. It does not run until `publish_workflow`.
4. Call `publish_workflow` only after validation passed, the draft is saved, and the user asks to publish. Publishing switches it on.
5. Do not pass `phoneNumberRef` on a workflow. An empty phone field in the result is expected.
6. A condition needs only one of `then` or `else`. The branch you leave out ends the automation. A condition with neither branch cannot be published.
7. Pass `oncePerCustomer` true only when a customer who already finished this automation should not start it again. Leave it out otherwise. It defaults to false.
8. A `send_booking_form` step sends the booking form. Pass `serviceId` from `list_booking_services`, or leave it out so the customer picks a service. The next step runs as soon as the form is sent.
