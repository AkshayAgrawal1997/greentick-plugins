# GreenTick

Use a signed-in GreenTick account to send WhatsApp messages, file templates, schedule broadcasts, and run automations from a conversation in Hermes Agent.

## Use it

Install this folder from the repository. It stays off until you enable it:

```
hermes plugins install AkshayAgrawal1997/greentick-plugins/hermes --no-enable
hermes plugins enable greentick
```

A portable package cannot ask for OAuth on its own, and Hermes does not read a `config.yaml` from this package. Add a same-named server to `~/.hermes/config.yaml`. That entry replaces the copy in `mcp.json`. Paste the block in `examples/config.oauth.yaml`:

```yaml
mcp_servers:
  greentick:
    url: "https://api.greentick.ai/mcp"
    auth: oauth
    timeout: 120
    trust: untrusted
```

Sign in once. Hermes opens a browser, waits on `http://127.0.0.1:27890/callback` through `27894`, and stores the tokens:

```
hermes mcp login greentick
hermes mcp test greentick
```

Sign in as the GreenTick account owner and choose a default WhatsApp Business account. Then ask to list approved templates, reply in an open chat, or schedule a broadcast. Nothing is sent, published, scheduled, booked, enrolled, or enabled until you ask for that action. `plugin.json` sets this server to `trust: untrusted` and `timeout: 120`. A tool that is not marked read-only asks before it runs.

The server's protected-resource document sets `resource` to `https://api.greentick.ai/mcp`. Hermes signs in against that URL. Keep the server name `greentick`.

To try this folder before it is on the catalog, copy it to `~/.hermes/plugins/greentick` and run `hermes plugins enable greentick`. The sign-in block above is still required.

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

The plugin files store nothing. Hermes sends contacts, phone numbers, and message or template content to your GreenTick account through `https://api.greentick.ai/mcp`, and GreenTick sends the WhatsApp message through Meta. Hermes keeps the OAuth tokens in its own token store. Retention follows the GreenTick privacy policy at https://greentick.ai/privacy-policy/.
