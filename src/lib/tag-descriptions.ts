export const tagDescriptions: Record<string, string> = {
  agents:
    "What I've learnt from putting AI agents to work on real software, from specialist agents and memory to review limits, tests and the harness around them.",
  "agents-md":
    "What belongs in an AGENTS.md, which tools actually read it, and why agent memory written in markdown deserves a proper code review before you trust it.",
  ai: "My honest take on building with AI, covering coding agents, MCP, Claude Code, evals and the platforms worth your time, with the hype gently punctured.",
  api: "Why TypeScript is the contract layer for any API an agent is allowed to touch, and what goes wrong when your agents keep cheerfully breaking that contract.",
  ci: "How giving a coding agent sight of your CI pipeline, logs and previews gets you better work than endlessly swapping models and hoping for the best.",
  "claude-code":
    "Practical Claude Code posts on models, skills, subagents, teams, Mods and the .claude folder, including the bits of your setup that are probably wrong.",
  "code-review":
    "Agents can write code faster than anyone can review it. These are my posts on review limits, shared understanding and who owns the checks that matter.",
  "coding-agents":
    "What production coding agents really look like under the bonnet, and why so many of them get by on a simple loop, a few tools and good old ripgrep.",
  cursor:
    "How I rolled out Cursor at Virgin Media O2, with sensible token economics, shared Agent Plugins and humans still firmly in charge of every release.",
  debugging:
    "Stop pasting stack traces into a chat box. Here's how Next.js DevTools MCP lets your coding agent look at the running app and debug what's really there.",
  design:
    "Where design meets AI agents, from Pencil and agentic UX/UI work to using a DESIGN.md so your coding agents stop shipping clean code with an ugly face.",
  "design-systems":
    "Why your design system was always a behaviour spec, and why that matters far more now the agents are generating the UI and pixels are the easy part.",
  devops:
    "Most agent quality problems come from agents that can't see what's going on. Here's how pipelines, logs and better tooling give yours a fighting chance.",
  dx: "What MCP apps actually mean for developer experience in a TypeScript dev house, with a proper project layout, typed business intents and less guesswork.",
  engineering:
    "Software engineering in the age of AI agents, covering maintainability, ownership, testing and review, and why good engineers matter more than ever.",
  evals:
    "Eval loops for people who ship UI and have no plans to write an ML paper, so you can catch the damage to your product before your users point it out.",
  eve: 'A practical look at Eve, Vercel\'s agent framework, what "Next.js for agents" changes for a TypeScript dev house, and why a directory is enough to start.',
  frontend:
    "Frontend development with AI agents, from safer migrations and state machines to design systems, MCP and proving the new app behaves like the old one.",
  gemini:
    "How we put Gemini in front of thousands of people at Virgin Media O2 with predictable spend, EU data trust and agents inside the tools they already open.",
  harness:
    "A look inside the harnesses behind production coding agents, and why a loop, a handful of tools and ripgrep keep beating the big agent frameworks.",
  innovation:
    "Why I regularly say no to great innovation ideas, and how to weigh a shiny new thing against everything else your teams won't get to build that quarter.",
  "katie-knows":
    "Meet Katie Knows, a knowledge specialist for Virgin Media O2 built on Eve and backed by OKF, with a sandbox, a durable filesystem, Slack and a web UI.",
  knowledge:
    "How AI agents can take on proper knowledge work, told through Katie Knows, our Virgin Media O2 specialist running on Eve with OKF doing the backing.",
  mcp: "MCP servers for people who build software, covering business intents, tool design, WebMCP, xmcp and why an MCP makes a brilliant backend for frontend.",
  migrations:
    'AI agents can port your frontend faster than ever. Here\'s why the first job is writing down what "the same app" means, so you can prove it still is.',
  nextjs:
    "Next.js in a world full of AI agents, from DevTools MCP and WebMCP to Eve, with practical notes for TypeScript teams who'd rather ship than theorise.",
  okf: "How OKF backs Katie Knows, our knowledge specialist agent at Virgin Media O2, and what it takes to get useful answers out of it in Slack and on the web.",
  processes:
    "MCP tools used to look like APIs and now they behave like processes. Here's why the process should own the sequence and leave the language to the LLM.",
  product:
    "Product decisions from an engineer's side of the table, including why I turn down great ideas when the cost is everything else we'd have to stop building.",
  quality:
    "How to tell whether an AI agent is making your product better or quietly breaking it, using eval loops built for teams who ship real user interfaces.",
  rag: "Knowledge agents beyond the usual RAG demo, featuring Katie Knows, our Virgin Media O2 specialist built on Eve with OKF and a durable filesystem.",
  skills:
    "Getting more from agent skills, how they compare with an AGENTS.md, and how to sort out the .claude folder that's probably holding your setup back.",
  testing:
    "Why tests written by your AI agent can end up marking their own homework, and how to get back to checks that come from the spec and mean something.",
  tooling:
    "Want a better coding agent? Give it better tools. A practical look at the logs, pipelines and browser access that help an agent check its own work.",
  typescript:
    "TypeScript for people building with AI agents, covering typed contracts, MCP servers, state machines, Claude Code Mods and code that stays maintainable.",
  ui: "Shipping UI with AI agents without breaking the product, using practical eval loops that catch the damage before it ever lands in front of your users.",
  vercel:
    "My posts on building with Vercel, including Vercel Board, Eve, xmcp, WebMCP and AI Gateway, from somebody who's an unashamed fan and still has questions.",
  "vercel-eve":
    "What it's like to build a real knowledge agent on Vercel's Eve, with a sandbox, a durable filesystem, Slack and a web UI, told through Katie Knows.",
  "vibe-code":
    "Vibe coding with Claude Code, done with a bit of care. How models, skills, subagents and a tidy .claude folder get you better results for your tokens.",
  webmcp:
    "Most people will never install your MCP. Here's how WebMCP helps with discovery by giving tools to the agents that are already sitting on your web page.",
  xstate:
    "State machines for teams working with AI agents, and why control flow belongs in a real process instead of another useState flag or a longer AGENTS.md.",
  zod: "Using TypeScript and Zod as the contract between your code and your AI agents, so anything they're allowed to touch has rules they can't talk past.",
};

export const getTagArchiveDescription = (tag: string): string | undefined => {
  return tagDescriptions[tag.trim().toLowerCase()];
};
