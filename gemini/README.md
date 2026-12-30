# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in Gemini CLI.

## Use it

Gemini CLI installs an extension from a folder that contains `gemini-extension.json`. This repository keeps one folder per client, so install this folder:

```
git clone https://github.com/AkshayAgrawal1997/greentick-plugins.git
gemini extensions install ./greentick-plugins/gemini
```

Leave port 7777 free. That is the fixed sign-in callback. Start Gemini CLI and run:

```
/mcp auth greentick
```

Sign in as the GreenTick account owner and choose a default WhatsApp Business account. Then ask to list approved templates, reply in an open chat, or schedule a broadcast. Nothing is sent, published, scheduled, booked, enrolled, or enabled until you ask for that action.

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

The extension files store nothing. Gemini CLI sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. Retention follows the GreenTick privacy policy at https://greentick.ai/privacy-policy/.
