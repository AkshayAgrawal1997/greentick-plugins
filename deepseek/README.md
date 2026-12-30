# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in DeepSeek Harness.

## Use it

DeepSeek Harness 0.2.3 or newer, on a Web or Desktop profile. A headless profile has no MCP manager, so this plugin does not start there.

Clone this repository and install this folder. The package name is `dsh-greentick`:

```
git clone https://github.com/AkshayAgrawal1997/greentick-plugins.git
dsh plugin --profile web add ./greentick-plugins/deepseek
```

Restart the profile. Open Plugins, open GreenTick, and choose Connect GreenTick. Sign in as the GreenTick account owner in a browser on the same computer, and choose a default WhatsApp Business account. Then ask to list approved templates, reply in an open chat, or schedule a broadcast. Nothing is sent, published, scheduled, booked, enrolled, or enabled until you ask for that action.

The client document is `https://api.greentick.ai/.well-known/deepseek-client.json`. It has no secret. DeepSeek Harness signs in with PKCE and stores the tokens. A `gt_live_` key cannot connect.

The callback is the Host address plus `/mcp/oauth/callback/0337e3c19e6fe6a4437268fefcc4426c84d3bad1ed68d0ede788602c9b900f9d`. That path is the SHA-256 of the fixed credential key `mcp-client/greentick`. The port changes with the Host. The browser that finishes sign-in has to reach that address.

Copy the workflows into the skill folder DeepSeek Harness already scans:

```
mkdir -p ~/.dsh/skills
cp -R greentick-plugins/deepseek/skills/* ~/.dsh/skills/
```

Tools stay out of the tool list until the agent loads them. Their public names start with `mcp__greentick__`.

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

The plugin files store nothing. DeepSeek Harness sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. DeepSeek Harness keeps the OAuth tokens in its own credential store. Retention follows the GreenTick privacy policy at https://greentick.ai/privacy-policy/.
