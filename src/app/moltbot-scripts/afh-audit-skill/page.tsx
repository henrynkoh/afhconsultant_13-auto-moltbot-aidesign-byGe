import Link from 'next/link'

const afhAuditSkillCode = `// AFH WABO Audit Skill for Moltbot
// Save to ~/.clawdbot/skills/afh_audit.js or run as script

export const auditSkill = {
  name: "afh_inspection_audit",
  description: "Conducts an interactive AFH initial inspection using the WABO checklist.",

  async execute(agent, context) {
    const questions = [
      { id: 22, text: "Is the bedroom window net clear opening at least 5.7 sq ft?", wac: "R330" },
      { id: 46, text: "Are grab bars installed behind and beside the toilet?", wac: "51-51-0330" },
      { id: 91, text: "Is the water temperature between 105°F and 120°F?", wac: "388-76-10750" }
      // Expand with more from Top 100 as needed
    ];

    for (const q of questions) {
      await agent.sendMessage(\`[QUESTION \${q.id}] \${q.text} (Ref: \${q.wac})\`);
      const response = await agent.waitForMessage();

      if (response.attachments) {
        await agent.sendMessage("Analyzing photo for compliance...");
        const analysis = await agent.useSkill("nano-banana-pro", {
          prompt: \`Does this photo show a compliant \${q.text}? Look for dimensions or hardware types.\`,
          image: response.attachments[0]
        });
        await agent.sendMessage(\`AI Analysis: \${analysis}\`);
      }

      await agent.executeShell(\`echo "Q\${q.id}: \${response.text}" >> inspection_log.md\`);
    }

    await agent.sendMessage("Audit complete! Check inspection_log.md for the full report.");
  }
};
`

export default function AFHAuditSkillPage() {
  return (
    <div className="space-y-6">
      <Link
        href="/moltbot-scripts"
        className="text-sm text-[var(--wabo-blue)] hover:underline"
      >
        ← Back to Moltbot Scripts
      </Link>
      <h1 className="text-xl font-bold text-[var(--wabo-blue)]">
        AFH WABO Audit Skill
      </h1>
      <p className="text-sm text-gray-600">
        Copy into ~/.clawdbot/skills/afh_audit.js. Start gateway: moltbot
        gateway --port 18789 --verbose. Trigger: &quot;Moltbot, start the AFH
        WABO audit.&quot; Send photos for AI compliance analysis; results
        logged to inspection_log.md.
      </p>
      <pre className="overflow-x-auto rounded-xl border-2 border-gray-200 bg-gray-50 p-4 text-xs">
        <code>{afhAuditSkillCode}</code>
      </pre>
    </div>
  )
}
