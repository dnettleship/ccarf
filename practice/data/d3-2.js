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
    "Run <code>/init</code> to draft a CLAUDE.md from the codebase, then edit it",
    "Copy a popular open-source CLAUDE.md template and adapt it",
    "Write a detailed CLAUDE.md covering every module before starting",
    "Start working and let auto-memory fill in a CLAUDE.md over time"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "/init analyses the repo and drafts a CLAUDE.md for you to refine.",
    "A generic template won't reflect your repo's commands and conventions.",
    "An exhaustive file is slow to write and wastes context every session.",
    "Waiting means Claude rediscovers the basics for many sessions first."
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
    "API references for the main dependencies, so Claude doesn't guess",
    "Build, test and lint commands, conventions and gotchas, kept short",
    "Connection strings for the dev database, so tests run straight away",
    "A changelog of decisions from recent Claude Code sessions"
   ],
   "answer": [
    1
   ],
   "explain": "CLAUDE.md is loaded every session, so keep it short and specific.",
   "fb": [
    "API references bloat every session. Let Claude look them up when needed.",
    "Concise commands, conventions, architecture pointers and gotchas are high-value.",
    "Credentials never belong in CLAUDE.md, which is committed and read by the model.",
    "A running changelog grows without bound. Keep only durable conventions."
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
    "A secure-coding section in each repo's <code>CLAUDE.md</code>",
    "A shared <code>~/.claude/settings.json</code> that onboarding copies to each laptop",
    "Managed policy (managed CLAUDE.md and settings) deployed by IT",
    "A <code>.claude/rules/security.md</code> file added to every repo"
   ],
   "answer": [
    2
   ],
   "explain": "Managed policy sits at the top of the precedence order.",
   "fb": [
    "Repo CLAUDE.md can be edited by anyone with write access.",
    "Each developer controls their user settings and can change them.",
    "Managed policy and managed settings sit at the top and can't be overridden.",
    "Repo rule files can be edited by anyone with write access."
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
    "<code>UserPromptSubmit</code>",
    "<code>PreCompact</code>",
    "<code>Stop</code>",
    "<code>SessionStart</code>"
   ],
   "answer": [
    3
   ],
   "explain": "A <code>SessionStart</code> hook can add context when a session begins.",
   "fb": [
    "UserPromptSubmit runs on every prompt, not once per session.",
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
    "<code>PreToolUse</code>",
    "<code>SessionStart</code>",
    "<code>Notification</code>"
   ],
   "answer": [
    0
   ],
   "explain": "It runs before the prompt is processed and can block it.",
   "fb": [
    "UserPromptSubmit runs before the prompt is processed and can block it.",
    "PreToolUse runs before tools, after Claude has already seen the prompt.",
    "SessionStart runs once when the session begins, before any prompt.",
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
    "A <code>SubagentStop</code> hook that reruns the tests",
    "A <code>Stop</code> hook that runs tests and blocks stopping if they fail",
    "A <code>PostToolUse</code> hook that runs the tests after each edit",
    "A CLAUDE.md rule: \"never finish while tests fail\""
   ],
   "answer": [
    1
   ],
   "explain": "A <code>Stop</code> hook can prevent Claude from finishing and tell it why.",
   "fb": [
    "SubagentStop is for subagents, not the main agent finishing.",
    "A Stop hook can block finishing and tell Claude the tests still fail.",
    "Running tests after edits gives feedback but can't stop Claude declaring it's done.",
    "A rule can be ignored, which is what's happening now."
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
    "Run it on every tool and check the tool name inside the script",
    "Name the script <code>bash-*.sh</code> so Claude Code applies it to Bash",
    "Set the hook's <code>matcher</code> to <code>Bash</code>",
    "Put it under a <code>Bash</code> key in <code>permissions.allow</code>"
   ],
   "answer": [
    2
   ],
   "explain": "Matchers select the tools a hook runs for. Patterns like <code>Edit|Write</code> or <code>mcp__.*</code> also work.",
   "fb": [
    "That works but adds overhead and complexity. The matcher is the built-in way.",
    "File names don't scope hooks.",
    "The matcher field scopes a hook to a tool, here Bash.",
    "Permission rules aren't hooks."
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
    "Exit with code 0 and print \"confirm?\" to stdout",
    "Exit with code 2, which prompts the user to approve",
    "Exit with code 1 and write the question to stderr",
    "Return JSON with <code>permissionDecision: \"ask\"</code> and a reason"
   ],
   "answer": [
    3
   ],
   "explain": "Structured JSON output gives finer control than exit codes.",
   "fb": [
    "Exit 0 just allows the call. Plain stdout isn't a decision.",
    "Exit 2 blocks the call. It doesn't ask the user.",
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
    "<code>Stop</code>",
    "<code>UserPromptSubmit</code>",
    "<code>SessionStart</code>"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Notification hooks fire when Claude needs your input or attention.",
    "Stop fires when a turn ends, but not when Claude is waiting for a permission decision.",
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
    "They run in a restricted sandbox, so they can't touch your files",
    "They're instructions the model may follow or ignore",
    "They run with your permissions, so review any you didn't write",
    "They need admin rights, so most developers can't install them"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Hooks aren't sandboxed.",
    "Hooks are real commands, not suggestions.",
    "Hooks run with your user's permissions, so review them, especially from shared repos.",
    "Hooks run as your user. No admin rights are needed, which is why review matters."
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
    "<code>Bash(git:*)</code> in <code>permissions.allow</code>",
    "<code>Bash(git diff:*)</code> and <code>Bash(git log:*)</code> in <code>permissions.allow</code>",
    "<code>Bash(git diff)</code> and <code>Bash(git log)</code> in <code>permissions.allow</code>",
    "<code>Bash(git:*)</code> in allow, with <code>Bash(git push:*)</code> in deny"
   ],
   "answer": [
    1
   ],
   "explain": "Use prefix rules that are as narrow as possible.",
   "fb": [
    "git:* also allows push, reset and the rest.",
    "Narrow prefix rules allow exactly git diff and git log with any arguments.",
    "Without <code>:*</code>, the rules match only the bare command with no arguments.",
    "That still allows reset, checkout, commit and everything else except push."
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
    "Symlink the library into the repo so it appears in the project",
    "Start Claude Code from the parent folder of both directories",
    "Allow <code>Read(../shared-lib/**)</code> in the project's permission rules",
    "Add it as a working directory with <code>--add-dir</code> or <code>/add-dir</code>"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Symlinks can work but are fragile and easy to commit by mistake.",
    "Starting higher up widens Claude's access to everything under that parent.",
    "Paths outside the working directories need adding first. A Read rule alone doesn't do that.",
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
    "Which test command to run before committing"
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
    "Which command to run is guidance for CLAUDE.md. A hook would be needed to enforce it."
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
    "Tell Claude in CLAUDE.md to export it before running anything",
    "Add <code>export NODE_ENV=test</code> to each developer's shell profile",
    "Use the <code>env</code> key in <code>.claude/settings.json</code>",
    "A <code>PreToolUse</code> hook that prefixes each Bash command with it"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "CLAUDE.md is text for the model. It can be forgotten.",
    "Shell profiles affect every program and aren't shared through the repo.",
    "The env key in settings sets variables for every session.",
    "Rewriting commands in a hook is fragile when settings can set the variable directly."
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
    "It's allowed, because user settings override project settings",
    "Claude Code asks, because the two files conflict",
    "It's allowed only if the user approved it before"
   ],
   "answer": [
    0
   ],
   "explain": "Deny rules take precedence, and project settings outrank user settings anyway.",
   "fb": [
    "Deny wins, and project settings outrank user settings anyway.",
    "User settings are the lowest file-based level.",
    "Conflicts are resolved by precedence. Deny wins.",
    "Past approvals don't override a deny rule."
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
