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
    "A multi-agent system with one specialised subagent per step, coordinated by an orchestrator",
    "A prompt chain (workflow) with programmatic checks between each step and the next",
    "A single autonomous agent with all the finance tools, which decides the order of steps itself",
    "An evaluator–optimiser loop where a reviewer model checks each routing decision"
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
    "Orchestrator–workers: a lead model decides which specialist workers each request needs",
    "Evaluator–optimiser: a reviewer checks each reply against the right policy and asks for revisions",
    "Routing: a cheap classifier sends each request to a specialised handler",
    "Parallel voting: three models answer each request and the majority reply is sent"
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
    "Voting: run several independent judgements and remove only above an agreement threshold",
    "Prompt chaining: first summarise the post, then judge the summary in a second call",
    "Routing: send borderline posts to a dedicated handler with a stricter prompt",
    "A single call with extended thinking and a higher max_tokens so it can reason at length"
   ],
   "answer": [
    0
   ],
   "explain": "Voting runs the same task several times to gain confidence, and the removal threshold can be tuned.",
   "fb": [
    "Several independent judgements with a threshold raise confidence on borderline cases.",
    "Chaining breaks a task into steps. Judging a summary doesn't add confidence to the decision, and can lose detail.",
    "Routing picks a handler, but that handler still makes a single judgement.",
    "Longer reasoning can help, but one judgement is still one judgement. Agreement across independent runs is what adds confidence."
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
    "Run the first tool, return its result, and let Claude ask for the second one on the next turn",
    "Run both and return both <code>tool_result</code> blocks, matched by <code>tool_use_id</code>, in one user message",
    "Run both, then send each <code>tool_result</code> in its own user message, in the order they were requested",
    "Tell Claude in the system prompt to request one tool at a time, so the loop stays simple"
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
    "A tool requested in the last assistant turn has no result in the next user message",
    "One of the tools has an invalid <code>input_schema</code>, so Claude's calls to it can't be matched",
    "max_tokens was hit mid-call, so the API discarded the matching <code>tool_result</code> blocks",
    "The conversation is so long that older <code>tool_result</code> blocks have been dropped from the context"
   ],
   "answer": [
    0
   ],
   "explain": "Every <code>tool_use</code> block needs a corresponding <code>tool_result</code> in the user message that immediately follows it.",
   "fb": [
    "Each tool_use block must be answered by a tool_result with the same id in the very next user message.",
    "A bad schema fails when the tools are defined, with a different error.",
    "max_tokens truncates Claude's output. It doesn't remove results your code sent.",
    "The API doesn't silently drop blocks. A missing result means your code didn't send it."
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
    "Tell Claude in the system prompt never to say \"done\" until every step has been completed",
    "Change the check to look for a more specific phrase, such as \"TASK COMPLETE\", on its own line",
    "Decide from <code>stop_reason</code>: continue on <code>tool_use</code>, finish on <code>end_turn</code>, handle the rest",
    "Add a <code>finish_task</code> tool and end the loop when Claude's text says it has called it"
   ],
   "answer": [
    2
   ],
   "explain": "Use the structured stop_reason field, not text parsing, to control the loop. A, B and D all still depend on what the text says.",
   "fb": [
    "Banning a word treats the symptom. Text parsing stays brittle.",
    "A more specific phrase is still text parsing. It's less brittle, but the structured signal is stop_reason.",
    "stop_reason is the structured signal for what to do next. Text content isn't.",
    "Ending on what the text says is still text parsing. Ending when a finish tool is actually called could work, but stop_reason is the standard signal."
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
    "Treat it as a rate-limit error and retry the original request after a short backoff",
    "Show the text so far as the final answer, because the search budget for the turn has run out",
    "Switch to a client-side search tool, which doesn't pause on long turns",
    "Send the response back as-is in a follow-up request so Claude can continue"
   ],
   "answer": [
    3
   ],
   "explain": "<code>pause_turn</code> means a long-running server-tool turn was paused. Pass the content back and Claude continues where it left off.",
   "fb": [
    "pause_turn isn't an error, and retrying from scratch throws away the work done so far.",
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
    "Rewrite it as a self-contained brief: competitors, products, regions, time window, output format",
    "Run the subagent on a larger model, which is better at inferring what the orchestrator meant",
    "Give the subagent access to the orchestrator's tools, so it can find the earlier discussion itself",
    "Lower the subagent's temperature so it sticks closely to the task instead of generalising"
   ],
   "answer": [
    0
   ],
   "explain": "Subagents don't inherit the orchestrator's conversation. \"As we discussed\" refers to context the subagent never saw.",
   "fb": [
    "A self-contained brief gives the subagent everything it would otherwise have needed from the conversation it never saw.",
    "A bigger model still can't know what 'as we discussed' refers to.",
    "Tools don't give the subagent the orchestrator's conversation. The brief has to carry that context.",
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
    "Remove the orchestrator and let one agent with all the tools answer every question",
    "Have the orchestrator scale effort: answer simple lookups directly; fan out for broad research",
    "Switch every subagent to Opus so each one finishes in fewer steps",
    "Disable parallel tool calls so the subagents run one after another and can stop early"
   ],
   "answer": [
    1
   ],
   "explain": "Multi-agent setups use many times more tokens. Reserve fan-out for breadth-heavy questions.",
   "fb": [
    "Removing the orchestrator loses the ability to fan out when it's actually needed.",
    "Scaling effort to complexity, with explicit rules in the orchestrator prompt, matches cost to need.",
    "Opus everywhere raises the per-token cost and doesn't stop the unnecessary fan-out.",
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
    "Breadth-first work that can run in parallel, such as surveying many sources",
    "A tightly coupled change to one file, split so each subagent handles one function",
    "Subtasks that need isolated contexts or different tool permissions",
    "When keeping token cost low matters most, since each subagent has a smaller context"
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
    "Escalate when sentiment analysis flags the customer as frustrated or uses negative words",
    "Escalate only when the agent has tried every available tool and still can't resolve the issue",
    "Escalate on an explicit request for a human, a policy-limit breach, or repeated failure",
    "Escalate a random 5% of conversations, plus any that run longer than 20 turns"
   ],
   "answer": [
    2
   ],
   "explain": "Explicit requests, policy limits and repeated failure are clear, auditable triggers. A floods the human queue, B ignores customers who ask for a person, and D isn't really an escalation policy.",
   "fb": [
    "Sentiment and keyword triggers flood humans with false alarms and miss calm customers who need a human.",
    "Exhausting every tool first ignores explicit requests for a human and policy limits, and frustrates customers.",
    "Explicit requests, policy limits, and repeated failure or low confidence are clear, auditable triggers.",
    "Random sampling is quality review, and turn count is a weak proxy. Neither is an escalation policy."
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
    "The full transcript, with the agent's key messages highlighted",
    "A short paragraph summarising the conversation in the agent's own words",
    "The customer's last few messages, so the human sees the current issue",
    "Case facts, goal, actions taken, open question and a recommended next step"
   ],
   "answer": [
    3
   ],
   "explain": "A human should be able to act on the handoff without reading the transcript.",
   "fb": [
    "Raw transcripts make the human do the summarising, which is the problem you're trying to fix.",
    "A free-text summary tends to drop exact IDs, amounts and what was already tried.",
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
    "The Messages API with your own loop",
    "The Message Batches API",
    "One prompt with extended thinking"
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
    "Add a rule to each subagent's prompt to re-read the file just before saving",
    "Let them read in parallel, but route all writes through one owner",
    "Add a retry loop that re-applies a subagent's change if the file has changed",
    "Merge both subagents' outputs with a diff tool once both have finished"
   ],
   "answer": [
    1
   ],
   "explain": "Avoid uncoordinated concurrent writes to shared state.",
   "fb": [
    "Re-reading narrows the window but doesn't remove the race. Prompts can't coordinate shared state reliably.",
    "Parallel reads with a single serialised writer avoid lost updates.",
    "Retries can still overwrite each other and may cause more conflicts.",
    "Merging after the fact can work for text, but conflicting edits still need an owner to decide. A single writer avoids the conflict."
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
