# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in TRAE.

The plugin is this folder. TraeWork reads `.trae-plugin/plugin.json`. Skills are in `skills/`. `mcp.json` points at `https://api.greentick.ai/mcp` and has no token.

## Try it before it is listed

Copy each skill folder into the global skills directory. International TRAE uses `~/.trae/skills`. TRAE China uses `~/.trae-cn/skills`. A project copy goes in `.trae/skills/` at the project root.

Paste `mcp.json` at Settings > MCP > Add > Create Manually. Leave out `headers`. A `gt_live_` key cannot connect.

```json
{
  "mcpServers": {
    "greentick": {
      "url": "https://api.greentick.ai/mcp"
    }
  }
}
```

Or open this install link and confirm it in TRAE:

```
trae://trae.ai-ide/mcp-import?type=http&name=greentick&config=eyJ1cmwiOiJodHRwczovL2FwaS5ncmVlbnRpY2suYWkvbWNwIn0%3D
```

Sign in as the account owner when Authenticate is available. The listing email that asks TRAE for that redirect is in `LISTING.md`. Nothing is sent, published, scheduled, booked, enrolled, or enabled until you ask for that action.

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

The plugin files store nothing. TRAE sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. TRAE keeps the OAuth tokens. Retention follows https://greentick.ai/privacy-policy/.
