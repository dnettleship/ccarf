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
    "Only requests per day",
    "Requests per minute, plus input and output tokens per minute",
    "Characters per second",
    "There are no rate limits"
   ],
   "answer": [
    1
   ],
   "explain": "Smooth out bursts with queues, and back off on 429s.",
   "fb": [
    "Daily request counts aren't the main dimension.",
    "Limits are measured in requests per minute plus input and output tokens per minute.",
    "Characters aren't a limit unit.",
    "Rate limits definitely exist, and they rise with usage tier."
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
    "Return HTTP 500 to users",
    "Retry forever",
    "Disable the feature permanently",
    "After bounded retries, fall back to an alternative model or degraded mode, and queue anything that can wait"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Raw 500s are poor resilience.",
    "Infinite retries pile onto the overload.",
    "Permanent disablement overreacts to a temporary event.",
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
    "Set an explicit request timeout and a sensible <code>max_retries</code>, based on your latency budget",
    "Leave everything at defaults and hope",
    "Set the timeout to 24 hours",
    "Set <code>max_retries</code> to 1000"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "An explicit timeout and a sensible max_retries match your latency budget.",
    "Defaults may not fit a latency-sensitive path.",
    "A 24-hour timeout makes users wait forever.",
    "1000 retries means effectively infinite latency."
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
    "Nothing",
    "Only the user ID",
    "The <code>request-id</code> from each API response, along with your own trace ID, the model, <code>stop_reason</code> and usage",
    "The full API key"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Without logs you can't investigate.",
    "A user id alone can't locate the request.",
    "The request-id plus your trace, model, stop_reason and usage lets support find the call.",
    "Never log API keys."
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
    "Show a stack trace",
    "Pretend to answer with canned guesses",
    "Loop retries until it recovers",
    "Tell the user, and create a ticket in the human queue with the conversation so far"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Stack traces leak internals and don't help the user.",
    "Canned guesses mislead customers.",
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
    "A circuit breaker: after N failures, stop calling the tool for a cool-down period and return a clear \"temporarily unavailable\" error",
    "More parallel calls",
    "Remove error handling",
    "Use a bigger model"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "A circuit breaker stops hammering a failing dependency and fails fast with a clear message.",
    "More calls make the outage worse.",
    "Removing error handling hides failures.",
    "Model choice doesn't fix a downstream outage."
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
    "None. Trust the model.",
    "A post-hoc monthly audit only",
    "Output validation and guardrails in code (amount limits, account checks, policy rules) before the side effect happens",
    "A prompt asking for honesty"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Trusting the model blindly invites costly mistakes.",
    "A monthly audit is too late to stop a bad refund.",
    "Deterministic checks before the side effect catch bad actions.",
    "Honesty prompts aren't controls."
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
    "By position, since results always come back in order",
    "By the <code>custom_id</code> you set on each request, because results aren't guaranteed to be in order",
    "By timestamp",
    "By the response length"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Batch results can come back in any order.",
    "Match results by custom_id.",
    "Timestamps don't identify requests.",
    "Length is meaningless as an id."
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
    "They expire. Resubmit those requests in a new batch.",
    "They run forever",
    "They're silently dropped with no status",
    "They're billed twice"
   ],
   "answer": [
    0
   ],
   "explain": "Check each result's type (succeeded, errored, expired and so on) and handle it.",
   "fb": [
    "Unfinished requests expire. Check each result type and resubmit the expired ones.",
    "Batches have a bounded window.",
    "Each result has an explicit status.",
    "Expired requests aren't billed twice."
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
    "Track the <code>usage</code> tokens per feature and set spend alerts or limits",
    "Remove all logging",
    "Set appropriate <code>max_tokens</code> caps and iteration limits on agents",
    "Always use the largest model"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Usage tracking plus spend alerts or limits detect spikes early.",
    "Removing logs makes cost blind.",
    "max_tokens and iteration caps bound the worst case.",
    "The largest model everywhere drives cost up."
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
    "Only in the prompt",
    "Nowhere. The database will cope.",
    "In the system prompt in capital letters",
    "In the tool itself: validate the inputs on the server side before executing, and return an actionable <code>is_error</code> if they're invalid"
   ],
   "answer": [
    3
   ],
   "explain": "Never trust tool inputs from the model without validation.",
   "fb": [
    "Prompts don't validate inputs.",
    "Databases may accept bad values silently.",
    "Capital letters still aren't validation.",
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
    "Run each scenario once and ship",
    "An evaluation suite run with multiple trials per scenario, tracking success rate (and variance) over time",
    "Test only in production",
    "Make it deterministic by turning off tools"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Single runs hide flakiness.",
    "Multiple trials per scenario, with success rate tracked over time, give a real picture.",
    "Production-only testing exposes users to failures.",
    "Removing tools changes what you're testing."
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
    "Retrying side-effecting calls blindly without checks",
    "Check-before-create (e.g. look for an existing ticket with the same external reference before creating a new one)",
    "Random delays only"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Idempotency keys make retries safe.",
    "Blind retries cause duplicates.",
    "Check-before-create avoids duplicate records.",
    "Random delays don't prevent duplicates."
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
    "Assume success because the status was 200",
    "Display half an answer as final",
    "Crash",
    "Handle error events in the stream as well as the HTTP status, and retry or recover appropriately"
   ],
   "answer": [
    3
   ],
   "explain": "With streaming, errors can arrive after the 200 status.",
   "fb": [
    "A 200 at the start doesn't mean the stream completed successfully.",
    "A half answer presented as final misleads users.",
    "Crashing is poor handling.",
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
    "Nothing can help",
    "A bigger context window",
    "External checkpoints of progress and state (a progress file or database, completed-item markers) so a new run can resume where it stopped",
    "Running it at temperature 0"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Checkpointing state makes recovery possible.",
    "Context size doesn't survive a crash.",
    "External checkpoints let a new run resume where the last one stopped.",
    "Temperature has nothing to do with crash recovery."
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
