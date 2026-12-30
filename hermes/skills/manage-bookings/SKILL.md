---
name: manage-bookings
description: "Read free slots, book, move, or cancel an appointment, and send the booking form. Use when the user asks about bookings, appointments, or free times."
version: 1.0.0
author: GreenTick
license: Apache-2.0
platforms: [linux, macos, windows]
tags: [WhatsApp, GreenTick, Bookings]
related_skills: [choose-account]
---

Resolve the account with the greentick:choose-account skill first.

1. Call `list_booking_services` for the service `id`, and `list_booking_profiles` for who or what gets booked. Amounts such as `priceMinor` are in the smallest unit, so 60000 is ₹600.
2. Before booking or moving, call `get_booking_availability` with the `serviceId` and a `date` in the business time zone. Offer only the times it returns.
3. Call `create_booking` only after the user asks. Pass a slot's `startAt` unchanged and the customer's number as `contactWaId`. Pass `profileId` when the service has more than one profile.
4. A result with status `held` is waiting for an online payment for 5 minutes. Say it is waiting for payment, not confirmed.
5. Find a booking with `list_bookings` and `contactWaId`. Call `reschedule_booking` or `cancel_booking` only after the user asks. A cancel cannot be undone.
6. This connection does not refund a payment, and `cancel_booking` does not refund one. Say a paid booking still needs its refund on the Bookings dashboard.
7. Call `send_booking_form` with `contactWaId` and `serviceId` only after the user asks. It needs an open 24-hour window. Do not send the booking form with `send_flow`.
8. `SLOT_TAKEN` means the time just went. Read availability again. `BOOKINGS_OFF` and `FORM_NOT_READY` are fixed in Bookings setup on the dashboard. `FEATURE_NOT_INCLUDED` means the plan does not include Bookings.
