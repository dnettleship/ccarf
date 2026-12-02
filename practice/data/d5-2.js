/* Practice data: D5 Set 2: Context Engineering & Caching. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d5-2"] = {
 "id": "d5-2",
 "title": "D5 Set 2: Context Engineering & Caching",
 "short": "Context Engineering & Caching",
 "domain": "d5",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A team plans to \"just put everything in context\", since the window is huge. What is the main risk?",
   "options": [
    "None, because more context is always better",
    "As context grows, recall and focus degrade (\"context rot\"), and cost and latency rise. Aim for the smallest set of high-signal tokens.",
    "The API rejects anything over 10k tokens",
    "Caching stops working"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "More context isn't free. Recall and focus degrade.",
    "Context rot is real: curate the smallest high-signal set of tokens.",
    "The API accepts far more than 10k tokens.",
    "Caching still works with large contexts."
   ],
   "links": [
    "ctxeng",
    "ctxwin"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s1",
    "label": "D5 notes §1: The context window"
   }
  },
  {
   "n": "2",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "An agent's system prompt is either a brittle 200-line if/else rulebook or a one-line \"be helpful\". What is the better target?",
   "options": [
    "The rulebook",
    "The one-liner",
    "The \"right altitude\": clear guidance and principles that are specific enough to steer behaviour but flexible enough to generalise, organised into sections",
    "No system prompt"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Brittle rulebooks break on cases nobody anticipated.",
    "A one-liner gives too little guidance.",
    "The 'right altitude' is specific enough to steer and flexible enough to generalise.",
    "No system prompt leaves behaviour unguided."
   ],
   "links": [
    "ctxeng"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "3",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "When compacting a long coding session, what should the summary keep?",
   "options": [
    "Every raw tool output, verbatim",
    "Architectural decisions, unresolved bugs, key implementation details and next steps, while dropping redundant tool output",
    "Only the last message",
    "Only the user's first message"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Keeping every raw output defeats the point of compaction.",
    "Keep decisions, open bugs, key details and next steps, and drop redundant output.",
    "The last message alone loses the history.",
    "The first message alone loses the progress."
   ],
   "links": [
    "ctxeng",
    "cc_cli"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "4",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "How does Claude Code mostly handle a large codebase without loading it all up front?",
   "options": [
    "It loads every file at startup",
    "It refuses large repos",
    "It summarises the repo once and throws the summary away",
    "Just-in-time retrieval: it keeps lightweight references (paths) and uses tools like grep, glob and file reads to load what it needs, with CLAUDE.md loaded up front"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Loading everything up front would overflow the window.",
    "Claude Code handles large repos.",
    "A throwaway summary loses fidelity.",
    "Lightweight references plus tool-based loading, with CLAUDE.md up front, is just-in-time retrieval."
   ],
   "links": [
    "ctxeng",
    "ccbest"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "5",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A multi-hour agent keeps losing track of which subtasks are done. What is a simple, robust technique?",
   "options": [
    "Structured note-taking: the agent maintains a progress or to-do file that it updates and re-reads",
    "Raise the temperature",
    "Repeat the task description every turn",
    "Restart every hour"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "A progress or to-do file the agent updates and re-reads is simple and robust.",
    "Randomness doesn't track state.",
    "Repeating the task doesn't record what's done.",
    "Restarting loses progress."
   ],
   "links": [
    "harness",
    "pb_state"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "6",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Before sending a very large prompt, you want to know its exact size so you can trim it if needed. What should you use?",
   "options": [
    "Character count divided by 2",
    "The token counting endpoint",
    "Send it and see if it fails",
    "<code>max_tokens</code>"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Character heuristics are inaccurate.",
    "The token counting endpoint gives the exact count before you send.",
    "Trial and error wastes calls.",
    "max_tokens caps output, not input size."
   ],
   "links": [
    "tokcount"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s1",
    "label": "D5 notes §1: The context window"
   }
  },
  {
   "n": "7",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "You use extended thinking in a tool-use loop. What must you do with the thinking blocks in the assistant turn that called the tool?",
   "options": [
    "Strip them out to save tokens",
    "Summarise them",
    "Pass them back unmodified together with the <code>tool_use</code> blocks when you return the tool results",
    "Move them into the system prompt"
   ],
   "answer": [
    2
   ],
   "explain": "Thinking blocks must be preserved during tool use so the reasoning continues correctly.",
   "fb": [
    "Stripping thinking during tool use breaks the reasoning chain and can error.",
    "Summarising alters required blocks.",
    "Pass the thinking blocks back unmodified with the tool_use blocks.",
    "The system prompt isn't where thinking blocks go."
   ],
   "links": [
    "think"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "8",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A long-running agent's context fills mostly with old tool results, and you want the platform to remove stale ones automatically as it approaches a limit. Which feature fits?",
   "options": [
    "Context editing (automatic clearing of old tool results)",
    "The Batch API",
    "Citations",
    "Structured outputs"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Context editing automatically clears stale tool results near a threshold.",
    "Batch is async pricing.",
    "Citations are source attribution.",
    "Structured outputs constrain format."
   ],
   "links": [
    "ctxedit"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "9",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A RAG system retrieves 40 chunks, and the answer often ignores the most relevant one, which lands in the middle. What helps?",
   "options": [
    "Retrieve 100 chunks",
    "Shuffle the chunks randomly",
    "Raise <code>max_tokens</code>",
    "Rerank, keep fewer high-relevance chunks, and put the best ones where attention is strongest (start, or next to the question)"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "More chunks make the middle bigger.",
    "Shuffling makes placement random.",
    "Output length doesn't fix retrieval placement.",
    "Rerank, keep fewer chunks, and put the best ones where attention is strongest."
   ],
   "links": [
    "pb_long",
    "ctxeng"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s1",
    "label": "D5 notes §1: The context window"
   }
  },
  {
   "n": "10",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "In a support agent, the customer changes their delivery address on turn 12. How should the case-facts block be updated?",
   "options": [
    "Explicitly. Replace the address field (e.g. through a dedicated <code>update_case_facts</code> step or tool), keep the block verbatim, and note when the change happened.",
    "Let the next summary pick it up",
    "Append a sentence to the system prompt",
    "Don't update it"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Update the facts block explicitly and verbatim, recording when it changed.",
    "Leaving it to a summary risks drift.",
    "The system prompt isn't per-case state.",
    "Stale facts cause wrong deliveries."
   ],
   "links": [
    "ctxeng",
    "pb_state"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s2",
    "label": "D5 notes §2: Strategies for long-running agents"
   }
  },
  {
   "n": "11",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "In a multi-turn chat, you want each new turn to reuse the cached earlier conversation. Where should the cache breakpoint go?",
   "options": [
    "Only on the system prompt, never moving",
    "On the last message of the conversation each turn, so the growing prefix is cached incrementally",
    "On the first user message only",
    "Breakpoints can't be used in chats"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "A static system-only breakpoint misses the growing conversation.",
    "Moving the breakpoint to the last message caches the conversation incrementally.",
    "A breakpoint on the first message only caches very little.",
    "Breakpoints work fine in chats."
   ],
   "links": [
    "cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s3",
    "label": "D5 notes §3: Prompt caching"
   }
  },
  {
   "n": "12",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "You add <code>cache_control</code> to a 300-token system prompt and never see cache reads. What is the likely reason?",
   "options": [
    "The TTL is too short",
    "The prompt is below the model's minimum cacheable length, so it isn't cached",
    "Caching needs the Batch API",
    "You need two breakpoints"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "The TTL doesn't matter if nothing was cached.",
    "Prompts below the model's minimum cacheable length aren't cached.",
    "Caching doesn't require batches.",
    "One breakpoint is enough when the prompt is long enough."
   ],
   "links": [
    "cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s3",
    "label": "D5 notes §3: Prompt caching"
   }
  },
  {
   "n": "13",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Which changes invalidate an existing cached prefix? (Choose 2)",
   "options": [
    "Modifying a tool definition",
    "Appending a new user message after the breakpoint",
    "Editing the system prompt text",
    "Reading the <code>usage</code> field"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Tool definitions are at the very start of the prefix, so changing one invalidates everything.",
    "Appending after the breakpoint leaves the cached prefix intact.",
    "System prompt edits change the prefix.",
    "Reading usage has no effect."
   ],
   "links": [
    "cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s3",
    "label": "D5 notes §3: Prompt caching"
   }
  },
  {
   "n": "14",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "You need to cache tools, a system prompt, a large document <em>and</em> the growing conversation separately. How many breakpoints can one request use?",
   "options": [
    "1",
    "2",
    "Unlimited",
    "Up to 4"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "One breakpoint can't separate all four layers.",
    "Two isn't the limit.",
    "It isn't unlimited.",
    "Up to 4 breakpoints per request."
   ],
   "links": [
    "cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s3",
    "label": "D5 notes §3: Prompt caching"
   }
  },
  {
   "n": "15",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Why is it good practice to put static content first and dynamic content last in a prompt?",
   "options": [
    "It's alphabetical",
    "The cache matches on the exact prefix, so stable content first maximises cache hits",
    "Dynamic content is ignored otherwise",
    "It reduces output tokens"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Order isn't alphabetical.",
    "The cache matches on the exact prefix, so stable content first maximises hits.",
    "Dynamic content still gets used.",
    "Ordering doesn't affect output tokens."
   ],
   "links": [
    "cache",
    "ex_cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s3",
    "label": "D5 notes §3: Prompt caching"
   }
  }
 ],
 "href": "d5-2.html",
 "next": "d5-3.html"
};
