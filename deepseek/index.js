/**
 * Registers GreenTick's hosted MCP server with the shared MCP manager and
 * shows the account on the Plugins page. The manager owns the connection,
 * the OAuth grant, and sign-out.
 */
import { COPY } from "./copy.js";

export const name = "greentick";
export const inject = ["mcpManager", "systemPrompt"];

const SERVER_NAME = "greentick";
const SERVER_URL = "https://api.greentick.ai/mcp";
const CREDENTIAL_KEY = "mcp-client/greentick";
const CLIENT_ID = "https://api.greentick.ai/.well-known/deepseek-client.json";
const GUIDANCE = [
  "Tools named `mcp__greentick__*` come from the GreenTick plugin. In user-facing replies, call it GreenTick, not MCP.",
  "If no `mcp__greentick__*` tool appears, GreenTick is not connected yet. Ask the user to connect it on the GreenTick plugin page in Plugins.",
  "Use the signed-in GreenTick account for WhatsApp. Call `mcp__greentick__list_wabas` before the first GreenTick action.",
  "When the account is unnamed, the user names an account, or a send needs a phone line, resolve the account before the change.",
  "Send, publish, schedule, enroll, enable, import, assign, or delete only after the user asks for that action. A draft or a preview stops and waits. Schedule a broadcast with preview_broadcast, then schedule_broadcast after the user accepts the recipient count. Do not tell the user to schedule it in the GreenTick dashboard.",
  "Plan changes stay on Manage Plan in the GreenTick dashboard. Use only a WhatsApp Business account this owner owns.",
  "When a tool returns needsInput, ask for each missing field and wait. Do not invent a value. Do not describe a failed send as delivered.",
  "A `gt_live_` key cannot connect. Skill steps name tools by their raw name, such as `list_wabas`. Call `mcp__greentick__` plus that name.",
].join(" ");

export function apply(ctx, config = {}) {
  const url = typeof config.url === "string" && config.url.trim() ? config.url.trim() : SERVER_URL;
  const toolLoading = config.toolLoading === "eager" ? "eager" : "on-demand";
  ctx.mcpManager.register(SERVER_NAME, {
    transport: "streamable-http",
    url,
    toolLoading,
    toolCallTimeoutMs: 120000,
    oauth: {
      credentialKey: CREDENTIAL_KEY,
      clientId: CLIENT_ID,
      scope: "mcp offline_access",
    },
  });
  ctx.systemPrompt.section({
    name: SERVER_NAME,
    order: ctx.systemPrompt.getSectionOrder("MCP_SERVERS"),
    text: GUIDANCE,
  });
  ctx.inject(["mcpAccounts"], (scope) => {
    scope.effect(
      () => scope.mcpAccounts.register({
        server: SERVER_NAME,
        packageName: "dsh-greentick",
        copy: COPY,
      }),
      "greentick: Plugins page account",
    );
  });
}
