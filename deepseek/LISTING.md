# List GreenTick on DeepSeek Harness

The connector is the live server at `https://api.greentick.ai/mcp`. The plugin is this `deepseek/` folder. DeepSeek Harness reads `package.json` and `cordis.patch.yml` here. The package name is `dsh-greentick`.

Do this after the OAuth change that serves the DeepSeek client document is deployed. A `gt_live_` key cannot connect. Do not put a client secret, token, or `Authorization` header in this folder.

## Before you submit

1. Confirm `https://api.greentick.ai/.well-known/oauth-protected-resource` and `https://api.greentick.ai/.well-known/oauth-authorization-server` are public. The protected-resource `resource` is `https://api.greentick.ai/mcp`. The authorization server advertises `client_id_metadata_document_supported`. It does not implement dynamic client registration.
2. Confirm `https://api.greentick.ai/.well-known/deepseek-client.json` returns the public client. `client_id` is that same URL. It has no secret. `token_endpoint_auth_method` is `none`.
3. The authorization server accepts that client on `http://127.0.0.1` and `http://localhost`, any port, for this path only:
   - `/mcp/oauth/callback/0337e3c19e6fe6a4437268fefcc4426c84d3bad1ed68d0ede788602c9b900f9d`
   That path is the SHA-256 of the credential key `mcp-client/greentick`. The consent screen returns `iss` set to `https://api.greentick.ai`.
4. Make this repository public before a listing goes live. It can stay private while you validate. Add the GitHub topics `dsh-plugin` and `deepseek-harness`.
5. Install this folder on DeepSeek Harness 0.2.3 or newer, Web or Desktop profile, with `dsh plugin --profile web add ./deepseek`. Connect from the GreenTick page in Plugins as a Starter, Standard, or Premium owner. Ask it to list accounts and approved templates, and do not send anything.

## Submit

DeepSeek does not take a self-serve catalog entry. Two community indexes do.

Open a pull request on `awesome-dsh-plugin/awesome-dsh-plugin` that adds `data/plugins/AkshayAgrawal1997__greentick-plugins--deepseek.yml`. Do not edit the generated READMEs.

```yaml
url: https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/deepseek
name: AkshayAgrawal1997/greentick-plugins#deepseek
category: tools
description:
  en: Send and manage WhatsApp messages, templates, broadcasts, and automations from a conversation.
  zh: 在对话中发送并管理 WhatsApp 消息、模板、群发和自动化。
icon: https://raw.githubusercontent.com/AkshayAgrawal1997/greentick-plugins/main/deepseek/assets/logo.png
```

Open a plugin request on `polang233/dsh-plugin-index`. Point it at this directory. A pinned commit is enough. An npm release of `dsh-greentick` is optional. Say the package is a hosted connector: tool calls go to the user's GreenTick account, then to WhatsApp through Meta. DeepSeek Harness stores the OAuth tokens. The package has no install script, telemetry, background process, or credential file.

Network endpoints:

- `https://api.greentick.ai/mcp`
- `https://api.greentick.ai/.well-known/oauth-protected-resource`
- `https://api.greentick.ai/.well-known/oauth-authorization-server`
- `https://api.greentick.ai/.well-known/deepseek-client.json`
- `https://api.greentick.ai/oauth/authorize`
- `https://api.greentick.ai/oauth/token`
- `https://dashboard.greentick.ai` for the consent screen

The names `dsh-greentick` and `greentick` do not change after release. Raise `version` in `package.json` on every later release. Keep `engines.dsh` on the 0.2 line until a 0.3 release is checked.

On the disclosure, say the plugin reads personal data (contacts, phone numbers, message and template content), sends that data to GreenTick and then to WhatsApp through Meta, keeps nothing in the plugin files, follows https://greentick.ai/privacy-policy/, and is not for people under 18. It does not take payment.

## Before the listing is live

Someone can install the folder directly:

```
git clone https://github.com/AkshayAgrawal1997/greentick-plugins.git
dsh plugin --profile web add ./greentick-plugins/deepseek
```

They still connect from the GreenTick page in Plugins. Copy `skills/` to `~/.dsh/skills/` when the workflows should load as skills.

## Updates

A plugin change is a push, then a note on each listing that names the new commit and version. A connector change is an API deploy. Installed copies stay on the installed version until `dsh plugin --profile web update dsh-greentick`.
