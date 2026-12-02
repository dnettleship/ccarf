/* Practice data: D3 Set 2: Memory, Settings & Hooks. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d3-2"] = {
 "id": "d3-2",
 "title": "D3 Set 2: Memory, Settings & Hooks",
 "short": "Memory, Settings & Hooks",
 "domain": "d3",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You're starting to use Claude Code on an existing repo that has no CLAUDE.md. What is the fastest good first step?",
   "options": [
    "Run <code>/init</code> to generate a starter CLAUDE.md from the codebase, then edit it",
    "Copy a CLAUDE.md from the internet",
    "Write a 50-page CLAUDE.md by hand",
    "Skip memory entirely"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "/init analyses the repo and drafts a CLAUDE.md for you to refine.",
    "Someone else's CLAUDE.md won't match your repo.",
    "A 50-page file wastes context in every session.",
    "Without memory, Claude rediscovers the basics every time."
   ],
   "links": [
    "cc_memory",
    "ccbest"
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
   "stem": "Which content belongs in a project CLAUDE.md?",
   "options": [
    "The full API reference for every dependency",
    "Build, test and lint commands, key conventions, architecture pointers, and known gotchas, kept concise",
    "Personal API keys",
    "Your chat history"
   ],
   "answer": [
    1
   ],
   "explain": "CLAUDE.md is loaded every session, so keep it short and specific.",
   "fb": [
    "Full API references bloat every session. Let Claude look them up when needed.",
    "Concise commands, conventions, architecture pointers and gotchas are high-value.",
    "Secrets never belong in CLAUDE.md.",
    "Chat history isn't project knowledge."
   ],
   "links": [
    "cc_memory",
    "ccbest"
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
   "stem": "Security requires that every developer's Claude Code follows the same secure-coding rules, and individuals must not be able to override them. What is the right mechanism?",
   "options": [
    "Each repo's CLAUDE.md",
    "A Slack reminder",
    "Enterprise managed policy files (managed CLAUDE.md and managed settings) deployed by IT",
    "User-level <code>~/.claude/CLAUDE.md</code>"
   ],
   "answer": [
    2
   ],
   "explain": "Managed policy sits at the top of the precedence order.",
   "fb": [
    "Repo CLAUDE.md can be edited by anyone with write access.",
    "A reminder isn't enforcement.",
    "Managed policy and managed settings sit at the top and can't be overridden.",
    "User memory is controlled by the individual."
   ],
   "links": [
    "cc_memory",
    "cc_settings",
    "cc_iam"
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
   "stem": "At the start of every session, you want to load the current sprint's open tickets into Claude's context automatically. Which hook event fits?",
   "options": [
    "<code>PostToolUse</code>",
    "<code>PreCompact</code>",
    "<code>Stop</code>",
    "<code>SessionStart</code>"
   ],
   "answer": [
    3
   ],
   "explain": "A <code>SessionStart</code> hook can add context when a session begins.",
   "fb": [
    "PostToolUse runs after tool calls, not at session start.",
    "PreCompact runs before compaction.",
    "Stop runs when Claude finishes a turn.",
    "SessionStart can add context at the start of each session."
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
   "n": "5",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You want to block prompts that contain something that looks like an AWS secret key before Claude ever sees them. Which hook event?",
   "options": [
    "<code>UserPromptSubmit</code>",
    "<code>PostToolUse</code>",
    "<code>Notification</code>",
    "<code>SubagentStop</code>"
   ],
   "answer": [
    0
   ],
   "explain": "It runs before the prompt is processed and can block it.",
   "fb": [
    "UserPromptSubmit runs before the prompt is processed and can block it.",
    "PostToolUse is too late. The prompt was already sent.",
    "Notification is for alerts.",
    "SubagentStop runs when a subagent finishes."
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
   "n": "6",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Claude sometimes says it's done while tests are still failing. Which hook can make it keep working until the tests pass?",
   "options": [
    "<code>SessionEnd</code>",
    "A <code>Stop</code> hook that runs the tests and blocks stopping (with feedback) if they fail",
    "<code>Notification</code>",
    "<code>PreCompact</code>"
   ],
   "answer": [
    1
   ],
   "explain": "A <code>Stop</code> hook can prevent Claude from finishing and tell it why.",
   "fb": [
    "SessionEnd is too late to keep working.",
    "A Stop hook can block finishing and tell Claude the tests still fail.",
    "Notification only alerts.",
    "PreCompact is about compaction."
   ],
   "links": [
    "cc_hooks",
    "cc_hooksguide"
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
   "stem": "A <code>PreToolUse</code> hook should apply only to shell commands. How do you scope it?",
   "options": [
    "Check the tool name inside a hook that runs on everything",
    "Put it in CLAUDE.md",
    "Set the hook's <code>matcher</code> to <code>Bash</code>",
    "Use a separate settings file per tool"
   ],
   "answer": [
    2
   ],
   "explain": "Matchers select the tools a hook runs for. Patterns like <code>Edit|Write</code> or <code>mcp__.*</code> also work.",
   "fb": [
    "Running on everything adds overhead and complexity.",
    "CLAUDE.md doesn't configure hooks.",
    "The matcher field scopes a hook to a tool, here Bash.",
    "Separate settings files per tool don't exist."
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
   "n": "8",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Instead of using exit codes, a <code>PreToolUse</code> hook wants to <em>ask</em> the user for confirmation on certain commands. How?",
   "options": [
    "Exit with code 0",
    "Print \"please confirm\" to stdout",
    "Exit with code 1",
    "Return JSON output with a permission decision of <code>&quot;ask&quot;</code> (or <code>&quot;allow&quot;</code> / <code>&quot;deny&quot;</code>) plus a reason"
   ],
   "answer": [
    3
   ],
   "explain": "Structured JSON output gives finer control than exit codes.",
   "fb": [
    "Exit 0 just allows the call.",
    "Plain stdout isn't a decision.",
    "Exit 1 is a non-blocking error.",
    "JSON output with permissionDecision 'ask' (or allow or deny) plus a reason gives fine control."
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
   "n": "9",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "You'd like a desktop alert whenever Claude Code is waiting for your input. Which hook event fits?",
   "options": [
    "<code>Notification</code>",
    "<code>PreToolUse</code>",
    "<code>UserPromptSubmit</code>",
    "<code>SessionStart</code>"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Notification hooks fire when Claude needs your input or attention.",
    "PreToolUse fires before tools run.",
    "UserPromptSubmit fires on your prompts.",
    "SessionStart fires once at the start."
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
   "n": "10",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "What is the key security point about hooks?",
   "options": [
    "They run in a sandbox with no access",
    "They're only suggestions to the model",
    "They run automatically with your user's permissions, so review any hook configuration (especially from shared repos) before trusting it",
    "They can only read files"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Hooks aren't sandboxed.",
    "Hooks are real commands, not suggestions.",
    "Hooks run with your user's permissions, so review them, especially from shared repos.",
    "Hooks can do anything your user can do."
   ],
   "links": [
    "cc_hooks",
    "cc_security"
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
   "stem": "You want Claude to run <code>git diff</code> and <code>git log</code> with any arguments without asking, but nothing else in git. Which rules?",
   "options": [
    "<code>Bash(*)</code>",
    "<code>Bash(git diff:*)</code> and <code>Bash(git log:*)</code> in <code>permissions.allow</code>",
    "<code>Bash(git:*)</code>",
    "<code>bypassPermissions</code>"
   ],
   "answer": [
    1
   ],
   "explain": "Use prefix rules that are as narrow as possible.",
   "fb": [
    "Bash(*) allows everything.",
    "Narrow prefix rules allow exactly git diff and git log with any arguments.",
    "git:* would also allow push, reset and the rest.",
    "Bypass removes all checks."
   ],
   "links": [
    "cc_iam"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "12",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Claude needs to read a shared library in a sibling folder outside the project directory. What is the right approach?",
   "options": [
    "Copy the library into the repo",
    "Run Claude Code from <code>/</code>",
    "Use <code>bypassPermissions</code>",
    "Add the folder as an extra working directory (<code>--add-dir</code> or <code>/add-dir</code>)"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Copying creates drift and duplication.",
    "Running from / exposes your whole disk.",
    "Bypass is unrelated to directory scope.",
    "--add-dir or /add-dir grants access to just that folder."
   ],
   "links": [
    "cc_cli",
    "cc_iam"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "13",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Which belong in <code>.claude/settings.json</code> rather than CLAUDE.md? (Choose 2)",
   "options": [
    "Permission allow and deny rules",
    "\"We use tabs, not spaces\"",
    "Hook definitions",
    "The architecture overview"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "Settings are enforced configuration. CLAUDE.md is guidance for the model.",
   "fb": [
    "Permission rules are enforced settings.",
    "Code style is guidance for CLAUDE.md.",
    "Hooks are enforced settings.",
    "Architecture overviews are guidance for CLAUDE.md."
   ],
   "links": [
    "cc_settings",
    "cc_memory"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  },
  {
   "n": "14",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "Every Claude Code session in the project needs <code>NODE_ENV=test</code> set. What is a clean way?",
   "options": [
    "Ask Claude to export it each time",
    "Put it in CLAUDE.md",
    "Use the <code>env</code> key in <code>.claude/settings.json</code>",
    "A <code>Stop</code> hook"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Asking each time is unreliable.",
    "CLAUDE.md is text for the model, not environment configuration.",
    "The env key in settings sets variables for every session.",
    "A Stop hook runs too late."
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
   "n": "15",
   "domain": "d3",
   "tag": null,
   "scenario": null,
   "stem": "A team member's <code>~/.claude/settings.json</code> allows <code>Bash(curl:*)</code>, but the project's <code>.claude/settings.json</code> denies <code>Bash(curl:*)</code>. What happens when Claude tries <code>curl</code>?",
   "options": [
    "It's denied",
    "It's allowed, because user settings come first",
    "Claude Code errors out",
    "It's allowed only on weekdays"
   ],
   "answer": [
    0
   ],
   "explain": "Deny rules take precedence, and project settings outrank user settings anyway.",
   "fb": [
    "Deny wins, and project settings outrank user settings anyway.",
    "User settings are the lowest file-based level.",
    "Conflicting rules are resolved, not an error.",
    "Rules don't depend on the day."
   ],
   "links": [
    "cc_settings",
    "cc_iam"
   ],
   "see": {
    "href": "domains/d3-claude-code.html#s2",
    "label": "D3 notes §2: Settings and permissions"
   }
  }
 ],
 "href": "d3-2.html",
 "next": "d3-3.html"
};
