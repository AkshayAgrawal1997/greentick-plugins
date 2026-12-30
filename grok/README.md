# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in Grok.

## Use it

On grok.com, open Connectors, choose New Connector, then Custom.

- Name: `GreenTick`
- Server URL: `https://api.greentick.ai/mcp`
- Client ID: `https://api.greentick.ai/.well-known/grok-client.json`
- Client secret: leave empty
- Authorization endpoint: `https://api.greentick.ai/oauth/authorize`
- Token endpoint: `https://api.greentick.ai/oauth/token`
- Scopes: `mcp` and `offline_access`
- Token auth method: none (PKCE)

Sign in as the GreenTick account owner and choose a default WhatsApp Business account. Then ask to list approved templates, reply in an open chat, or schedule a broadcast. Nothing is sent, published, scheduled, booked, enrolled, or enabled until you ask for that action.

Grok Build installs this folder. The server entry is already in `.mcp.json`.

```
grok plugin install AkshayAgrawal1997/greentick-plugins#grok --trust
```

To try the folder before it is listed, install it from a clone:

```
grok plugin install ./greentick-plugins/grok --trust
```

Sign in from `/mcps`. A `gt_live_` key cannot connect.

## What the server can do

The server at `https://api.greentick.ai/mcp` can send, publish, book, delete, and change access. It does not take payment or refund one.

- **Send.** A WhatsApp message, media file, approved template, Flow, or catalog message, one chat at a time. A broadcast goes to a saved label. An ad conversion can be sent for chats that came from an ad.
- **Publish.** A workflow or a Flow, and a template submitted to Meta.
- **Book.** An appointment for a customer, on Standard and Premium. It can move or cancel a booking, send the booking form, and add or change the services and profiles customers book. A booking for a paid service sends the customer a payment request on WhatsApp. The customer pays in their own payment app. The tools do not charge a card and do not refund a payment.
- **Delete.** A template, workflow, Flow, broadcast, contact, label, attribute, bot, knowledge source, webhook, booking service or profile, or a scheduled message that has not sent yet.
- **Change access.** The default WhatsApp account or phone line, who a chat is assigned to, whether a workflow or bot is on, and webhook subscriptions.
- **Payment.** These tools do not buy, change, pause, cancel, or pay a plan.

Nothing is sent, published, scheduled, booked, enrolled, deleted, or switched on until you ask.

## Data

The plugin files store nothing. Grok sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. Retention follows the GreenTick privacy policy at https://greentick.ai/privacy-policy/.
