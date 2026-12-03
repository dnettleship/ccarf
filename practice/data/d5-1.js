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
    "Mark the policy as <code>IMPORTANT</code> in capitals where it currently sits",
    "Move the policy to the start, or repeat it near the question",
    "Split the documents across two requests so each prompt is shorter",
    "Ask Claude to read the whole prompt carefully before it answers"
   ],
   "answer": [
    1
   ],
   "explain": "Information in the middle of a long context is used less reliably (\"lost in the middle\").",
   "fb": [
    "Emphasis helps a little, but doesn't fix the policy's position in the middle.",
    "Facts placed at the start, or repeated near the question, are used more reliably.",
    "Splitting may separate the policy from the documents it applies to.",
    "A general instruction doesn't change where attention goes."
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
    "Keep a case-facts block (IDs, amounts) outside the summarised history",
    "Summarise more often, so each summary covers fewer turns",
    "Ask the summariser to preserve all numbers exactly as written",
    "Drop turns older than 20 without summarising, to avoid paraphrase"
   ],
   "answer": [
    0
   ],
   "explain": "Exact facts must never go through repeated summarisation.",
   "fb": [
    "A verbatim, explicitly updated facts block keeps exact values intact across long conversations.",
    "Summarising more often compounds the drift.",
    "Telling the summariser helps, but repeated summarisation still loses or alters values over time.",
    "Dropping old turns without keeping the facts loses them entirely."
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
    "Run <code>/compact</code> after every file read to summarise its contents",
    "Start a fresh session for each file the agent needs to work on",
    "Ask the agent to read only the first 200 lines of each file",
    "Clear old tool results, keeping file paths so they can be re-read"
   ],
   "answer": [
    3
   ],
   "explain": "This is tool-result clearing combined with just-in-time retrieval.",
   "fb": [
    "Compacting after every read is heavy-handed and summarises detail the agent may need.",
    "Fresh sessions lose the task context.",
    "Partial reads miss code the agent needs.",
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
    "Resume the same session each day so the full context carries over",
    "Update the system prompt each evening with the day's progress",
    "Write progress notes to a file or the memory tool and read them back",
    "Keep a git log of each step and have the agent re-run any it's unsure of"
   ],
   "answer": [
    2
   ],
   "explain": "External, structured memory survives across sessions.",
   "fb": [
    "One session across days eventually fills up and gets compacted, losing detail.",
    "Editing the system prompt by hand is manual, static and grows without bound.",
    "A structured progress file or the memory tool persists across sessions.",
    "Git history helps, but re-running steps is wasteful and risky. Explicit progress notes are clearer."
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
    "<code>system</code> → <code>tools</code> → <code>messages</code>",
    "<code>system</code> → <code>messages</code> → <code>tools</code>"
   ],
   "answer": [
    0
   ],
   "explain": "A change at any point invalidates the cache for everything after it.",
   "fb": [
    "The cache prefix is built in the order tools, then system, then messages.",
    "That's reversed.",
    "Tools come before system.",
    "Tools come first, and messages last."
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
    "Caching needs at least two breakpoints",
    "The cache TTL expires between requests",
    "The tool order changes between requests",
    "Tool definitions can't be cached at all"
   ],
   "answer": [
    2
   ],
   "explain": "The cached prefix has to match exactly.",
   "fb": [
    "One breakpoint would hit if the prefix were stable.",
    "Even rapid requests would miss, because the prefix differs.",
    "Set iteration order varies, so the tool block differs on each request. Sort it deterministically.",
    "Tools are the first part of the cached prefix."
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
    "Send a keep-alive request every few minutes to refresh it",
    "Use the 1-hour cache TTL for that breakpoint",
    "Add a second breakpoint after the document",
    "Move the document from the system prompt to the user turn"
   ],
   "answer": [
    1
   ],
   "explain": "The default 5-minute TTL expires between requests. The 1-hour option costs more to write but gets hits here.",
   "fb": [
    "Keep-alive pings cost money on every ping and are fragile.",
    "The 1-hour TTL covers 20-minute gaps.",
    "More breakpoints don't extend the TTL.",
    "Where it sits doesn't change the 5-minute expiry."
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
    "The cache failed and the full prompt was billed",
    "48k tokens were written to the cache",
    "The cache was hit for all 48k tokens",
    "48k tokens were cached for the 1-hour TTL"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "A high read count means it worked.",
    "Writes show up in cache_creation_input_tokens.",
    "Caching is clearly active.",
    "A write would show in <code>cache_creation_input_tokens</code>."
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
    "The Message Batches API, plus caching the shared prompt",
    "Streaming requests, so each finishes faster and uses less compute",
    "Parallel real-time calls with Haiku and a high concurrency limit",
    "A single long-context call that classifies all the emails at once"
   ],
   "answer": [
    0
   ],
   "explain": "The work isn't urgent and is high-volume, which suits batch processing.",
   "fb": [
    "Batches are about half price, asynchronous and done within 24 hours, which fits nightly bulk work. Caching the prompt saves more.",
    "Streaming doesn't reduce cost.",
    "Haiku is cheap, but real-time calls cost twice the batch rate.",
    "50,000 emails won't fit in one call, and outputs would be hard to map back."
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
    "Fail fast and show a clear error, so users can try again later",
    "Retry immediately up to 10 times, since the errors are transient",
    "Exponential backoff with jitter, respect <code>retry-after</code>, then fall back",
    "Retry once after a fixed 30-second delay, then fail the request"
   ],
   "answer": [
    2
   ],
   "explain": "These are transient errors, so back off and retry.",
   "fb": [
    "Failing fast turns transient blips into outages.",
    "Immediate retries make overload worse.",
    "Exponential backoff with jitter, respecting retry-after, plus a fallback is the standard pattern.",
    "A single fixed delay ignores retry-after and gives up too soon."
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
    "Retry with exponential backoff, in case it was transient",
    "Don't retry; log it and fix the malformed request",
    "Retry once on a different model, then give up",
    "Add jitter so retries don't all arrive at once"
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
    "Raise the client's HTTP timeout to 30 minutes",
    "Lower max_tokens and ask for a shorter answer",
    "Move the feature to the Message Batches API",
    "Use streaming"
   ],
   "answer": [
    3
   ],
   "explain": "Streaming keeps the connection active, and the SDKs recommend it for long outputs.",
   "fb": [
    "A longer timeout can work, but intermediaries may still drop an idle connection. Streaming keeps it active.",
    "That changes the feature instead of fixing the transport.",
    "Batch doesn't suit an interactive feature.",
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
    "Idempotency keys, so a repeated charge has no extra effect",
    "Disable retries for <code>charge_card</code> and report any timeout as failed",
    "Raise the tool's timeout to 60 seconds so it rarely times out",
    "Tell Claude in the tool description never to retry a charge"
   ],
   "answer": [
    0
   ],
   "explain": "Tools with side effects must be safe to retry.",
   "fb": [
    "Idempotency keys make a repeated charge a no-op.",
    "Reporting a timeout as failed is wrong if the charge went through, and loses resilience.",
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
    "Opus for every subagent, to keep quality consistent",
    "Haiku for the hardest long-horizon reasoning tasks",
    "Haiku for high-volume classification or routing",
    "A strong orchestrator with cheaper, faster workers"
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
    "Forward the full transcript, with tool calls included",
    "A summary paragraph written in the agent's own words",
    "Facts, goal, actions and results, blocker, recommendation",
    "A ticket with the category and the customer's sentiment"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Raw transcripts make the human do the summarising.",
    "A free-text summary tends to drop what was tried and the exact facts.",
    "A sentiment score alone has no actionable detail.",
    "Category and sentiment don't say what was tried."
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
