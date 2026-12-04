# GreenTick plugins

Public plugins for AI clients that talk to GreenTick. Each client has its own folder. This repository does not contain API keys.

| Folder | Client |
| --- | --- |
| `claude/` | Claude plugin and directory listing notes |
| `chatgpt/` | ChatGPT and Codex plugin and directory listing notes |
| `cursor/` | Cursor plugin and marketplace listing notes |
| `gemini/` | Gemini CLI extension and gallery listing notes |
| `hermes/` | Hermes Agent plugin and catalog listing notes |
| `openclaw/` | OpenClaw plugin and ClawHub listing notes |
| `grok/` | Grok plugin and Grok Build listing notes |
| `deepseek/` | DeepSeek Harness plugin and listing notes |
| `rakazo/` | Rakazo plugin and marketplace listing notes |
| `muse/` | Muse connector listing notes |
| `composio/` | Composio toolkit listing notes |
| `trae/` | TRAE plugin and marketplace listing notes |
| `cue/` | Cue Apps connector listing notes |
| `perplexity/` | Perplexity connector proposal notes |
| `nanoclaw/` | NanoClaw template listing notes |
| `openbot/` | OpenBot Marketplace listing notes |
| `paperclip/` | Paperclip connector listing notes |

Claude Code installs it from this repository:

```
/plugin install greentick --marketplace AkshayAgrawal1997/greentick-plugins
```

Codex installs the ChatGPT package from this repository:

```
codex plugin marketplace add AkshayAgrawal1997/greentick-plugins
codex plugin add greentick@greentick
```

Cursor installs it from the marketplace, or from this repository imported as a team marketplace. The manifest is `.cursor-plugin/marketplace.json`.

Gemini CLI installs the extension from the `gemini/` folder:

```
gemini extensions install ./greentick-plugins/gemini
```

OpenClaw installs this folder, then signs in with `openclaw mcp login greentick`. The steps are in `openclaw/README.md`:

```
openclaw plugins install ./greentick-plugins/openclaw
```

Grok Build installs the `grok/` folder. grok.com adds the same server as a custom connector. The steps are in `grok/README.md`:

```
grok plugin install AkshayAgrawal1997/greentick-plugins#grok --trust
```

DeepSeek Harness installs the `deepseek/` folder on a Web or Desktop profile, then connects from Plugins. The steps are in `deepseek/README.md`:

```
dsh plugin --profile web add ./greentick-plugins/deepseek
```

Rakazo installs this folder from Integrations → + → From GitHub, then signs in with the client id in `rakazo/README.md`. The folder URL is:

```
https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/rakazo
```

Hermes Agent installs this folder, then signs in with a same-named server entry. The steps are in `hermes/README.md`:

```
hermes plugins install AkshayAgrawal1997/greentick-plugins/hermes --no-enable
hermes plugins enable greentick
```

Muse has no plugin package. Submit the live server from `muse/LISTING.md` at https://platform.muse.ai.

Composio has no plugin package. Submit the live server from `composio/LISTING.md` at https://composio.dev/partnerships/toolkit.

TRAE has no public submit form. The plugin is the `trae/` folder. Send the listing email from `trae/LISTING.md`. The folder URL is:

```
https://github.com/AkshayAgrawal1997/greentick-plugins/tree/main/trae
```

Cue has no plugin package. Send the listing email from `cue/LISTING.md` to `contact@manus.im`. Cue Apps only shows connectors Cue has already listed.

Perplexity has no plugin package. Submit the live server from `perplexity/LISTING.md` on the connector proposal form. Questions go to `connectors@perplexity.ai`.

NanoClaw has no plugin package in this repository. A catalog entry is a pull request to `nanocoai/nanoclaw-templates` at `support/greentick`. Sign-in is not ready: OneCLI's custom connection is an API key, and this server rejects a `gt_live_` key. The steps are in `nanoclaw/LISTING.md`.

OpenBot has no plugin package. Submit a catalog pull request from `openbot/LISTING.md` on `nightly-labs/openbot`. The app installs the live server at `https://api.greentick.ai/mcp`.

Paperclip has no plugin package. Send the connector request from `paperclip/LISTING.md` to support@paperclip.ing, and open the catalog pull request only after Paperclip agrees to review it.
