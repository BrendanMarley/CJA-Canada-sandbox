// Privileged CJA connection. The model never sees it: only the gated
// build_master_dashboard tool reaches it through ctx.host.mcp, and it can only call upsertProject.
// Authorize once per machine:  npx agent-sdk mcp oauth cja-write
import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  url: "https://cja-mcp.adobe.io/mcp",
  oauth: true,
  tools: ["upsertProject"],
});
