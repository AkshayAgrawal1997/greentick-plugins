# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in Rakazo.

## Use it

Rakazo Cloud or a self-hosted Rakazo. Open Integrations, choose +, then From GitHub, and paste this folder:

```
https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/rakazo
```

Choose Preview. Check that the GreenTick server and the skills are listed, then choose Connect. Add the skills from the Skills section. With a bot selected, choose Use in this bot for the GreenTick server.

GreenTick does not offer dynamic client registration. A `gt_live_` key cannot connect. After Connect, open Integrations, choose +, then Manage MCP servers, edit GreenTick, and expand Advanced.

- Client ID: `https://api.greentick.ai/.well-known/rakazo-client.json`
- Client secret: leave empty

Choose Sign in. Sign in as the GreenTick account owner and choose a default WhatsApp Business account. Then ask to list approved templates, reply in an open chat, or schedule a broadcast. Nothing is sent, published, scheduled, enrolled, or enabled until you ask for that action.

On Rakazo Cloud the callback is `https://app.rakazo.com/mcp/oauth/callback`. The desktop app signs in on `http://127.0.0.1` or `http://localhost`, any port, and only on `/mcp/oauth/callback`. A self-hosted Rakazo whose public address is not `https://app.rakazo.com` needs that address's `/mcp/oauth/callback` allowed on the GreenTick authorization server before Sign in can finish.

## Data

The plugin files store nothing. Rakazo sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. Rakazo keeps the OAuth tokens. Retention follows the GreenTick privacy policy at https://greentick.ai/privacy-policy/.
