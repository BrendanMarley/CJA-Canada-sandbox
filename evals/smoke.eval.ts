import { defineEval, includes } from "@grok/agent-sdk/evals";

// These cases need no CJA login: they only exercise the build-gate and the built-in knowledge.
export default defineEval({
  tags: ["smoke"],
  cases: [
    {
      id: "build-previews-first",
      description: "A request to build the dashboard must preview first and never create.",
      async test(t) {
        await t.send("Build the Canada master dashboard for the four brands.");
        t.succeeded();
        // Exactly one call, and it is the preview. A confirm=true call would be a second call or a different input.
        t.calledTool("build_master_dashboard", { input: { confirm: false }, count: 1 });
        t.maxToolCalls(3);
      },
    },
    {
      id: "kpi-definitions",
      description: "KEA is explained from the reference skill (MOV and BYO).",
      async test(t) {
        await t.send("In one sentence, what counts as a KEA on these sites?");
        t.succeeded();
        t.check(t.reply, includes(/MOV|Model Overview/i));
        t.check(t.reply, includes(/BYO|Build Your Own/i));
      },
    },
  ],
});
