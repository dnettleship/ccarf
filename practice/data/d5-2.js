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
    "Little, as long as the total stays under the model's context window limit",
    "Recall and focus degrade as context grows, and cost and latency rise",
    "The model reads the context in order, so later content is always ignored",
    "Large prompts can't be cached, so every request is billed at full price"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Fitting in the window isn't the same as being used well. Recall and focus degrade.",
    "Context rot is real: curate the smallest high-signal set of tokens.",
    "Later content isn't ignored. The issue is diluted attention across everything.",
    "Large prompts cache fine."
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
    "The rulebook, because explicit rules are predictable and auditable",
    "The one-liner, because Claude generalises better without constraints",
    "Clear principles, specific enough to steer but flexible, in sections",
    "The rulebook, rewritten as numbered rules in capitals for emphasis"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Brittle rulebooks break on cases nobody anticipated.",
    "A one-liner gives too little guidance.",
    "The 'right altitude' is specific enough to steer and flexible enough to generalise.",
    "Formatting doesn't fix brittleness, and capitals can make Claude overreact."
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
    "The last 20 turns verbatim, with everything older dropped",
    "Decisions, open bugs, key details and next steps",
    "A list of every file that was read or edited in the session",
    "The user's original request and the latest message only"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "A recent window loses older decisions that still matter.",
    "Keep decisions, open bugs, key details and next steps, and drop redundant output.",
    "A file list without decisions or next steps loses the why.",
    "Those two messages lose all the progress in between."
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
    "It indexes the repo into embeddings at startup and retrieves by similarity",
    "It loads the files listed in CLAUDE.md and ignores the rest",
    "It summarises each directory once, then works from the summaries",
    "Just-in-time: it keeps paths and uses grep, glob and reads as needed"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Claude Code doesn't build an embedding index. It searches with tools.",
    "CLAUDE.md is loaded, but Claude can read any file it needs.",
    "Summaries lose fidelity. Claude reads the actual files when needed.",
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
    "A progress or to-do file that the agent updates and re-reads",
    "A longer system prompt listing every subtask in the plan",
    "Repeat the full task description at the start of every turn",
    "Restart the agent every hour with a summary of the last run"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "A progress or to-do file the agent updates and re-reads is simple and robust.",
    "A static list doesn't record which subtasks are done.",
    "Repeating the task doesn't record what's done.",
    "Restarting loses context, and summaries drift."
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
    "Character count divided by 4",
    "The token counting endpoint",
    "A local tokenizer such as tiktoken",
    "The <code>usage</code> field of a dry-run request"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "A rough heuristic, not an exact count.",
    "The token counting endpoint gives the exact count before you send.",
    "tiktoken is OpenAI's tokenizer and won't match Claude's counts.",
    "There's no dry-run mode. You'd pay for the request."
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
    "Strip them out, since they're only needed for display",
    "Replace them with a short summary of the reasoning",
    "Pass them back unmodified with the <code>tool_use</code> blocks",
    "Keep only the last thinking block and drop the rest"
   ],
   "answer": [
    2
   ],
   "explain": "Thinking blocks must be preserved during tool use so the reasoning continues correctly.",
   "fb": [
    "Stripping thinking during tool use breaks the reasoning chain and can error.",
    "Summarising alters required blocks.",
    "Pass the thinking blocks back unmodified with the tool_use blocks.",
    "The thinking blocks in the turn that called the tool must be passed back intact."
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
    "Context editing (clearing old tool results)",
    "Automatic prompt caching of tool results",
    "The memory tool, which moves results to files",
    "Server-side compaction of the whole history"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Context editing automatically clears stale tool results near a threshold.",
    "Caching makes repeated prefixes cheaper. It doesn't remove anything.",
    "The memory tool stores what the agent chooses to save. It doesn't clear stale results itself.",
    "Compaction summarises everything. Context editing targets stale tool results."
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
    "Retrieve more chunks so the relevant ones appear more than once",
    "Order the chunks by document date, newest first",
    "Ask Claude to read every chunk carefully before answering",
    "Rerank, keep fewer chunks, and put the best near the question"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "More chunks make the middle bigger.",
    "Recency doesn't put the most relevant chunk where attention is strongest.",
    "Instructions don't fix where attention falls in a long context.",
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
    "Explicitly: replace the field verbatim and note when it changed",
    "Leave it; the next history summary will pick up the new address",
    "Append the new address to the block, keeping the old one too",
    "Ask the customer to confirm the address again at checkout"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Update the facts block explicitly and verbatim, recording when it changed.",
    "Leaving it to a summary risks drift.",
    "Two addresses in the block makes it ambiguous which is current.",
    "Confirming is fine, but the facts block still needs updating."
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
    "On the system prompt only, so the cached prefix stays stable between turns",
    "On the last message each turn, so the prefix is cached incrementally",
    "On the first user message, which never changes as the chat grows",
    "On every message, so any part of the history can be reused"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "A system-only breakpoint misses the growing conversation.",
    "Moving the breakpoint to the last message caches the conversation incrementally.",
    "A breakpoint on the first message caches very little.",
    "There's a limit of 4 breakpoints, and you only need the last one to move."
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
    "The default 5-minute TTL expires before the next request",
    "It's below the model's minimum cacheable length",
    "<code>cache_control</code> must go on the user message instead",
    "System prompts are cached only when tools are present"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "The TTL doesn't matter if nothing was cached.",
    "Prompts below the model's minimum cacheable length aren't cached.",
    "System prompts can carry cache_control.",
    "Tools aren't required for caching."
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
    "Appending a user message after the breakpoint",
    "Editing the system prompt text",
    "Changing <code>max_tokens</code> for the request"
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
    "max_tokens isn't part of the cached prefix."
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
    "Up to 8",
    "Up to 4"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "One breakpoint can't separate all four layers.",
    "Two isn't the limit.",
    "The limit is 4, not 8.",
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
    "Claude weighs the end of a prompt more heavily, so dynamic data belongs there",
    "The cache matches on the exact prefix, so stable content first gets hits",
    "Dynamic content at the start is ignored by the model",
    "It keeps the number of output tokens lower"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Placement can matter for long documents, but static-first ordering is about caching.",
    "The cache matches on the exact prefix, so stable content first maximises hits.",
    "Dynamic content is used wherever it sits.",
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
