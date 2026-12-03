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
    "Raise the cap automatically when the agent is still making tool calls, and log a warning",
    "Return the last assistant message as the answer, since it holds the most recent progress",
    "Stop, report an \"incomplete\" status with progress so far, and hand back to the user",
    "Summarise the history, clear the context and restart the loop with the summary as the brief"
   ],
   "answer": [
    2
   ],
   "explain": "Caps exist to bound cost and runaway behaviour. When one is hit, report it openly rather than hiding it.",
   "fb": [
    "Raising the cap automatically hides a runaway loop and lets cost grow without limit.",
    "Presenting the last message as the answer misleads the user about what was completed.",
    "Reporting an incomplete status with progress and handing control back keeps the run safe and honest.",
    "Restarting doesn't change whatever made the task overrun, and will likely hit the cap again."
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
    "The <code>tool_result</code> blocks come first in the content, then any optional text",
    "A short text block explaining the results comes first, then the <code>tool_result</code> blocks",
    "Each <code>tool_result</code> goes in its own message, using the <code>assistant</code> role",
    "The results are appended to the system prompt, and the user message just says \"continue\""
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
    "Text blocks can't appear in history, so the assistant turn must be converted to a string",
    "The <code>tool_use</code> blocks were dropped, so the <code>tool_result</code> IDs no longer match anything",
    "The assistant message needs a <code>stop_reason</code> field when it's sent back in the history",
    "Only the most recent assistant turn may contain text, so older ones are rejected"
   ],
   "answer": [
    1
   ],
   "explain": "Append the full assistant <code>content</code>, including <code>tool_use</code> blocks (and thinking blocks when extended thinking is on).",
   "fb": [
    "Text blocks are fine in history. The problem is what was dropped.",
    "Without the tool_use blocks in history, the tool_result ids have nothing to match.",
    "stop_reason is response metadata. You don't send it back, and its absence doesn't cause this.",
    "Any assistant turn can contain text. The problem is the missing tool_use blocks."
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
    "Retry the same request with exponential backoff, as you would for an overloaded error",
    "Rephrase the request automatically and resend it until the model completes the task",
    "Raise max_tokens and resend, since refusals often happen when the response won't fit",
    "End the loop and handle it: tell the user, log it, or route it for review"
   ],
   "answer": [
    3
   ],
   "explain": "A refusal is a deliberate outcome, not a transient error.",
   "fb": [
    "Blindly retrying a refusal wastes calls and usually gets the same result.",
    "Automatically rewording until the model complies is an attempt to get around a deliberate refusal.",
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
    "Run the partial tool call, filling any missing arguments with the tool's defaults",
    "Drop the partial tool call and return the text that came before it as the reply",
    "Retry with a higher max_tokens so a complete tool call is produced",
    "Set <code>tool_choice</code> to none and resend, so the model answers in text instead"
   ],
   "answer": [
    2
   ],
   "explain": "An incomplete <code>tool_use</code> block can't be executed safely.",
   "fb": [
    "Running a partially generated tool call can act on wrong or missing arguments, and defaults just guess.",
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
    "A <code>PreToolUse</code> hook that checks Bash commands and denies those patterns",
    "A clear rule in the system prompt, repeated in the Bash tool's description",
    "A <code>Stop</code> hook that reviews the session's commands and rolls back any matches",
    "A <code>PostToolUse</code> hook that alerts the team whenever one of those commands runs"
   ],
   "answer": [
    0
   ],
   "explain": "Only a hook that runs before the tool can block it deterministically. Prompts (B) can be ignored, and Stop or PostToolUse hooks (C, D) fire too late.",
   "fb": [
    "A PreToolUse hook sees the exact command and can deny it before it runs, every time.",
    "Prompt and description rules can be overridden or forgotten.",
    "A Stop hook runs at the end of a turn, too late to block a command, and a force push can't be rolled back locally.",
    "PostToolUse runs after the command. An alert is useful, but the damage is already done."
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
    "Default mode, with a reviewer approving each edit from a dashboard",
    "<code>bypassPermissions</code>, because the environment is isolated and disposable",
    "Plan mode, so the job can analyse the code without changing anything",
    "<code>acceptEdits</code> mode, with every Bash command still requiring approval"
   ],
   "answer": [
    1
   ],
   "explain": "Bypassing permissions is reasonable only in an isolated, disposable sandbox like this one. Never do it on a host with real data or credentials.",
   "fb": [
    "Approving each edit defeats the point of an unattended job.",
    "A disposable, isolated sandbox is the place where bypassing permissions is acceptable.",
    "Plan mode can't edit, so the job couldn't do its work.",
    "Approval prompts for Bash would stall an unattended job with no one to answer them."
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
    "Prepend its instructions to the user prompt whenever tests need running",
    "Create a second client with its own API key and system prompt for testing",
    "Start a separate SDK process, passing the test instructions as its first message",
    "Pass an agent definition with a description, a prompt and allowed tools"
   ],
   "answer": [
    3
   ],
   "explain": "Subagents can be defined programmatically or as <code>.claude/agents/*.md</code> files with the same fields.",
   "fb": [
    "Instructions pasted into the user prompt don't create an isolated subagent.",
    "A separate key and client are just another conversation. They don't define a subagent the main agent can delegate to.",
    "A separate process has no description for delegation and no tool restrictions.",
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
    "Resume the stored session by its session ID",
    "Replay each of yesterday's tool calls so the agent rebuilds the same state",
    "Start a new session and ask the user to summarise where they left off",
    "Paste yesterday's raw transcript into the system prompt of a new session"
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
    "Prompt chaining: screen the message first, then generate the reply if it passes",
    "Sectioning: a guardrail call screens the input while the main call answers",
    "Evaluator–optimiser: a reviewer checks each draft reply and asks for a revision",
    "Orchestrator–workers: a lead model decides which checks each message needs"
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
    "A fixed chain: locate the files, write the patch, then summarise the change",
    "A routing classifier that sends the issue to a prompt for its category",
    "An agent that explores, edits and runs tests in a loop",
    "One long-context call with the whole repository pasted into the prompt"
   ],
   "answer": [
    2
   ],
   "explain": "The path is open-ended and depends on what the agent finds.",
   "fb": [
    "A fixed chain can't adapt when the first guess at the files is wrong, and it never runs the tests.",
    "Routing picks a handler but doesn't explore.",
    "Open-ended, discovery-driven work is the textbook case for an agent.",
    "One call can't run tests or check its fix, and most repos won't fit."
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
    "Orchestrator–workers needs a larger model for the workers than the orchestrator",
    "Parallelisation runs fixed prompts and can't give the parallel calls any tools",
    "Orchestrator–workers costs less, because the workers share the orchestrator's cache",
    "The subtasks aren't predefined; the orchestrator decides them at runtime"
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
    "From environment feedback at each step: tool results, tests, command output",
    "From how many steps of its written plan it has marked as complete so far",
    "By asking itself after each step whether it's closer to finishing the task",
    "From how many tool calls succeeded without errors in the last few iterations"
   ],
   "answer": [
    0
   ],
   "explain": "Agents rely on feedback from the environment to stay on track.",
   "fb": [
    "Tool results, tests and command output give objective feedback at each step.",
    "Ticking off its own plan measures activity, not whether the work actually succeeded.",
    "Self-assessment without evidence is unreliable.",
    "Calls succeeding without errors doesn't mean they produced the right result."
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
    "The model's reply ends with a question for the user",
    "A hard limit on iterations, tokens, cost or time is reached",
    "The model's text says \"finished\" or \"task complete\""
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "end_turn is the model's structured signal that it's finished.",
    "A reply ending in a question is text, not a signal. Use stop_reason (it will be end_turn if Claude is waiting).",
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
    "Nowhere, if the agent passes a dry run of the change in a staging environment first",
    "In a review of the full change log once the run is complete",
    "At checkpoints before irreversible or high-impact actions, enforced in code",
    "Whenever the agent reports that it's unsure, through an <code>ask_human</code> tool"
   ],
   "answer": [
    2
   ],
   "explain": "Approval gates belong before high-risk steps, and they should be enforced in code.",
   "fb": [
    "Staging dry runs help, but production differs, and irreversible actions still need a human gate.",
    "Reviewing after the fact is too late for irreversible changes.",
    "Gates before risky actions, enforced in code, balance speed and safety.",
    "An ask_human tool is useful, but relying on the model to ask means it may never ask."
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
