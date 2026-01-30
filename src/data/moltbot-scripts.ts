export interface MoltbotScript {
  name: string
  description: string
  command: string
  useCase: string
}

export const top10MoltbotCommands: Array<{
  name: string
  desc: string
  cmd: string
  headless?: string | null
  repair?: string
  deep?: string
  all?: string
  get?: string
  set?: string
}> = [
  { name: 'onboard', desc: 'Guided setup wizard; can install Gateway (launchd/systemd).', cmd: 'moltbot onboard --install-daemon', headless: 'pnpm moltbot onboard --yes' },
  { name: 'gateway', desc: 'Start the long-running Gateway (WebSocket control plane).', cmd: 'moltbot gateway --port 18789 --verbose' },
  { name: 'channels login', desc: 'Log in / pair channel adapters (e.g., WhatsApp QR).', cmd: 'moltbot channels login' },
  { name: 'message send', desc: 'Send a single message to a target (verify outbound).', cmd: 'moltbot message send --to +15555550123 --message "Hello from Moltbot"' },
  { name: 'agent', desc: 'Send messages to the agent (thinking/priority flags).', cmd: 'moltbot agent --message "Ship checklist" --thinking high' },
  { name: 'doctor', desc: 'Run diagnostic checks and optionally repair.', cmd: 'moltbot doctor', repair: 'moltbot doctor --repair', deep: 'moltbot doctor --deep' },
  { name: 'status', desc: 'Quick snapshot of gateway/agent health.', cmd: 'moltbot status', all: 'moltbot status --all' },
  { name: 'models status', desc: 'Check provider auth & model availability.', cmd: 'moltbot models status' },
  { name: 'logs', desc: 'View gateway or service logs (debugging).', cmd: 'moltbot logs --follow' },
  { name: 'config', desc: 'View/modify config at ~/.clawdbot/moltbot.json.', cmd: 'moltbot config', get: 'moltbot config get channels.whatsapp.allowFrom', set: 'moltbot config set messages.groupChat.mentionPatterns \'["@clawd"]\'' },
]

export const top10AFHScripts: MoltbotScript[] = [
  { name: 'The Property Scout', description: 'Check if a property is in a zone that allows AFH.', command: 'moltbot agent --message "Is this Lacey property [Address] in a zone that allows AFH?"', useCase: 'Pre-purchase zoning check' },
  { name: 'The Checklist Generator', description: 'Draft a PDF checklist for WAC 388-76-10685 (Bedrooms).', command: 'moltbot agent --message "Draft a PDF checklist for WAC 388-76-10685 (Bedrooms)"', useCase: 'Automated checklist creation' },
  { name: 'The Design Refresh', description: 'Generate logo/branding for consulting firm.', command: 'robart "Generate a modern logo for \'SafeHome AFH Consulting\' using professional blue and gray tones"', useCase: 'Design Agent / Robart branding' },
  { name: 'The Inspector Simulation', description: 'Quiz on top 10 most failed AFH initial inspection items.', command: 'moltbot agent --message "Act as a WABO inspector. Quiz me on the top 10 most failed items in an AFH initial inspection."', useCase: 'Mock inspection prep' },
  { name: 'The Automated Response', description: 'Auto-reply while on site inspection.', command: 'moltbot config set messages.autoReply \'I am currently on a site inspection. Please text my Moltbot agent for immediate WAC lookups.\'', useCase: 'On-site availability' },
  { name: 'The 3D Visualizer', description: 'Render 3D view showing 32-inch clear width for hallway.', command: 'robart "Take this 2D sketch and render a 3D view showing the 32-inch clear width for the main resident hallway."', useCase: 'Design Agent egress visualization' },
  { name: 'The Repair Doctor', description: 'Ensure AI agent is healthy before permit filing.', command: 'moltbot doctor --repair', useCase: 'Pre-submission health check' },
  { name: 'The Log Auditor', description: 'Track how AI researched a city\'s mechanical permit fee.', command: 'moltbot logs --follow', useCase: 'Audit trail for research' },
  { name: 'The Status Check', description: 'Verify city permit portals are reachable.', command: 'moltbot status --all', useCase: 'Connectivity before submission' },
  { name: 'The PDF Maker', description: 'Create PDF summary of grab bar locations per DSHS 15-604.', command: 'moltbot agent --message "Create a PDF summary of all required grab bar locations per the DSHS 15-604 form."', useCase: 'Client deliverable' },
]
