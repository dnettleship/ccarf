/* Practice data: D1 Set 2: Agent Loop Mechanics & the Agent SDK. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d1-2"] = {
 "id": "d1-2",
 "title": "D1 Set 2: Agent Loop Mechanics & the Agent SDK",
 "short": "Agent Loop Mechanics & the Agent SDK",
 "domain": "d1",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "An agent reaches its 25-iteration cap before finishing the task. What should the loop do?",
   "options": [
    "Silently raise the cap and keep going",
    "Return the last assistant text as if it were the final answer",
    "Stop, report a clear \"incomplete\" status with progress so far, and escalate or ask the user how to proceed",
    "Delete the history and start again"
   ],
   "answer": [
    2
   ],
   "explain": "Caps exist to bound cost and runaway behaviour. When one is hit, report it openly rather than hiding it.",
   "fb": [
    "Raising the cap quietly hides a runaway loop and lets cost grow without limit.",
    "Returning stale text as final misleads the user about what was completed.",
    "Reporting an incomplete status with progress and handing control back keeps the run safe and honest.",
    "Starting again throws away progress and will probably hit the cap again."
   ],
   "links": [
    "harness",
    "agents"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "2",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "When you send tool results back, how should the next user message be structured?",
   "options": [
    "The <code>tool_result</code> blocks come first in the content, followed by any optional text",
    "Text first, then the <code>tool_result</code> blocks",
    "Each <code>tool_result</code> in a separate assistant message",
    "Put the results in the system prompt"
   ],
   "answer": [
    0
   ],
   "explain": "<code>tool_result</code> blocks go in the user message straight after the <code>tool_use</code>, at the start of its content.",
   "fb": [
    "tool_result blocks go first in the user message that answers the tool_use.",
    "Text before tool_result blocks violates the required ordering.",
    "Tool results belong in a user message, not an assistant message.",
    "The system prompt isn't part of the turn-by-turn tool exchange."
   ],
   "links": [
    "tooldef"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "3",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "After each response, a developer appends only the assistant's <em>text</em> to <code>messages</code>, and the next request fails. Why?",
   "options": [
    "Text blocks aren't allowed in history",
    "The <code>tool_use</code> blocks were dropped, so the following <code>tool_result</code> blocks reference IDs that no longer exist",
    "The system prompt is missing",
    "The model ID changed"
   ],
   "answer": [
    1
   ],
   "explain": "Append the full assistant <code>content</code>, including <code>tool_use</code> blocks (and thinking blocks when extended thinking is on).",
   "fb": [
    "Text blocks are fine in history. The problem is what was dropped.",
    "Without the tool_use blocks in history, the tool_result ids have nothing to match.",
    "A missing system prompt is allowed and wouldn't cause this.",
    "Changing models doesn't invalidate history structure."
   ],
   "links": [
    "tooldef",
    "think"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "4",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A response comes back with <code>stop_reason: &quot;refusal&quot;</code>. What is the right handling?",
   "options": [
    "Retry the identical request in a loop until it succeeds",
    "Treat it as a tool request",
    "Raise <code>max_tokens</code>",
    "Stop the loop, handle the refusal gracefully (inform the user, log it, or route for review), and don't blindly retry the same request"
   ],
   "answer": [
    3
   ],
   "explain": "A refusal is a deliberate outcome, not a transient error.",
   "fb": [
    "Blindly retrying a refusal wastes calls and usually gets the same result.",
    "A refusal isn't a tool request.",
    "Output length isn't why the model refused.",
    "Handle it as a deliberate end state: inform the user, log it, or route for review."
   ],
   "links": [
    "stop"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "5",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A response stops with <code>max_tokens</code> partway through a <code>tool_use</code> block. What should you do?",
   "options": [
    "Execute the partial tool call",
    "Ignore the tool call and return the text",
    "Retry the request with a higher <code>max_tokens</code> so a complete tool call is produced",
    "Switch <code>tool_choice</code> to <code>none</code>"
   ],
   "answer": [
    2
   ],
   "explain": "An incomplete <code>tool_use</code> block can't be executed safely.",
   "fb": [
    "Running a partially generated tool call can act on wrong or missing arguments.",
    "Ignoring the tool call loses what Claude was trying to do.",
    "More output room lets Claude produce a complete tool_use block.",
    "Disabling tools prevents the action the task needs."
   ],
   "links": [
    "stop",
    "tooldef"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "6",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "An Agent SDK coding agent must never run <code>rm -rf</code> or <code>git push --force</code>, whatever the prompt says. What is the best control?",
   "options": [
    "A <code>PreToolUse</code> hook that inspects Bash commands and denies matching patterns",
    "A sentence in the system prompt",
    "A <code>Stop</code> hook",
    "Lower temperature"
   ],
   "answer": [
    0
   ],
   "explain": "Hooks enforce rules deterministically before a tool runs.",
   "fb": [
    "A PreToolUse hook sees the exact command and can deny it before it runs, every time.",
    "Prompt instructions can be overridden or forgotten.",
    "A Stop hook runs at the end of a turn, too late to block a command.",
    "Temperature has no bearing on safety rules."
   ],
   "links": [
    "sdkhooks",
    "cc_hooksguide"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s4",
    "label": "D1 notes §4: Claude Agent SDK"
   }
  },
  {
   "n": "7",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "An Agent SDK job runs unattended inside a throwaway container with no secrets or network access to production. Which permission approach is acceptable?",
   "options": [
    "<code>default</code> mode, with a human approving every edit",
    "<code>bypassPermissions</code>, because the environment is isolated and disposable",
    "<code>plan</code> mode, so it can't edit anything",
    "No permission configuration at all on a developer laptop"
   ],
   "answer": [
    1
   ],
   "explain": "Bypassing permissions is only reasonable in a sandbox like this. Never do it on a host with real data or credentials.",
   "fb": [
    "Human approval for every edit defeats an unattended job.",
    "A disposable, isolated sandbox is the place where bypassing permissions is acceptable.",
    "Plan mode can't edit, so the job couldn't do its work.",
    "No permission configuration on a real host is the unsafe case."
   ],
   "links": [
    "sdkperm",
    "cc_devcontainer"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s4",
    "label": "D1 notes §4: Claude Agent SDK"
   }
  },
  {
   "n": "8",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "In the Agent SDK, how do you define a specialised \"test-runner\" subagent in code?",
   "options": [
    "Paste its instructions into the user prompt",
    "Create a new API key for it",
    "Start a separate process with no configuration",
    "Pass an agent definition with a <code>description</code> (which tells the main agent when to delegate), a <code>prompt</code>, and an allowed <code>tools</code> list"
   ],
   "answer": [
    3
   ],
   "explain": "Subagents can be defined programmatically or as <code>.claude/agents/*.md</code> files with the same fields.",
   "fb": [
    "Instructions pasted into the user prompt don't create an isolated subagent.",
    "A separate key doesn't define an agent.",
    "An unconfigured process has no role, tools or delegation rules.",
    "The description drives delegation, the prompt sets behaviour, and tools set its permissions."
   ],
   "links": [
    "sdksub",
    "cc_sub"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s4",
    "label": "D1 notes §4: Claude Agent SDK"
   }
  },
  {
   "n": "9",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A user returns the next day to continue a conversation with your SDK-based agent. What is the most appropriate approach?",
   "options": [
    "Resume the stored session by its session ID so the prior context continues",
    "Re-send every original tool call",
    "Ask the user to repeat everything",
    "Put yesterday's transcript in the system prompt as raw text"
   ],
   "answer": [
    0
   ],
   "explain": "The SDK supports resuming sessions. For long gaps, combine this with a structured summary or notes.",
   "fb": [
    "Resuming by session id restores the prior conversation state.",
    "Re-running tool calls repeats side effects and costs.",
    "Making the user repeat everything is a poor experience.",
    "A raw transcript in the system prompt is unstructured and wasteful."
   ],
   "links": [
    "sdksess"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s4",
    "label": "D1 notes §4: Claude Agent SDK"
   }
  },
  {
   "n": "10",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A chatbot must screen each user message for policy violations while generating the reply, without adding latency. Which pattern fits?",
   "options": [
    "Prompt chaining: screen first, then respond",
    "Parallelisation (sectioning): a guardrail call screens the input at the same time as the main call answers",
    "Evaluator–optimiser",
    "Orchestrator–workers"
   ],
   "answer": [
    1
   ],
   "explain": "Running the guardrail and the response in parallel avoids adding the screening time to every reply.",
   "fb": [
    "Screening first, then responding, adds the screening time to every reply.",
    "Running the guardrail at the same time as the answer is sectioning, and adds no latency.",
    "Evaluator–optimiser iterates on quality. It isn't a parallel screen.",
    "Orchestrator–workers decomposes tasks dynamically, which isn't needed here."
   ],
   "links": [
    "agents",
    "ex_workflows"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s1",
    "label": "D1 notes §1: Workflows vs agents"
   }
  },
  {
   "n": "11",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A task requires fixing a GitHub issue in an unfamiliar repo where the files involved can't be known in advance. What is the best fit?",
   "options": [
    "A fixed three-step prompt chain",
    "A routing classifier",
    "An agent that explores, edits and runs tests in a loop",
    "A single completion call"
   ],
   "answer": [
    2
   ],
   "explain": "The path is open-ended and depends on what the agent finds.",
   "fb": [
    "A fixed chain can't adapt to files it hasn't seen.",
    "Routing picks a handler but doesn't explore.",
    "Open-ended, discovery-driven work is the textbook case for an agent.",
    "A single call can't read the repo or run tests."
   ],
   "links": [
    "agents",
    "sdkpost"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s1",
    "label": "D1 notes §1: Workflows vs agents"
   }
  },
  {
   "n": "12",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "What distinguishes orchestrator–workers from simple parallelisation?",
   "options": [
    "Orchestrator–workers always uses one model",
    "Parallelisation can't use tools",
    "Orchestrator–workers is always cheaper",
    "In orchestrator–workers, the subtasks aren't predefined. The orchestrator decides them at runtime from the input."
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Both patterns can use any models.",
    "Both can use tools.",
    "Orchestrator–workers often costs more, because it adds a planning step.",
    "The difference is runtime decomposition: the orchestrator decides the subtasks from the input."
   ],
   "links": [
    "agents",
    "ex_orch"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s1",
    "label": "D1 notes §1: Workflows vs agents"
   }
  },
  {
   "n": "13",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "How should an autonomous agent judge whether it is making progress?",
   "options": [
    "By \"ground truth\" from the environment at each step: tool results, test outcomes, command output",
    "By counting how many tokens it has written",
    "By asking itself whether it feels finished",
    "By the elapsed wall-clock time"
   ],
   "answer": [
    0
   ],
   "explain": "Agents rely on feedback from the environment to stay on track.",
   "fb": [
    "Tool results, tests and command output give objective feedback at each step.",
    "Token count measures verbosity, not progress.",
    "Self-assessment without evidence is unreliable.",
    "Elapsed time says nothing about correctness."
   ],
   "links": [
    "agents",
    "harness"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "14",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "Which are sound stopping conditions for an autonomous agent loop? (Choose 2)",
   "options": [
    "The model returns <code>end_turn</code> because the task is complete",
    "The user's message contains a question mark",
    "A hard limit on iterations, tokens, cost or time is reached",
    "The model mentions the word \"finished\" in its text"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "end_turn is the model's structured signal that it's finished.",
    "Punctuation in the user's message is irrelevant to the loop.",
    "Hard budgets stop runaway loops and cost.",
    "Text matching is brittle. Use stop_reason."
   ],
   "links": [
    "stop",
    "agents"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "15",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A long-running agent will change production infrastructure. Where should humans be involved?",
   "options": [
    "Nowhere. The agent should be fully autonomous.",
    "Only after everything is finished",
    "At defined checkpoints, especially before irreversible or high-impact actions, with the agent pausing for approval",
    "Only when the model asks for help"
   ],
   "answer": [
    2
   ],
   "explain": "Approval gates belong before high-risk steps, and they should be enforced in code.",
   "fb": [
    "Full autonomy for production changes is unsafe.",
    "Reviewing after the fact is too late for irreversible changes.",
    "Gates before risky actions, enforced in code, balance speed and safety.",
    "Relying on the model to ask means it may never ask."
   ],
   "links": [
    "agents",
    "sdkperm",
    "pb_autonomy"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s5",
    "label": "D1 notes §5: Human-in-the-loop and escalation"
   }
  }
 ],
 "href": "d1-2.html",
 "next": "d1-3.html"
};
