/* Practice data: D1 Set 1: Agentic Architecture & Orchestration. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d1-1"] = {
 "id": "d1-1",
 "title": "D1 Set 1: Agentic Architecture & Orchestration",
 "short": "Agentic Architecture & Orchestration",
 "domain": "d1",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A finance team processes supplier invoices in the same steps every time: extract the fields, check them against the purchase order, then send them to the right approver by amount. Which design fits best?",
   "options": [
    "A multi-agent system with one subagent per step",
    "A prompt chain (workflow) with programmatic checks between the steps",
    "An autonomous agent with access to every finance tool",
    "An evaluator–optimiser loop"
   ],
   "answer": [
    1
   ],
   "explain": "The steps are fixed and known in advance, so a workflow is cheaper, more predictable and easier to test. Agents and multi-agent setups add cost and unpredictability without any benefit here.",
   "fb": [
    "Several agents for a fixed three-step process add coordination cost for no gain.",
    "Known, fixed steps make a workflow: predictable, cheap and testable, with code gates between steps.",
    "Letting an agent improvise a fixed finance process adds risk and variance.",
    "Evaluator–optimiser refines one output. It doesn't fit a sequential approval pipeline."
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
   "n": "2",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A support inbox receives billing, technical and legal requests. Each type needs a different system prompt and toolset, and cost matters. Which pattern fits?",
   "options": [
    "Orchestrator–workers",
    "Evaluator–optimiser",
    "Routing: a cheap classifier (e.g. Haiku) sends each request to a specialised handler",
    "Parallel voting"
   ],
   "answer": [
    2
   ],
   "explain": "The inputs fall into distinct categories, which is exactly what routing is for. A small model is usually enough for the classification step.",
   "fb": [
    "Orchestrator–workers suits subtasks decided at runtime, not a known set of categories.",
    "Evaluator–optimiser iterates on quality. It doesn't classify.",
    "Routing sends each input category to a specialised prompt or model, and a cheap classifier keeps cost down.",
    "Voting runs the same task several times. It doesn't specialise by category."
   ],
   "links": [
    "agents",
    "ex_workflows",
    "choosemodel"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s1",
    "label": "D1 notes §1: Workflows vs agents"
   }
  },
  {
   "n": "3",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A moderation system must be more confident on borderline content before it auto-removes a post. Which pattern helps most?",
   "options": [
    "Parallelisation (voting): run several independent judgements and act on agreement or a threshold",
    "Prompt chaining",
    "Routing",
    "A single call with a higher <code>max_tokens</code>"
   ],
   "answer": [
    0
   ],
   "explain": "Voting runs the same task several times to gain confidence, and the removal threshold can be tuned.",
   "fb": [
    "Several independent judgements with a threshold raise confidence on borderline cases.",
    "Chaining breaks a task into steps. It doesn't add confidence on one decision.",
    "Routing picks a handler. Each handler still makes a single judgement.",
    "A longer output doesn't make a judgement more reliable."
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
   "n": "4",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "Marketing copy must be translated to a strict brand style guide. Reviewers can clearly say what's wrong, and two rounds of revision noticeably improve the result. Which pattern fits?",
   "options": [
    "Routing",
    "Sectioning",
    "Orchestrator–workers",
    "Evaluator–optimiser"
   ],
   "answer": [
    3
   ],
   "explain": "Clear evaluation criteria, plus revisions that measurably help, is the textbook case for evaluator–optimiser.",
   "fb": [
    "Routing classifies inputs. Here all inputs need the same treatment.",
    "Sectioning splits independent parts in parallel. It doesn't revise against feedback.",
    "Orchestrator–workers delegates subtasks. It doesn't run critique-and-revise loops.",
    "Clear criteria plus revisions that measurably help is exactly when evaluator–optimiser pays off."
   ],
   "links": [
    "agents",
    "ex_evalopt"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s1",
    "label": "D1 notes §1: Workflows vs agents"
   }
  },
  {
   "n": "5",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A response contains two <code>tool_use</code> blocks (<code>get_weather</code> and <code>get_calendar</code>). What should your loop do?",
   "options": [
    "Run only the first tool and let Claude ask for the second one later",
    "Run both and return both <code>tool_result</code> blocks, each with its matching <code>tool_use_id</code>, in a single user message",
    "Send each <code>tool_result</code> in its own user message",
    "Re-prompt Claude to request one tool at a time"
   ],
   "answer": [
    1
   ],
   "explain": "Claude can request tools in parallel. All the results go back together in the next user message, with the <code>tool_result</code> blocks first.",
   "fb": [
    "Leaving a tool_use unanswered breaks the protocol and wastes Claude's parallel planning.",
    "Parallel tool use expects every result back together in the next user message, matched by tool_use_id.",
    "Splitting results across separate user messages breaks the expected turn structure.",
    "Re-prompting wastes a turn and fights a capability that saves round trips."
   ],
   "links": [
    "tooldef",
    "toolov",
    "pb_parallel"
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
   "stem": "The API rejects your request with an error saying some <code>tool_use</code> IDs have no matching <code>tool_result</code>. What is the most likely cause?",
   "options": [
    "The previous assistant turn requested a tool whose result your code didn't include in the next user message",
    "The tool's <code>input_schema</code> is invalid",
    "<code>max_tokens</code> is too low",
    "The system prompt is too long"
   ],
   "answer": [
    0
   ],
   "explain": "Every <code>tool_use</code> block needs a corresponding <code>tool_result</code> in the user message that immediately follows it.",
   "fb": [
    "Each tool_use block must be answered by a tool_result with the same id in the very next user message.",
    "A bad schema fails when the tools are defined, with a different error.",
    "max_tokens truncates output. It doesn't cause missing-result errors.",
    "A long system prompt doesn't cause id-matching errors."
   ],
   "links": [
    "tooldef",
    "errors"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "7",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "An agent sometimes stops halfway through a task. The loop ends whenever the assistant's text contains the word \"done\". What is the right fix?",
   "options": [
    "Ask Claude never to say \"done\"",
    "Raise the temperature",
    "Decide whether to continue from <code>stop_reason</code>: keep going on <code>tool_use</code>, finish on <code>end_turn</code>, and handle the other values explicitly",
    "Add more tools"
   ],
   "answer": [
    2
   ],
   "explain": "Use the structured <code>stop_reason</code> field, not text parsing, to control the loop.",
   "fb": [
    "Banning a word treats the symptom. Text parsing stays brittle.",
    "Temperature doesn't fix control-flow bugs.",
    "stop_reason is the structured signal for what to do next. Text content isn't.",
    "More tools don't change how the loop decides to stop."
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
   "n": "8",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "You're using Anthropic's server-side web search tool, and a long research turn returns <code>stop_reason: &quot;pause_turn&quot;</code>. What should you do?",
   "options": [
    "Treat it as an error and retry from scratch",
    "Show the partial text to the user as the final answer",
    "Switch to a client-side search tool",
    "Send the assistant's response back as-is in a follow-up request so Claude can continue"
   ],
   "answer": [
    3
   ],
   "explain": "<code>pause_turn</code> means a long-running server-tool turn was paused. Pass the content back and Claude continues where it left off.",
   "fb": [
    "pause_turn isn't an error, and restarting throws away the work done so far.",
    "The turn isn't finished. Showing partial text as final is wrong.",
    "No need to switch tools. The server tool is working as designed.",
    "Sending the paused response back lets Claude continue where it left off."
   ],
   "links": [
    "stop",
    "websearch"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s2",
    "label": "D1 notes §2: The agent loop"
   }
  },
  {
   "n": "9",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "An orchestrator delegates with the instruction \"Research competitor pricing as we discussed.\" The subagent returns generic, irrelevant information. What is the best fix?",
   "options": [
    "Rewrite the delegation as a complete brief: which competitors, which products and regions, the time window, sources to prefer, and the output format",
    "Use a bigger model for the subagent",
    "Give the subagent more tools",
    "Lower the temperature"
   ],
   "answer": [
    0
   ],
   "explain": "Subagents don't inherit the orchestrator's conversation. \"As we discussed\" refers to context the subagent never saw.",
   "fb": [
    "A self-contained brief gives the subagent everything it would otherwise have needed from the conversation it never saw.",
    "A bigger model still can't know what 'as we discussed' refers to.",
    "More tools don't supply the missing context.",
    "Temperature doesn't add information."
   ],
   "links": [
    "multiagent",
    "pb_subagent",
    "sdksub"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s3",
    "label": "D1 notes §3: Single-agent vs multi-agent"
   }
  },
  {
   "n": "10",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A multi-agent research system costs far too much. Most user questions are simple fact lookups, but the orchestrator always starts 5–10 subagents. What should change?",
   "options": [
    "Remove the orchestrator",
    "Tell the orchestrator to scale effort to query complexity: answer simple lookups directly or with one agent, and fan out only for broad research",
    "Switch all agents to Opus",
    "Disable parallel tool calls"
   ],
   "answer": [
    1
   ],
   "explain": "Multi-agent setups use many times more tokens. Reserve fan-out for breadth-heavy questions.",
   "fb": [
    "Removing the orchestrator loses the ability to fan out when it's actually needed.",
    "Scaling effort to complexity, with explicit rules in the orchestrator prompt, matches cost to need.",
    "Opus everywhere raises cost further.",
    "Parallelism isn't what makes it expensive. Unnecessary fan-out is."
   ],
   "links": [
    "multiagent",
    "agents"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s3",
    "label": "D1 notes §3: Single-agent vs multi-agent"
   }
  },
  {
   "n": "11",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "When is an orchestrator-plus-subagents design most justified? (Choose 2)",
   "options": [
    "Breadth-first work that can run in parallel, such as surveying many independent sources",
    "A tightly coupled edit to a single file where each step depends on the previous one",
    "Subtasks that need isolated contexts or different tool permissions",
    "When minimising token cost is the top priority"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "B suits a single agent. D argues <em>against</em> multi-agent.",
   "fb": [
    "Breadth-first, parallel work is the strongest case for multi-agent.",
    "Tightly coupled, sequential edits need shared context, so one agent is better.",
    "Isolated contexts or different tool permissions per role justify separate agents.",
    "Multi-agent costs more tokens, so cost-first argues against it."
   ],
   "links": [
    "multiagent",
    "sdksub"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s3",
    "label": "D1 notes §3: Single-agent vs multi-agent"
   }
  },
  {
   "n": "12",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A customer-service agent needs escalation rules. Which set of triggers is best?",
   "options": [
    "Escalate any time the customer uses a negative word",
    "Never escalate; the agent should always solve the issue",
    "Escalate when the customer explicitly asks for a human, when an action exceeds a policy limit, or after repeated failures or low confidence",
    "Escalate at random to sample quality"
   ],
   "answer": [
    2
   ],
   "explain": "These are clear, policy-based triggers. A floods the human queue, and B is unsafe.",
   "fb": [
    "Keyword triggers flood humans with false alarms.",
    "Never escalating is unsafe for policy breaches or explicit requests for a human.",
    "Explicit requests, policy limits, and repeated failure or low confidence are clear, auditable triggers.",
    "Random escalation is quality sampling, not an escalation policy."
   ],
   "links": [
    "ex_csagent",
    "agents"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s5",
    "label": "D1 notes §5: Human-in-the-loop and escalation"
   }
  },
  {
   "n": "13",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "Human agents complain that escalated cases take too long because they have to read the full transcript. What should the agent hand over?",
   "options": [
    "The full raw transcript, highlighted",
    "A one-line summary",
    "Only the customer's last message",
    "A structured handoff: case facts (IDs, amounts), the goal, actions taken and their results, the open question, and a recommended next step"
   ],
   "answer": [
    3
   ],
   "explain": "A human should be able to act on the handoff without reading the transcript.",
   "fb": [
    "Raw transcripts make the human do the summarising, which is the problem you're trying to fix.",
    "One line drops the facts and history the human needs.",
    "The last message lacks the context of what was tried.",
    "A structured handoff lets the human act straight away."
   ],
   "links": [
    "ex_csagent",
    "ctxeng"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s5",
    "label": "D1 notes §5: Human-in-the-loop and escalation"
   }
  },
  {
   "n": "14",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "A team wants an autonomous coding agent that edits files, runs shell commands, compacts its context and supports hooks. They don't want to write the loop or the tool plumbing. What should they use?",
   "options": [
    "The Claude Agent SDK",
    "The raw Messages API with a hand-written loop",
    "The Message Batches API",
    "A single prompt with extended thinking"
   ],
   "answer": [
    0
   ],
   "explain": "The Agent SDK provides the Claude Code harness as a library: the loop, built-in tools, compaction, hooks, subagents and permissions.",
   "fb": [
    "The Agent SDK provides Claude Code's harness: the loop, built-in tools, compaction, hooks and permissions.",
    "The raw API means writing all of that yourself.",
    "Batch is asynchronous bulk processing, not an interactive agent.",
    "A single prompt can't edit files or run commands."
   ],
   "links": [
    "sdk",
    "sdkpost"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s4",
    "label": "D1 notes §4: Claude Agent SDK"
   }
  },
  {
   "n": "15",
   "domain": "d1",
   "tag": null,
   "scenario": null,
   "stem": "Two subagents running in parallel both edit <code>config.yaml</code>, and their changes overwrite each other. What is the best fix?",
   "options": [
    "Ask them to be careful",
    "Let them read in parallel, but serialise writes through one owner (the orchestrator or a single writer agent)",
    "Add a retry loop",
    "Raise the context window"
   ],
   "answer": [
    1
   ],
   "explain": "Avoid uncoordinated concurrent writes to shared state.",
   "fb": [
    "Asking models to coordinate is unreliable for shared state.",
    "Parallel reads with a single serialised writer avoid lost updates.",
    "Retries don't stop overwrites. They can cause more of them.",
    "Context size doesn't affect concurrent write conflicts."
   ],
   "links": [
    "multiagent",
    "pb_subagent"
   ],
   "see": {
    "href": "domains/d1-agentic-architecture.html#s3",
    "label": "D1 notes §3: Single-agent vs multi-agent"
   }
  }
 ],
 "href": "d1-1.html",
 "next": "d1-2.html"
};
