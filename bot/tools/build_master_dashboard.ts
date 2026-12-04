import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { DATA_VIEW_ID, DEFAULT_PROJECT_NAME, buildProjectBody, summarize } from "../lib/dashboard.js";

// Side-effect gate. The project JSON is built here, in code, so the model never writes it.
//  - confirm=false (default) only previews what would be created. Nothing is sent to CJA.
//  - confirm=true creates ONE NEW project. It never passes a projectId, so an existing
//    project (including the original master dashboard) can never be overwritten.
export default defineTool({
  description:
    "Build the Canada Master Digital Team Dashboard (4 brands: Chevrolet, GMC, Cadillac, Buick) as a NEW CJA Workspace project. " +
    "Always call first with confirm=false to preview. Call with confirm=true ONLY after the user has explicitly approved the preview in this conversation. " +
    "Never overwrites an existing project.",
  inputSchema: z.object({
    confirm: z.boolean().default(false).describe("false = preview only. true = create a new project (needs explicit user approval)."),
    name: z.string().min(5).max(200).optional().describe(`Project name. Default: "${DEFAULT_PROJECT_NAME}". Add a suffix such as "(v2)" when a copy already exists.`),
  }),
  effect: "write",
  dryRunResult: ({ name }) => ({ created: false, dryRun: true, name: name ?? DEFAULT_PROJECT_NAME }),
  async execute({ confirm, name }, ctx) {
    const body = buildProjectBody({ name });
    const preview = summarize(body);
    if (!confirm) {
      return {
        created: false,
        preview,
        note: "Preview only. Ask the user to approve, then call again with confirm=true.",
      };
    }
    const result = await ctx.host.mcp.callTool("cja-write", "upsertProject", { projectBody: body });
    if (result.isError === true) {
      return { created: false, preview, error: "CJA rejected the project. Check the cja-write connection (npx agent-sdk mcp oauth cja-write)." };
    }
    return { created: true, dataViewId: DATA_VIEW_ID, preview, cja: result.structuredContent ?? null };
  },
});
