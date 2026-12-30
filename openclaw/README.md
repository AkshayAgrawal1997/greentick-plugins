# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in OpenClaw.

## Use it

Clone this repository and install this folder. OpenClaw installs a git repository from its root, and this plugin lives in `openclaw/`:

```
git clone https://github.com/AkshayAgrawal1997/greentick-plugins.git
openclaw plugins install ./greentick-plugins/openclaw
```

Start the Gateway, then sign in. OpenClaw opens a browser and waits on a localhost callback:

```
openclaw mcp login greentick
```

Sign in as the GreenTick account owner and choose a default WhatsApp Business account. Then ask to list approved templates, reply in an open chat, or schedule a broadcast. Nothing is sent, published, scheduled, booked, enrolled, or enabled until you ask for that action.

If `openclaw mcp list` does not show `greentick`, save the same server and sign in again. The block is in `examples/mcp.oauth.json`:

```
openclaw mcp set greentick '{"url":"https://api.greentick.ai/mcp","transport":"streamable-http","auth":"oauth","oauth":{"scope":"mcp offline_access","clientMetadataUrl":"https://api.greentick.ai/.well-known/openclaw-client.json"}}'
openclaw mcp login greentick
```

The client document is `https://api.greentick.ai/.well-known/openclaw-client.json`. It has no secret. Sign-in returns to `http://127.0.0.1` or `http://localhost` on `/oauth/mcp/callback`, `/oauth/callback`, or `/oauth/provider/callback`. A Gateway that uses a public HTTPS callback needs its own client document and an `mcp.servers.greentick` entry that names it.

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

The plugin files store nothing. OpenClaw sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. OpenClaw keeps the OAuth tokens in its own token store. Retention follows the GreenTick privacy policy at https://greentick.ai/privacy-policy/.
