// Read-only Adobe Customer Journey Analytics connection for questions and deep dives.
// Authorize once per machine:  npx agent-sdk mcp oauth cja
import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  url: "https://cja-mcp.adobe.io/mcp",
  oauth: true,
  // Named tools on local turns (otherwise the model can't see them by name).
  advertiseTools: true,
  // The model never writes to CJA. Project creation goes through the gated
  // build_master_dashboard tool (host-connections/cja-write.ts) instead.
  disallowedTools: ["upsertProject", "upsertSegment", "upsertCalculatedMetric", "upsertAudience", "submitFeedbackOrReportError"],
});
