/* Practice data: D3 Set 1: Claude Code Configuration & Workflows. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d3-1"] = {
 "id": "d3-1",
 "title": "D3 Set 1: Claude Code Configuration & Workflows",
 "short": "Claude Code Configuration & Workflows",
 "domain": "d3",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You want Claude to use British spelling in code comments across all your projects, without affecting your teammates. Where does this instruction go?",
   "options": [
    "<code>./CLAUDE.md</code> in each repo",
    "<code>~/.claude/CLAUDE.md</code>",
    "<code>.claude/settings.json</code>",
    "The enterprise managed policy"
   ],
   "answer": [
    1
   ],
   "explain": "User-level memory applies to all your projects and only to you.",
   "fb": [
    "Project CLAUDE.md is shared, so teammates would inherit your preference.",
    "User memory, ~/.claude/CLAUDE.md, applies to all your projects and only to you.",
    "Settings hold configuration such as permissions and hooks, not writing preferences.",
    "Managed policy is org-wide and set by IT."
   ],
   "links": [
    "cc_memory"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s1",
    "label": "D3 notes §1: Memory: CLAUDE.md"
   }
  },
  {
   "n": "2",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "In a monorepo, the frontend conventions should apply only when Claude works in <code>packages/frontend/</code>. Which option fits?",
   "options": [
    "Put them in the root <code>CLAUDE.md</code>",
    "Put them in <code>~/.claude/CLAUDE.md</code>",
    "Put a <code>CLAUDE.md</code> in <code>packages/frontend/</code> (or a <code>.claude/rules/</code> file with a <code>paths:</code> glob)",
    "A <code>Stop</code> hook"
   ],
   "answer": [
    2
   ],
   "explain": "Subdirectory CLAUDE.md files and path-scoped rules load only when they're relevant, which keeps unrelated context out.",
   "fb": [
    "Root CLAUDE.md loads frontend rules even for backend work.",
    "User memory isn't repo-specific.",
    "Subdirectory CLAUDE.md files and path-scoped rules load only when they're relevant.",
    "A Stop hook runs at the end of a turn. It doesn't supply conventions."
   ],
   "links": [
    "cc_memory"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s1",
    "label": "D3 notes §1: Memory: CLAUDE.md"
   }
  },
  {
   "n": "3",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You want CLAUDE.md to include the team's existing <code>docs/conventions.md</code> without copying it. How?",
   "options": [
    "Paste its contents in",
    "Link to it in a markdown comment",
    "Add it to <code>.mcp.json</code>",
    "Add the line <code>@docs/conventions.md</code>"
   ],
   "answer": [
    3
   ],
   "explain": "<code>@path</code> imports another file into memory.",
   "fb": [
    "Pasting duplicates content that will drift out of date.",
    "Markdown comments aren't imports.",
    ".mcp.json configures MCP servers.",
    "@path imports the file into memory."
   ],
   "links": [
    "cc_memory"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s1",
    "label": "D3 notes §1: Memory: CLAUDE.md"
   }
  },
  {
   "n": "4",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Prettier must run automatically after Claude edits any file. What is the best mechanism?",
   "options": [
    "A <code>PostToolUse</code> hook matching <code>Edit|Write</code> that runs the formatter",
    "An instruction in CLAUDE.md",
    "A slash command",
    "Plan Mode"
   ],
   "answer": [
    0
   ],
   "explain": "For something that must always happen, use a deterministic hook. Instructions can be forgotten.",
   "fb": [
    "A PostToolUse hook on Edit|Write runs the formatter automatically every time.",
    "An instruction can be forgotten.",
    "A slash command needs a human to run it.",
    "Plan Mode doesn't run formatters."
   ],
   "links": [
    "cc_hooksguide",
    "cc_hooks"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  },
  {
   "n": "5",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Claude must never read <code>.env</code>. What is the strongest control?",
   "options": [
    "\"Please don't read .env\" in CLAUDE.md",
    "A <code>permissions.deny</code> rule such as <code>Read(./.env)</code> (optionally backed by a <code>PreToolUse</code> hook)",
    "Rename the file",
    "Use <code>acceptEdits</code> mode"
   ],
   "answer": [
    1
   ],
   "explain": "Deny rules are enforced by the harness, not left to the model.",
   "fb": [
    "Instructions aren't enforcement.",
    "A deny rule is enforced by the harness, optionally backed by a hook.",
    "Renaming is obscurity, not control.",
    "acceptEdits relaxes approvals. It doesn't add restrictions."
   ],
   "links": [
    "cc_iam",
    "cc_settings"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "6",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A <code>PreToolUse</code> hook script exits with code <strong>2</strong>. What happens?",
   "options": [
    "The tool runs and a warning is logged",
    "Claude Code crashes",
    "The tool call is blocked, and the hook's stderr is passed back to Claude so it can adjust",
    "The session is cleared"
   ],
   "answer": [
    2
   ],
   "explain": "Exit code 2 is a blocking error for that event.",
   "fb": [
    "Exit 0 means proceed. Exit 2 means block.",
    "Hooks don't crash Claude Code on exit 2.",
    "Exit 2 blocks the call and feeds stderr back to Claude.",
    "No session clearing happens."
   ],
   "links": [
    "cc_hooks"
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
   "stem": "The team's <code>.claude/settings.json</code> allows <code>Bash(npm run:*)</code>. Your <code>.claude/settings.local.json</code> denies <code>Bash(npm run deploy)</code>. What happens when Claude tries <code>npm run deploy</code>?",
   "options": [
    "It runs, because the team allow rule is broader",
    "Claude Code asks every time",
    "It runs, because project settings beat local settings",
    "It's blocked, because deny rules take precedence"
   ],
   "answer": [
    3
   ],
   "explain": "Deny wins.",
   "fb": [
    "Broader allows don't override a specific deny.",
    "An explicit deny doesn't turn into a prompt.",
    "Local settings actually outrank shared project settings, and deny wins regardless.",
    "Deny rules take precedence."
   ],
   "links": [
    "cc_iam",
    "cc_settings"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "8",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You need a personal settings override, such as a different model, that must never be committed. Where does it go?",
   "options": [
    "<code>.claude/settings.local.json</code>",
    "<code>.claude/settings.json</code>",
    "<code>CLAUDE.md</code>",
    "<code>.mcp.json</code>"
   ],
   "answer": [
    0
   ],
   "explain": "Local project settings are personal and git-ignored.",
   "fb": [
    "settings.local.json is personal and git-ignored.",
    "settings.json is shared with the team through git.",
    "CLAUDE.md is instructions, not settings.",
    ".mcp.json is for MCP servers."
   ],
   "links": [
    "cc_settings"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "9",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You want a code-review subagent that can read the code but can't edit anything. How do you define it?",
   "options": [
    "Add \"be read-only\" to CLAUDE.md",
    "<code>.claude/agents/reviewer.md</code> with a clear <code>description</code> and <code>tools: Read, Grep, Glob</code>",
    "A slash command with no arguments",
    "Run Claude Code in Plan Mode forever"
   ],
   "answer": [
    1
   ],
   "explain": "A subagent's <code>tools</code> field limits what it can do, and its <code>description</code> drives when Claude delegates to it.",
   "fb": [
    "A CLAUDE.md note doesn't restrict tools.",
    "A subagent with a tools allow-list physically can't edit, and its description drives delegation.",
    "Slash commands aren't isolated agents.",
    "Plan Mode for everything blocks all edits, not just reviews."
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
   "n": "10",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You created <code>.claude/skills/release-notes/SKILL.md</code>, but Claude never uses it. What is the most likely cause?",
   "options": [
    "Skills only work in Plan Mode",
    "The skill needs a hook to activate it",
    "The frontmatter <code>description</code> is vague, so Claude can't tell when the skill applies",
    "Skills must be written in JSON"
   ],
   "answer": [
    2
   ],
   "explain": "Claude decides whether to load a skill from its <code>name</code> and <code>description</code>. Say what it does and when to use it.",
   "fb": [
    "Skills work in any mode.",
    "Skills load from their description. No hook is needed.",
    "A vague description means Claude can't tell when the Skill applies.",
    "SKILL.md is Markdown with YAML frontmatter."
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
   "n": "11",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You're deep into one task and the context is nearly full, but you want to keep going on the same task. What should you do?",
   "options": [
    "<code>/clear</code>",
    "Start a new terminal",
    "Lower <code>max_tokens</code>",
    "<code>/compact</code>, optionally with instructions on what to keep"
   ],
   "answer": [
    3
   ],
   "explain": "<code>/compact</code> summarises the history and keeps the thread. <code>/clear</code> is for switching to an unrelated task.",
   "fb": [
    "/clear loses the thread of the current task.",
    "A new terminal starts from scratch.",
    "max_tokens is about output, not context.",
    "/compact summarises the history and keeps working on the same task."
   ],
   "links": [
    "cc_cli",
    "ctxeng"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s5",
    "label": "D3 notes §5: Sessions and context"
   }
  },
  {
   "n": "12",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Claude's last three edits went in the wrong direction. What is the quickest way to restore the files and the conversation to before them?",
   "options": [
    "Press Esc twice (or run <code>/rewind</code>) and pick a checkpoint",
    "<code>git reset --hard origin/main</code>",
    "<code>/compact</code>",
    "Restart Claude Code"
   ],
   "answer": [
    0
   ],
   "explain": "Checkpoints restore code and/or conversation. Note that they don't track changes made through bash commands, so keep using git too.",
   "fb": [
    "Checkpoints (Esc Esc or /rewind) restore code and conversation quickly.",
    "A hard reset also discards unrelated uncommitted work.",
    "/compact summarises. It doesn't undo.",
    "Restarting doesn't revert files."
   ],
   "links": [
    "cc_checkpoint"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s5",
    "label": "D3 notes §5: Sessions and context"
   }
  },
  {
   "n": "13",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A nightly CI job should have Claude fix lint errors, and the pipeline parses the result. Which invocation fits?",
   "options": [
    "Interactive <code>claude</code> with <code>bypassPermissions</code> on a shared server",
    "<code>claude -p &quot;fix lint errors&quot; --output-format json --max-turns 10 --allowedTools &quot;Read,Edit,Bash(npm run lint:*)&quot;</code>",
    "<code>claude -c</code>",
    "A slash command run by hand"
   ],
   "answer": [
    1
   ],
   "explain": "Headless mode, machine-readable output, a turn limit, and the minimum tools needed.",
   "fb": [
    "Interactive bypass mode on a shared server is unsafe and unsuitable for CI.",
    "Headless mode with JSON output, a turn cap and minimal tools suits CI.",
    "-c continues an interactive session.",
    "Manual runs aren't automation."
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
   "n": "14",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Which steps belong in a test-driven workflow with Claude Code? (Choose 2)",
   "options": [
    "Write the tests first and confirm they fail before implementing",
    "Let Claude change the tests so they pass",
    "Tell Claude to implement until the tests pass without modifying them",
    "Skip running the tests to save time"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "The tests act as a fixed target that Claude can check itself against.",
   "fb": [
    "Failing tests first prove they test the right thing.",
    "Letting Claude edit the tests defeats the purpose.",
    "Fixed tests give Claude an objective target to iterate against.",
    "Skipping tests removes the feedback loop."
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
   "n": "15",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You often type the same long prompt to fetch a GitHub issue by number and fix it. What is the best way to make that reusable?",
   "options": [
    "Put it in CLAUDE.md",
    "A <code>SessionStart</code> hook",
    "An MCP prompt on a remote server",
    "A custom slash command in <code>.claude/commands/fix-issue.md</code> that uses <code>$ARGUMENTS</code> for the issue number"
   ],
   "answer": [
    3
   ],
   "explain": "You then run it as <code>/fix-issue 123</code>.",
   "fb": [
    "CLAUDE.md is always-on context, not a parameterised command.",
    "SessionStart can't take an issue number.",
    "An MCP prompt needs a server, which is overkill for a local template.",
    "A slash command with $ARGUMENTS gives you /fix-issue 123."
   ],
   "links": [
    "cc_slash"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s4",
    "label": "D3 notes §4: Extension points"
   }
  }
 ],
 "href": "d3-1.html",
 "next": "d3-2.html"
};
