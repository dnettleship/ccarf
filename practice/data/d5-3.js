/* Practice data: D5 Set 3: Production Reliability & Operations. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d5-3"] = {
 "id": "d5-3",
 "title": "D5 Set 3: Production Reliability & Operations",
 "short": "Production Reliability & Operations",
 "domain": "d5",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Your service hits rate limits at peak. In which dimensions are API rate limits typically measured?",
   "options": [
    "Requests per day, reset at midnight UTC",
    "Requests per minute, plus input and output tokens per minute",
    "Concurrent connections per key, plus total tokens processed per hour",
    "Monthly spend only, set by your usage tier"
   ],
   "answer": [
    1
   ],
   "explain": "Smooth out bursts with queues, and back off on 429s.",
   "fb": [
    "Daily request counts aren't the main dimension.",
    "Limits are measured in requests per minute plus input and output tokens per minute.",
    "Limits aren't measured in connections or hourly tokens.",
    "Tiers set spend limits too, but rate limits are per-minute requests and tokens."
   ],
   "links": [
    "ratelimits"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "2",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "During a provider-side overload, your premium feature still needs to answer. What is a sensible resilience pattern?",
   "options": [
    "Return a friendly error and ask the user to try again later",
    "Retry with backoff indefinitely until the provider recovers",
    "Switch the feature off until the provider's status page is green",
    "After bounded retries, fall back to another model or degraded mode"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "A friendly error is still no answer for a premium feature.",
    "Indefinite retries pile onto the overload and hang users.",
    "Turning the feature off is an overreaction to a temporary event.",
    "Bounded retries, then a fallback model, degraded mode or queue keeps things working."
   ],
   "links": [
    "errors",
    "models"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "3",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "How should you configure the official SDK client for a latency-sensitive endpoint?",
   "options": [
    "An explicit timeout and <code>max_retries</code> set from your latency budget",
    "The SDK defaults, which are tuned for typical interactive use",
    "A long timeout so that slow responses still complete",
    "A high <code>max_retries</code> so transient errors never reach users"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "An explicit timeout and a sensible max_retries match your latency budget.",
    "Defaults allow long timeouts and several retries, which may blow a tight latency budget.",
    "A long timeout makes users wait far beyond the budget.",
    "Many retries means long latency for the user."
   ],
   "links": [
    "errors",
    "api_overview"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "4",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A user reports a bad response from last Tuesday, and you need to investigate it with Anthropic support. What should you have logged?",
   "options": [
    "The user ID and timestamp, so you can find the conversation",
    "The full prompt and response text for every request, indefinitely",
    "Each response's <code>request-id</code>, plus your trace ID, model and usage",
    "The full request headers, so support can reproduce the call"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "A user ID and time can't identify the specific API call for support.",
    "Full text helps you, but support needs the request-id, and indefinite retention has privacy costs.",
    "The request-id plus your trace, model, stop_reason and usage lets support find the call.",
    "Request headers include your API key. Never log it."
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
   "n": "5",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "The LLM provider has an outage, and your support bot can't answer. What is the best degraded behaviour?",
   "options": [
    "Show the error details so users know it's a provider problem",
    "Answer from a library of canned responses for common questions",
    "Keep retrying in the background while the user waits",
    "Tell the user, and open a human-queue ticket with the conversation"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Error details leak internals and don't help the user.",
    "Canned answers can mislead customers when they don't fit.",
    "Retry loops during an outage hang the user.",
    "Tell the user and hand off to the human queue with context."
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
   "n": "6",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "One downstream tool fails on every call for ten minutes, and agents keep hammering it. Which pattern helps?",
   "options": [
    "A circuit breaker that pauses calls after N failures",
    "Exponential backoff on each call, applied per agent",
    "A fallback tool that returns cached results if any exist",
    "A larger timeout so slow calls have time to succeed"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "A circuit breaker stops hammering a failing dependency and fails fast with a clear message.",
    "Per-agent backoff still lets many agents keep calling a dead service.",
    "Cached results may help some reads, but agents still keep hammering the tool.",
    "The tool is failing, not slow. Longer timeouts tie up agents."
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
   "n": "7",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "An agent drafts customer refunds. Before any refund executes, what reliability layer should exist?",
   "options": [
    "A second model call that reviews each refund before it executes",
    "A monthly audit of all refunds, with clawback for errors",
    "Validation in code (limits, account checks, policy) before execution",
    "A system prompt instruction to double-check amounts before refunding"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "A reviewer model helps, but it's still probabilistic. Hard checks belong in code.",
    "A monthly audit is too late to stop a bad refund.",
    "Deterministic checks before the side effect catch bad actions.",
    "Prompt instructions aren't controls."
   ],
   "links": [
    "sdkhooks",
    "jailbreak"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "8",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "You submitted 10,000 requests in a message batch. How do you match each result to its input?",
   "options": [
    "By position; results come back in submission order",
    "By the <code>custom_id</code> you set on each request",
    "By the <code>id</code> the API assigns to each request when submitted",
    "By hashing each prompt and matching it to the result"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Batch results can come back in any order.",
    "Match results by custom_id.",
    "You set <code>custom_id</code> yourself for exactly this. Results are matched by it.",
    "Hashing is fragile and unnecessary."
   ],
   "links": [
    "batch"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  },
  {
   "n": "9",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "Some requests in a large batch didn't finish before the batch's processing window ended. What happens, and what should you do?",
   "options": [
    "They expire; resubmit them in a new batch",
    "They keep running until they finish, however long that takes",
    "They're retried automatically in the next window",
    "They fail the whole batch, so all results must be resubmitted"
   ],
   "answer": [
    0
   ],
   "explain": "Check each result's type (succeeded, errored, expired and so on) and handle it.",
   "fb": [
    "Unfinished requests expire. Check each result type and resubmit the expired ones.",
    "Batches have a bounded window.",
    "Nothing is retried automatically.",
    "Only the unfinished requests expire. The rest have results."
   ],
   "links": [
    "batch"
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
   "stem": "Monthly API spend jumped unexpectedly. Which controls help prevent and detect this? (Choose 2)",
   "options": [
    "Track usage tokens per feature and set spend alerts",
    "Switch every feature to the cheapest model by default",
    "Set <code>max_tokens</code> caps and iteration limits on agents",
    "Turn off prompt caching, which can hide real usage"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Usage tracking plus spend alerts or limits detect spikes early.",
    "Downgrading everything hurts quality and doesn't detect spikes.",
    "max_tokens and iteration caps bound the worst case.",
    "Caching reduces cost. Usage still reports cached tokens."
   ],
   "links": [
    "api_overview",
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
   "stem": "Claude sometimes passes a negative <code>quantity</code> to <code>create_order</code>. Where must this be caught?",
   "options": [
    "In the tool's description, stating that quantity must be positive",
    "In the database, with a check constraint on the column",
    "In the JSON schema, with <code>minimum: 1</code> and nothing else",
    "In the tool: validate before executing and return <code>is_error</code>"
   ],
   "answer": [
    3
   ],
   "explain": "Never trust tool inputs from the model without validation.",
   "fb": [
    "A description guides but doesn't validate.",
    "A constraint is a good backstop, but the tool should reject early with a message Claude can act on.",
    "A schema minimum helps where enforced, but the tool must still validate on the server.",
    "Validate on the server inside the tool, and return an actionable is_error."
   ],
   "links": [
    "writingtools",
    "tooldef"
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
   "stem": "How should you test an agent whose behaviour is non-deterministic?",
   "options": [
    "Fix the random seed so each scenario gives the same output",
    "Run several trials per scenario and track the success rate",
    "Set temperature to 0 and test each scenario once",
    "Replace tool calls with fixed mocks so runs are repeatable"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "The API has no seed parameter, and fixed output would hide real variance.",
    "Multiple trials per scenario, with success rate tracked over time, give a real picture.",
    "Temperature 0 doesn't make an agent fully deterministic.",
    "Mocks help unit tests, but change what you're evaluating."
   ],
   "links": [
    "evals",
    "ex_evals"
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
   "stem": "Which practices make tool calls safe to retry? (Choose 2)",
   "options": [
    "Idempotency keys passed to downstream APIs",
    "Retrying only when the error message says \"timeout\"",
    "Check-before-create, e.g. look up an existing ticket first",
    "Random jitter between retries"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Idempotency keys make retries safe.",
    "A timeout doesn't tell you whether the action happened.",
    "Check-before-create avoids duplicate records.",
    "Jitter spreads load but doesn't prevent duplicates."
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
   "stem": "A streaming response starts with HTTP 200, then an <code>overloaded_error</code> event arrives partway through. What should your client do?",
   "options": [
    "Treat it as success, since the status code was 200",
    "Show the partial text and mark it as complete",
    "Treat it like a dropped connection and do nothing",
    "Handle error events in the stream, then retry"
   ],
   "answer": [
    3
   ],
   "explain": "With streaming, errors can arrive after the 200 status.",
   "fb": [
    "A 200 at the start doesn't mean the stream completed successfully.",
    "A half answer presented as final misleads users.",
    "Ignoring it leaves the user with a half answer.",
    "Handle error events inside the stream as well as the HTTP status."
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
   "n": "15",
   "domain": "d5",
   "tag": null,
   "scenario": null,
   "stem": "A six-hour data-migration agent crashes at hour five. What design would have avoided redoing everything?",
   "options": [
    "Run it in one long session with a bigger context window",
    "Run it at lower temperature so it's less likely to fail",
    "External checkpoints of progress, so a new run can resume",
    "Split it into six one-hour agents running in parallel"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Context doesn't survive a crash.",
    "Context size doesn't survive a crash.",
    "External checkpoints let a new run resume where the last one stopped.",
    "Parallel parts may not be independent, and any one can still crash without checkpoints."
   ],
   "links": [
    "harness",
    "pb_state"
   ],
   "see": {
    "href": "domains/d5-context-reliability.html#s4",
    "label": "D5 notes §4: Reliability engineering"
   }
  }
 ],
 "href": "d5-3.html",
 "next": null
};
