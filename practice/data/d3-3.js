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
    "Explore, plan, code, commit: read the files and agree a plan first",
    "Ask for a failing test first, then let Claude fix it in one pass",
    "Give a one-line request and iterate quickly on whatever it produces",
    "Switch on extended thinking so Claude reasons more before it edits"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Explore, plan, then code and commit, so the plan is reviewed before any edits.",
    "A failing test helps, but on a tricky bug Claude still needs to understand the code and plan before editing.",
    "Quick iteration on a tricky bug compounds mistakes.",
    "More thinking helps, but without reading the code and agreeing a plan, it can still head the wrong way."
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
    "<code>claude --permission-mode plan</code>",
    "<code>claude -p --plan</code>",
    "<code>claude --permission-mode readonly</code>"
   ],
   "answer": [
    1
   ],
   "explain": "<code>--permission-mode plan</code> starts in Plan Mode. During a session, Shift+Tab cycles to it.",
   "fb": [
    "--dry-run isn't a Claude Code flag.",
    "--permission-mode plan (or Shift+Tab) starts read-only planning.",
    "-p runs a headless prompt, and --plan isn't a flag.",
    "There's no readonly mode. The read-only planning mode is called plan."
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
    "A detailed written spec of every colour, size and spacing value in the mock-up",
    "The mock-up plus a way to screenshot its output to compare",
    "The mock-up image, with Claude asked to match it on the first try",
    "The CSS from a similar existing page to copy and adjust"
   ],
   "answer": [
    2
   ],
   "explain": "Visual targets plus a way to check against them let Claude iterate well.",
   "fb": [
    "Text leaves room for interpretation, and Claude still can't see its result.",
    "More memory doesn't show Claude the design.",
    "The image helps, but without seeing its output Claude can't check and iterate.",
    "Existing CSS is a start, but Claude still needs the target and a way to check."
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
    "Two terminals in the same checkout, each on its own branch",
    "Two sessions with <code>--add-dir</code> pointing at different folders",
    "One session with two subagents, one per feature",
    "Git worktrees, one per session"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "One checkout has one working tree. Switching branches under a running session breaks the other one.",
    "--add-dir grants access to extra folders. Both sessions still edit the same files.",
    "Subagents in one checkout still write to the same files.",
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
    "A subagent runs the tests and returns only failures and a summary",
    "Run only the tests for the changed files, skipping the full suite",
    "Pipe the output through <code>tail -50</code> so only the end comes back",
    "Run <code>/compact</code> after each test run to shrink the logs"
   ],
   "answer": [
    0
   ],
   "explain": "Subagents keep noisy work out of the main context.",
   "fb": [
    "A test-runner subagent absorbs the noise and returns just the failures.",
    "Targeted runs help but miss regressions elsewhere, which the full suite exists to catch.",
    "The failures may not be in the last 50 lines.",
    "Compacting after the fact still costs the context while the logs are there, and summaries can lose the failure detail."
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
    "Start a separate Claude Code session with <code>--model haiku</code>",
    "Set <code>model: haiku</code> in the subagent's frontmatter",
    "Set <code>ANTHROPIC_MODEL=haiku</code> in the subagent's prompt",
    "Switch the main session to Haiku with <code>/model</code> first"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "A separate session isn't a subagent the main agent can delegate to.",
    "The model field in the subagent's frontmatter selects it, for example haiku.",
    "Environment variables aren't set from a prompt.",
    "That changes the main session's model too."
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
    "Only the Skills used in the last few sessions stay installed",
    "Their content is summarised into a short index when Claude Code starts",
    "Only name and description load first; the rest loads when needed",
    "Each Skill runs in its own subagent with a separate context"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Many Skills can be installed at once.",
    "Nothing is summarised.",
    "Only the name and description load up front. The body and files load when relevant.",
    "Skills load into the current session. They aren't subagents."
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
    "<code>tools</code>",
    "<code>scope</code>"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "allowed-tools in SKILL.md restricts the tools while the Skill is active.",
    "permissions belongs to settings, not SKILL.md.",
    "<code>tools</code> is the field for subagents. In SKILL.md it's <code>allowed-tools</code>.",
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
    "A template repo that new projects are created from",
    "A git submodule with the <code>.claude/</code> folder, added to each repo",
    "A shared user-level <code>~/.claude/</code> folder synced to every laptop",
    "A Claude Code plugin, published through a marketplace"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Templates only help new repos, and changes don't flow back to existing ones.",
    "Submodules can share files but are awkward to update, and don't handle hook or MCP setup cleanly.",
    "User-level config isn't per repo and isn't versioned with the projects.",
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
    "Tell Claude in the command to run <code>git status</code> and <code>git diff</code> first",
    "Use the <code>!</code> prefix in the command file to inject bash output",
    "Add a <code>UserPromptSubmit</code> hook that appends the diff to every prompt",
    "Reference them as <code>@git-status</code> and <code>@git-diff</code> file imports"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "That works, but costs extra tool calls each time. <code>!</code> injects the output before Claude sees the prompt.",
    "The ! prefix runs bash and injects its output into the command, with allowed-tools permitting it.",
    "A hook on every prompt adds the diff even when you aren't committing.",
    "@ imports files, not command output."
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
    "Automatically on every push to any branch, once the Claude GitHub app is installed",
    "When a maintainer approves the PR, with the key in repo variables",
    "By an <code>@claude</code> mention or a workflow trigger, with the key in secrets",
    "By a scheduled workflow that scans all open PRs every hour"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "It needs a workflow configuration. It isn't automatic everywhere.",
    "Approval isn't the usual trigger, and keys belong in secrets, not plain variables.",
    "Mention @claude, or use configured workflow triggers, with the key in secrets.",
    "A schedule is possible, but the usual trigger is a mention or PR event."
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
    "<code>--verbose --output-format json</code>"
   ],
   "answer": [
    0
   ],
   "explain": "<code>stream-json</code> emits events as they happen. <code>json</code> gives a single result at the end.",
   "fb": [
    "stream-json emits events as they happen, for live dashboards.",
    "text is for humans and hard to parse.",
    "json gives one result at the end.",
    "--verbose adds detail, but json still gives one result at the end."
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
    "<code>claude --history</code>",
    "<code>claude -p --last</code>",
    "<code>claude --resume</code>"
   ],
   "answer": [
    3
   ],
   "explain": "<code>-c</code> continues the most recent session. <code>--resume</code> lets you pick one.",
   "fb": [
    "-c continues the most recent session automatically.",
    "--history isn't a Claude Code flag.",
    "-p runs headless, and --last isn't a flag.",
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
    "In an isolated container with no production credentials",
    "On your laptop, if you watch the session while it runs",
    "In a disposable CI sandbox with restricted network access",
    "In a long session where prompts are slowing you down"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "An isolated container without production credentials limits the blast radius.",
    "Watching doesn't stop a fast destructive command, and your laptop holds real keys.",
    "A disposable CI sandbox with restricted network access is acceptable.",
    "Speed isn't a safety argument."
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
    "A <code>SessionStart</code> hook telling Claude to explain each change",
    "Output styles, such as Explanatory or Learning",
    "A subagent for explanations"
   ],
   "answer": [
    2
   ],
   "explain": "Output styles change Claude Code's system prompt for a different interaction style.",
   "fb": [
    "Plan Mode is read-only planning, not a teaching style.",
    "A hook could add a note, but output styles are the built-in way to change how Claude Code interacts.",
    "Output styles change the system prompt, for example to explanatory or learning modes.",
    "A subagent explains in a separate context, not alongside the changes in the main session."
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
