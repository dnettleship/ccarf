/* Practice data: D3 Set 3: Workflows, Subagents, Skills, Plugins & CI. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d3-3"] = {
 "id": "d3-3",
 "title": "D3 Set 3: Workflows, Subagents, Skills, Plugins & CI",
 "short": "Workflows, Subagents, Skills, Plugins & CI",
 "domain": "d3",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "On a tricky bug, Claude jumps straight into editing and makes things worse. Which workflow does Anthropic recommend?",
   "options": [
    "Explore → plan → code → commit: have Claude read the relevant files and propose a plan <em>before</em> writing code",
    "Code first, then read the files",
    "Ask for the fix in one sentence",
    "Use <code>bypassPermissions</code> so it goes faster"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Explore, plan, then code and commit, so the plan is reviewed before any edits.",
    "Coding first on a tricky bug compounds mistakes.",
    "A one-line request skips understanding the problem.",
    "Bypass removes the safety checks without improving quality."
   ],
   "links": [
    "ccbest",
    "cc_workflows"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s7",
    "label": "D3 notes §7: Recommended workflows"
   }
  },
  {
   "n": "2",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You want Claude to start a session in read-only planning mode from the command line. How?",
   "options": [
    "<code>claude --dry-run</code>",
    "<code>claude --permission-mode plan</code> (or press Shift+Tab during a session)",
    "<code>claude -p plan</code>",
    "<code>/compact plan</code>"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "--dry-run isn't a Claude Code flag.",
    "--permission-mode plan (or Shift+Tab) starts read-only planning.",
    "-p runs a headless prompt.",
    "/compact summarises context."
   ],
   "links": [
    "cc_cli",
    "cc_workflows"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s3",
    "label": "D3 notes §3: Plan Mode"
   }
  },
  {
   "n": "3",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You're building UI from a design mock-up. What gives the best results?",
   "options": [
    "A text description only",
    "A larger CLAUDE.md",
    "Give Claude the mock-up image and a way to screenshot its output, so it can compare and iterate",
    "Plan Mode only"
   ],
   "answer": [
    2
   ],
   "explain": "Visual targets plus a way to check against them let Claude iterate well.",
   "fb": [
    "Text alone leaves too much room for interpretation.",
    "More memory doesn't show Claude the design.",
    "A mock-up plus screenshots of the result let Claude compare and iterate.",
    "Plan Mode doesn't render UI."
   ],
   "links": [
    "ccbest"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s7",
    "label": "D3 notes §7: Recommended workflows"
   }
  },
  {
   "n": "4",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You want two Claude sessions working at the same time on different features in the same repo without stepping on each other. What should you use?",
   "options": [
    "Two terminals in the same checkout",
    "<code>bypassPermissions</code>",
    "<code>/clear</code> between edits",
    "Git worktrees, one per session"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Two sessions in one checkout overwrite each other's files.",
    "Bypass doesn't isolate work.",
    "/clear doesn't separate file changes.",
    "Worktrees give each session its own checkout and branch."
   ],
   "links": [
    "cc_workflows",
    "ccbest"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s7",
    "label": "D3 notes §7: Recommended workflows"
   }
  },
  {
   "n": "5",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Running the full test suite floods the main conversation with thousands of log lines. What is the best fix?",
   "options": [
    "Delegate test runs to a subagent that returns only the failures and a summary",
    "Stop running tests",
    "Raise the context window",
    "Turn off output"
   ],
   "answer": [
    0
   ],
   "explain": "Subagents keep noisy work out of the main context.",
   "fb": [
    "A test-runner subagent absorbs the noise and returns just the failures.",
    "Not running tests removes verification.",
    "A bigger window postpones the problem.",
    "Hiding output loses the failures you need."
   ],
   "links": [
    "cc_sub",
    "ctxeng"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "6",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A documentation-lookup subagent should use a cheaper, faster model. How?",
   "options": [
    "It can't. Subagents always use the main model.",
    "Set <code>model: haiku</code> in the subagent's frontmatter",
    "Use a separate API key",
    "Add \"be fast\" to its prompt"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Subagents can choose their model.",
    "The model field in the subagent's frontmatter selects it, for example haiku.",
    "API keys don't set the model.",
    "'Be fast' doesn't change which model runs."
   ],
   "links": [
    "cc_sub"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "7",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "How do Skills avoid filling the context when you have dozens of them installed?",
   "options": [
    "Only one Skill can be installed at a time",
    "They're compressed",
    "Only each Skill's name and description are loaded up front. The full <code>SKILL.md</code> and its bundled files load only when the Skill is relevant (progressive disclosure).",
    "They run on a separate model"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Many Skills can be installed at once.",
    "Skills aren't compressed.",
    "Only the name and description load up front. The body and files load when relevant.",
    "Skills run in the same session."
   ],
   "links": [
    "cc_skills",
    "skillspost"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "8",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A \"db-migration\" Skill should only let Claude use read and SQL-runner tools while it's active. Which frontmatter field restricts this?",
   "options": [
    "<code>allowed-tools</code>",
    "<code>permissions</code>",
    "<code>matcher</code>",
    "<code>scope</code>"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "allowed-tools in SKILL.md restricts the tools while the Skill is active.",
    "permissions belongs to settings, not SKILL.md.",
    "matcher belongs to hooks.",
    "scope isn't a Skill field."
   ],
   "links": [
    "cc_skills"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "9",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Your platform team wants to distribute a bundle of slash commands, subagents, hooks and MCP servers to 40 repos and keep it versioned. What is the best mechanism?",
   "options": [
    "Copy the files into each repo by hand",
    "Email a zip file",
    "One giant CLAUDE.md",
    "A Claude Code plugin, published through a plugin marketplace"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Hand copies drift and can't be versioned.",
    "A zip by email isn't distribution or versioning.",
    "CLAUDE.md can't carry hooks, agents or MCP servers.",
    "Plugins bundle commands, agents, hooks and MCP servers, distributed through marketplaces."
   ],
   "links": [
    "cc_plugins"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "10",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A <code>/commit</code> slash command should include the current <code>git status</code> and <code>git diff</code> output in its prompt automatically. How?",
   "options": [
    "Ask Claude to remember the status",
    "In the command file, use the <code>!</code> prefix to run bash and inject its output (allowing the commands with <code>allowed-tools</code>)",
    "Use a <code>Stop</code> hook",
    "Put the diff in CLAUDE.md"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Memory can't pull live git output.",
    "The ! prefix runs bash and injects its output into the command, with allowed-tools permitting it.",
    "A Stop hook runs at the end.",
    "A static diff in CLAUDE.md goes stale immediately."
   ],
   "links": [
    "cc_slash"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "11",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "How does the Claude Code GitHub Action typically get triggered on a PR?",
   "options": [
    "Automatically on every commit to every branch, with no configuration",
    "By emailing Anthropic",
    "By mentioning <code>@claude</code> in a PR or issue comment (or by a configured workflow trigger), with the API key held in GitHub secrets",
    "Only manually from a laptop"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "It needs a workflow configuration. It isn't automatic everywhere.",
    "Emailing Anthropic isn't a trigger.",
    "Mention @claude, or use configured workflow triggers, with the key in secrets.",
    "It runs in GitHub Actions, not only locally."
   ],
   "links": [
    "cc_gha",
    "gha_repo"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s6",
    "label": "D3 notes §6: Headless and CI/CD"
   }
  },
  {
   "n": "12",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A CI dashboard should show Claude's progress live while a headless run is happening. Which output format?",
   "options": [
    "<code>--output-format stream-json</code>",
    "<code>--output-format text</code>",
    "<code>--output-format json</code>",
    "<code>--verbose</code> only"
   ],
   "answer": [
    0
   ],
   "explain": "<code>stream-json</code> emits events as they happen. <code>json</code> gives a single result at the end.",
   "fb": [
    "stream-json emits events as they happen, for live dashboards.",
    "text is for humans and hard to parse.",
    "json gives one result at the end.",
    "--verbose adds detail but isn't structured streaming."
   ],
   "links": [
    "cc_headless",
    "cc_cli"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s6",
    "label": "D3 notes §6: Headless and CI/CD"
   }
  },
  {
   "n": "13",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You closed your terminal and want to pick up yesterday's session, choosing from a list. Which command?",
   "options": [
    "<code>claude -c</code>",
    "<code>claude --init</code>",
    "<code>claude -p</code>",
    "<code>claude --resume</code> (<code>-r</code>)"
   ],
   "answer": [
    3
   ],
   "explain": "<code>-c</code> continues the most recent session. <code>--resume</code> lets you pick one.",
   "fb": [
    "-c continues the most recent session automatically.",
    "--init isn't how sessions resume.",
    "-p runs headless.",
    "--resume lets you pick a past session."
   ],
   "links": [
    "cc_cli"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s5",
    "label": "D3 notes §5: Sessions and context"
   }
  },
  {
   "n": "14",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "When is <code>--permission-mode bypassPermissions</code> acceptable? (Choose 2)",
   "options": [
    "In an isolated container or devcontainer with no access to production credentials",
    "On your everyday laptop with SSH keys and cloud credentials",
    "In a disposable CI sandbox with restricted network access",
    "Whenever prompts get annoying"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "An isolated container without production credentials limits the blast radius.",
    "Your everyday laptop holds real keys, so bypassing there is dangerous.",
    "A disposable CI sandbox with restricted network access is acceptable.",
    "Annoyance isn't a safety argument."
   ],
   "links": [
    "cc_devcontainer",
    "cc_iam",
    "cc_security"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "15",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A new joiner wants Claude Code to explain <em>why</em> it makes changes, to help them learn the codebase. Which feature changes Claude Code's behaviour this way?",
   "options": [
    "Plan Mode",
    "Hooks",
    "Output styles (e.g. an explanatory or learning style)",
    "<code>/compact</code>"
   ],
   "answer": [
    2
   ],
   "explain": "Output styles change Claude Code's system prompt for a different interaction style.",
   "fb": [
    "Plan Mode is read-only planning, not a teaching style.",
    "Hooks automate actions. They don't change the voice.",
    "Output styles change the system prompt, for example to explanatory or learning modes.",
    "/compact summarises context."
   ],
   "links": [
    "cc_styles"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  }
 ],
 "href": "d3-3.html",
 "next": "d4-1.html"
};
