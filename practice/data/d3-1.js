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
    "<code>./CLAUDE.md</code> in each of your repos",
    "<code>~/.claude/CLAUDE.md</code>",
    "<code>~/.claude/settings.json</code>",
    "<code>./CLAUDE.local.md</code> in each repo"
   ],
   "answer": [
    1
   ],
   "explain": "User-level memory applies to all your projects and only to you.",
   "fb": [
    "Project CLAUDE.md is shared, so teammates would inherit your preference.",
    "User memory, ~/.claude/CLAUDE.md, applies to all your projects and only to you.",
    "Settings hold configuration such as permissions and hooks, not writing preferences.",
    "<code>CLAUDE.local.md</code> is personal, but per project. You'd have to add it to every repo."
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
    "A \"Frontend\" section in the root <code>CLAUDE.md</code>",
    "<code>CLAUDE.md</code> in <code>packages/frontend/</code>, or a rule with a <code>paths:</code> glob",
    "<code>~/.claude/CLAUDE.md</code> on each frontend developer's machine",
    "A <code>SessionStart</code> hook that adds them when the working directory matches"
   ],
   "answer": [
    2
   ],
   "explain": "Subdirectory CLAUDE.md files and path-scoped rules load only when they're relevant, which keeps unrelated context out.",
   "fb": [
    "A section of the root CLAUDE.md still loads for backend work.",
    "User memory isn't repo-specific.",
    "User memory isn't repo-specific and isn't shared with the team.",
    "A hook is extra machinery, and Claude often works across directories within one session. Built-in path scoping handles this."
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
    "Paste its contents in, under a heading",
    "Link to it: <code>[conventions](docs/conventions.md)</code>",
    "Add it to <code>.claude/settings.json</code> under <code>context</code>",
    "Add the line <code>@docs/conventions.md</code>"
   ],
   "answer": [
    3
   ],
   "explain": "<code>@path</code> imports another file into memory.",
   "fb": [
    "Pasting duplicates content that will drift out of date.",
    "A markdown link is just text. It doesn't import the file.",
    "There's no settings key for this. Imports go in CLAUDE.md.",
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
    "A <code>PostToolUse</code> hook matching <code>Edit|Write</code> that runs Prettier",
    "A CLAUDE.md rule: \"Run Prettier on every file you change\"",
    "A <code>Stop</code> hook that runs Prettier on the whole repo after every turn",
    "A <code>/format</code> slash command that the developer runs before committing"
   ],
   "answer": [
    0
   ],
   "explain": "For something that must always happen, use a deterministic hook. Instructions can be forgotten.",
   "fb": [
    "A PostToolUse hook on Edit|Write runs the formatter automatically every time.",
    "An instruction can be forgotten.",
    "Formatting the whole repo each turn is slow and touches unrelated files. PostToolUse targets the edited file.",
    "A slash command needs a human to run it."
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
    "A CLAUDE.md rule: \"Never read <code>.env</code> or any file containing secrets\"",
    "A <code>permissions.deny</code> rule such as <code>Read(./.env)</code>",
    "Add <code>.env</code> to <code>.gitignore</code> so Claude Code skips it",
    "A path-scoped rule file for <code>.env</code> that forbids reading it"
   ],
   "answer": [
    1
   ],
   "explain": "Deny rules are enforced by the harness, not left to the model.",
   "fb": [
    "Instructions aren't enforcement.",
    "A deny rule is enforced by the harness, optionally backed by a hook.",
    ".gitignore affects git, not Claude's Read permission.",
    "A rule file is still guidance, not enforcement."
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
    "The tool runs, and the hook's output is shown as a warning",
    "The whole turn is cancelled and Claude stops responding",
    "The tool call is blocked and stderr is passed back to Claude",
    "The user is asked to approve the tool call manually"
   ],
   "answer": [
    2
   ],
   "explain": "Exit code 2 is a blocking error for that event.",
   "fb": [
    "Exit 0 means proceed. Exit 2 means block.",
    "Only the tool call is blocked. Claude gets the reason and can adjust.",
    "Exit 2 blocks the call and feeds stderr back to Claude.",
    "Exit 2 blocks outright. Asking is a separate permission decision."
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
    "It runs, because the team's shared allow rule covers it",
    "Claude Code asks you, because the rules conflict",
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
    "<code>~/.claude/CLAUDE.md</code>",
    "<code>~/.claude/settings.json</code>, your user settings"
   ],
   "answer": [
    0
   ],
   "explain": "Local project settings are personal and git-ignored.",
   "fb": [
    "settings.local.json is personal and git-ignored.",
    "settings.json is shared with the team through git.",
    "CLAUDE.md is instructions, not settings.",
    "User settings apply to every project and aren't specific to this repo."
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
    "<code>.claude/agents/reviewer.md</code> with a prompt saying \"never edit files\"",
    "<code>.claude/agents/reviewer.md</code> with <code>tools: Read, Grep, Glob</code>",
    "A <code>/review</code> slash command that runs in Plan Mode",
    "A Skill whose instructions say to read code but not edit it"
   ],
   "answer": [
    1
   ],
   "explain": "A subagent's <code>tools</code> field limits what it can do, and its <code>description</code> drives when Claude delegates to it.",
   "fb": [
    "A prompt instruction isn't a restriction. Without a tools list, the subagent inherits edit tools.",
    "A subagent with a tools allow-list physically can't edit, and its description drives delegation.",
    "A slash command runs in the main conversation, not as an isolated agent.",
    "Skill instructions are guidance and don't restrict tools."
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
    "Skills load only when invoked by name with a slash command",
    "The skill needs a hook in <code>settings.json</code> to register it",
    "The <code>description</code> is too vague for Claude to tell when it applies",
    "The folder must be <code>.claude/skill/</code> (singular) to be picked up"
   ],
   "answer": [
    2
   ],
   "explain": "Claude decides whether to load a skill from its <code>name</code> and <code>description</code>. Say what it does and when to use it.",
   "fb": [
    "Skills can be loaded automatically from their description, not only by name.",
    "Skills load from their description. No hook is needed.",
    "A vague description means Claude can't tell when the Skill applies.",
    "<code>.claude/skills/</code> is correct."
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
    "<code>/clear</code>, then paste a short summary of the task",
    "Open a new session with <code>--continue</code>",
    "Lower max_tokens so each reply uses less context",
    "<code>/compact</code>, optionally saying what to keep"
   ],
   "answer": [
    3
   ],
   "explain": "<code>/compact</code> summarises the history and keeps the thread. <code>/clear</code> is for switching to an unrelated task.",
   "fb": [
    "/clear plus a hand-written summary works, but /compact does it for you and keeps more of the thread.",
    "--continue resumes the same full conversation, so the context is still full.",
    "max_tokens is about output, not the context that's already full.",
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
    "Press Esc twice (or <code>/rewind</code>) and pick a checkpoint",
    "<code>git checkout .</code> and restate the task in a new message",
    "<code>/compact</code> with instructions to forget the last three edits",
    "Ask Claude to undo its last three edits one by one"
   ],
   "answer": [
    0
   ],
   "explain": "Checkpoints restore code and/or conversation. Note that they don't track changes made through bash commands, so keep using git too.",
   "fb": [
    "Checkpoints (Esc Esc or /rewind) restore code and conversation quickly.",
    "git checkout discards all uncommitted changes, including ones you wanted, and doesn't restore the conversation.",
    "/compact summarises. It doesn't undo files.",
    "Asking Claude to undo works but is slow and error-prone compared with a checkpoint."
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
    "<code>claude --permission-mode bypassPermissions \"fix lint errors\"</code>",
    "<code>claude -p \"fix lint\" --output-format json --max-turns 10 --allowedTools ...</code>",
    "<code>claude -c \"fix lint errors\" --output-format json --max-turns 10</code>",
    "<code>claude -p \"fix lint errors\" --permission-mode acceptEdits</code>"
   ],
   "answer": [
    1
   ],
   "explain": "Headless mode, machine-readable output, a turn limit, and the minimum tools needed.",
   "fb": [
    "Interactive mode with all permissions bypassed is unsafe and doesn't produce parseable output.",
    "Headless mode with JSON output, a turn cap and minimal tools suits CI.",
    "-c continues the last interactive session. It isn't a clean CI run.",
    "Headless is right, but with no JSON output, turn cap or tool limits, the pipeline can't parse it and the run isn't bounded."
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
    "Let Claude adjust the tests when the implementation reveals a better design",
    "Tell Claude to implement until the tests pass without changing them",
    "Have Claude write the implementation and the tests in the same step"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "The tests act as a fixed target that Claude can check itself against.",
   "fb": [
    "Failing tests first prove they test the right thing.",
    "Letting Claude edit the tests defeats the purpose of a fixed target.",
    "Fixed tests give Claude an objective target to iterate against.",
    "Writing both together lets the tests be shaped to fit the code."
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
    "A CLAUDE.md section describing how to fix an issue by number",
    "A <code>UserPromptSubmit</code> hook that expands \"issue N\" into the full prompt",
    "A Skill with the full prompt, which Claude loads when you mention an issue",
    "<code>.claude/commands/fix-issue.md</code> using <code>$ARGUMENTS</code>"
   ],
   "answer": [
    3
   ],
   "explain": "You then run it as <code>/fix-issue 123</code>.",
   "fb": [
    "CLAUDE.md is always-on context, not a parameterised command.",
    "A hook could rewrite prompts, but it's fragile. A slash command is the built-in way to parameterise a prompt.",
    "A Skill could work, but you want an explicit, parameterised command you trigger, which is what slash commands are for.",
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
