/* Practice data: D5 Set 1: Context Management & Reliability. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d5-1"] = {
 "id": "d5-1",
 "title": "D5 Set 1: Context Management & Reliability",
 "short": "Context Management & Reliability",
 "domain": "d5",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A 150k-token prompt contains a critical refund policy halfway through, and Claude often ignores it. What is the best fix?",
   "options": [
    "Raise <code>max_tokens</code>",
    "Move the policy to the start of the prompt (or repeat the key constraint near the question)",
    "Lower the temperature",
    "Add more documents"
   ],
   "answer": [
    1
   ],
   "explain": "Information in the middle of a long context is used less reliably (\"lost in the middle\").",
   "fb": [
    "Output length doesn't change where attention goes in the input.",
    "Facts placed at the start, or repeated near the question, are used more reliably.",
    "Temperature doesn't fix lost-in-the-middle.",
    "More documents push the policy further into the middle."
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
   "n": "2",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "In 50-turn support conversations, order numbers and agreed amounts drift because the history is repeatedly summarised. What should you do?",
   "options": [
    "Keep a structured case-facts block (IDs, amounts, decisions) that is carried verbatim and updated explicitly, outside the summarised history",
    "Summarise more often",
    "Use a smaller model",
    "Delete old turns without summarising"
   ],
   "answer": [
    0
   ],
   "explain": "Exact facts must never go through repeated summarisation.",
   "fb": [
    "A verbatim, explicitly updated facts block keeps exact values intact across long conversations.",
    "Summarising more often compounds the drift.",
    "A smaller model doesn't fix information loss.",
    "Deleting turns without keeping the facts loses them entirely."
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
   "n": "3",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A coding agent's context fills up with old, large file contents it has already used. What is the best technique?",
   "options": [
    "Restart the task from scratch",
    "Raise the temperature",
    "Use a larger <code>max_tokens</code>",
    "Clear or replace old tool results, keeping a reference (such as the file path) so the content can be fetched again if needed"
   ],
   "answer": [
    3
   ],
   "explain": "This is tool-result clearing combined with just-in-time retrieval.",
   "fb": [
    "Restarting loses all the progress.",
    "Temperature doesn't free context.",
    "max_tokens is about output.",
    "Clear stale tool results but keep paths, so the content can be fetched again just in time."
   ],
   "links": [
    "ctxedit",
    "ctxeng"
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
   "stem": "An agent works on a migration across several days and sessions. How should it keep track of progress?",
   "options": [
    "Rely on the context window",
    "Put everything into the system prompt",
    "Write structured progress notes to an external file or the memory tool, and read them back at the start of each session",
    "Re-run all prior steps each day"
   ],
   "answer": [
    2
   ],
   "explain": "External, structured memory survives across sessions.",
   "fb": [
    "The context window doesn't survive between sessions.",
    "The system prompt is static and gets bloated.",
    "A structured progress file or the memory tool persists across sessions.",
    "Re-running every step is wasteful and risky."
   ],
   "links": [
    "memtool",
    "harness",
    "pb_state"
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
   "stem": "In what order does prompt caching build its prefix?",
   "options": [
    "<code>tools</code> → <code>system</code> → <code>messages</code>",
    "<code>messages</code> → <code>system</code> → <code>tools</code>",
    "<code>system</code> → <code>messages</code> → <code>tools</code>",
    "The order doesn't matter"
   ],
   "answer": [
    0
   ],
   "explain": "A change at any point invalidates the cache for everything after it.",
   "fb": [
    "The cache prefix is built in the order tools, then system, then messages.",
    "That's reversed.",
    "Tools come before system.",
    "Order matters, because the cache matches the prefix exactly."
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
   "n": "6",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "<code>cache_read_input_tokens</code> is always 0. The code builds the tool list from a Python <code>set</code> on each request. What is the likely cause?",
   "options": [
    "Caching only works with Opus",
    "The TTL is too long",
    "The tool order changes between requests, so the prefix differs. Use a stable, deterministic order.",
    "You used too few breakpoints"
   ],
   "answer": [
    2
   ],
   "explain": "The cached prefix has to match exactly.",
   "fb": [
    "Caching works across current models.",
    "A longer TTL doesn't help if the prefix changes.",
    "Set iteration order varies, so the tool block differs on each request. Sort it deterministically.",
    "One breakpoint would hit if the prefix were stable."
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
   "n": "7",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Users send a request against the same large document about every 20 minutes, and the default cache keeps missing. What is the best fix?",
   "options": [
    "Send a dummy request every minute",
    "Use the 1-hour cache TTL for that breakpoint",
    "Remove the document",
    "Use the Batch API"
   ],
   "answer": [
    1
   ],
   "explain": "The default 5-minute TTL expires between requests. The 1-hour option costs more to write but gets hits here.",
   "fb": [
    "Keep-alive pings waste money and are fragile.",
    "The 1-hour TTL covers 20-minute gaps.",
    "Removing the document defeats the feature.",
    "Batch is for async bulk work."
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
   "n": "8",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A response's <code>usage</code> shows <code>cache_creation_input_tokens: 0</code> and <code>cache_read_input_tokens: 48000</code>. What does that mean?",
   "options": [
    "The cache failed",
    "48k tokens were written to the cache",
    "Caching is disabled",
    "48k tokens were served from the cache (a cache hit, billed at the much cheaper read rate)"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "A high read count means it worked.",
    "Writes show up in cache_creation_input_tokens.",
    "Caching is clearly active.",
    "48k tokens were served from cache at the cheaper read rate."
   ],
   "links": [
    "cache",
    "ex_cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s3",
    "label": "D5 notes §3: Prompt caching"
   }
  },
  {
   "n": "9",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Each night you need to classify 50,000 support emails, and results are needed by morning. What is the most cost-effective approach?",
   "options": [
    "The Message Batches API (about 50% cheaper, asynchronous, finishes within 24 hours), plus caching the shared prompt",
    "50,000 streaming requests",
    "Extended thinking on every request",
    "Opus with real-time calls"
   ],
   "answer": [
    0
   ],
   "explain": "The work isn't urgent and is high-volume, which suits batch processing.",
   "fb": [
    "Batches are about half price, asynchronous and done within 24 hours, which fits nightly bulk work. Caching the prompt saves more.",
    "Streaming doesn't reduce cost.",
    "Thinking adds cost.",
    "Opus in real time is the priciest option."
   ],
   "links": [
    "batch",
    "ex_batch",
    "cache"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "10",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "At peak times you see intermittent <code>529 overloaded</code> and <code>429</code> errors. What is the right handling?",
   "options": [
    "Fail immediately and show an error to the user",
    "Retry immediately in a tight loop",
    "Retry with exponential backoff and jitter, respect <code>retry-after</code>, and fall back (to another model or a queue) if retries run out",
    "Switch off the error logs"
   ],
   "answer": [
    2
   ],
   "explain": "These are transient errors, so back off and retry.",
   "fb": [
    "Failing immediately turns transient blips into outages.",
    "Tight retry loops make overload worse.",
    "Exponential backoff with jitter, respecting retry-after, plus a fallback is the standard pattern.",
    "Turning off logs hides the problem."
   ],
   "links": [
    "errors",
    "ratelimits"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "11",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Your service keeps retrying a request that returns <code>400 invalid_request_error</code>. What should change?",
   "options": [
    "Retry more times",
    "Don't retry. Log it, then fix the malformed request (e.g. the schema, roles or parameters).",
    "Switch models",
    "Add jitter"
   ],
   "answer": [
    1
   ],
   "explain": "A 400 is a client error, so retrying the same request won't help.",
   "fb": [
    "Retrying a malformed request always fails the same way.",
    "400 is a client error: log it and fix the request.",
    "Other models reject the same malformed request.",
    "Jitter helps with transient errors, not invalid ones."
   ],
   "links": [
    "errors"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "12",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Requests with a very large <code>max_tokens</code> sometimes fail with HTTP timeouts before the response arrives. What is the fix?",
   "options": [
    "Lower the quality",
    "Use the Batch API for an interactive feature",
    "Remove tools",
    "Use streaming"
   ],
   "answer": [
    3
   ],
   "explain": "Streaming keeps the connection active, and the SDKs recommend it for long outputs.",
   "fb": [
    "Lower quality isn't a fix.",
    "Batch doesn't suit interactive features.",
    "Tools aren't the cause.",
    "Streaming keeps the connection alive for long outputs."
   ],
   "links": [
    "stream",
    "errors"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "13",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A <code>charge_card</code> tool timed out, the agent retried, and the customer was charged twice. What prevents this?",
   "options": [
    "Idempotency keys, so repeating the same logical charge has no extra effect",
    "Removing retries entirely",
    "A longer timeout only",
    "Telling Claude not to retry in the prompt"
   ],
   "answer": [
    0
   ],
   "explain": "Tools with side effects must be safe to retry.",
   "fb": [
    "Idempotency keys make a repeated charge a no-op.",
    "Removing retries loses resilience against transient errors.",
    "A longer timeout reduces but doesn't remove duplicates.",
    "Prompt instructions can't guarantee transactional safety."
   ],
   "links": [
    "writingtools"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "14",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Which model-selection choices are sound? (Choose 2)",
   "options": [
    "Opus for every subagent, regardless of task",
    "Haiku for the hardest long-horizon reasoning",
    "Haiku for high-volume, simple classification or routing",
    "A stronger model (e.g. Opus) as orchestrator, with cheaper or faster models as workers on narrower tasks"
   ],
   "answer": [
    2,
    3
   ],
   "explain": "",
   "fb": [
    "Opus everywhere overspends on simple subtasks.",
    "Haiku isn't the pick for the hardest long-horizon reasoning.",
    "Haiku suits high-volume, simple classification and routing.",
    "A strong orchestrator with cheaper workers is a common, cost-effective pattern."
   ],
   "links": [
    "choosemodel",
    "models",
    "multiagent"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s6",
    "label": "D5 notes §6: Model selection for cost and latency"
   }
  },
  {
   "n": "15",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A support agent escalates to humans, who say they can't tell what has already been tried. Which handoff design fixes this?",
   "options": [
    "Forward the entire raw transcript",
    "A structured handoff: case facts, the customer's goal, actions taken with their results, the current blocker, options with a recommendation, and a confidence level",
    "A sentiment score only",
    "Ask the customer to explain the issue again"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Raw transcripts make the human do the summarising.",
    "A structured handoff lets the human act straight away.",
    "A sentiment score alone has no actionable detail.",
    "Making the customer repeat themselves is a poor experience."
   ],
   "links": [
    "ex_csagent"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s5",
    "label": "D5 notes §5: Structured human-in-the-loop handoff"
   }
  }
 ],
 "href": "d5-1.html",
 "next": "d5-2.html"
};
