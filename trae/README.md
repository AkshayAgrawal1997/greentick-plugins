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

Sign in as the account owner when Authenticate is available. The listing email that asks TRAE for that redirect is in `LISTING.md`. Nothing is sent, published, scheduled, enrolled, or enabled until you ask for that action.

## Data

The plugin files store nothing. TRAE sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. TRAE keeps the OAuth tokens. Retention follows https://greentick.ai/privacy-policy/.
