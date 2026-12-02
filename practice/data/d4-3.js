/* Practice data: D4 Set 3: Structured Output, Schemas & Evals. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d4-3"] = {
 "id": "d4-3",
 "title": "D4 Set 3: Structured Output, Schemas & Evals",
 "short": "Structured Output, Schemas & Evals",
 "domain": "d4",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A ticket classifier sometimes outputs \"Billing issue\", \"billing\" or \"BILLING\". Downstream code expects one exact value. What is the best fix?",
   "options": [
    "Normalise the strings with regexes afterwards",
    "Use a forced tool or structured output whose <code>category</code> field is an <code>enum</code> of the exact allowed values",
    "Ask nicely for lowercase",
    "Lower the temperature"
   ],
   "answer": [
    1
   ],
   "explain": "Constrain the output to the exact set of allowed values.",
   "fb": [
    "Regex normalisation is fragile and misses variants.",
    "An enum of exact values constrains the output itself.",
    "Polite requests aren't guarantees.",
    "Temperature doesn't enforce exact strings."
   ],
   "links": [
    "so",
    "tooldef"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "2",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "You're extracting invoices, which have a variable number of line items. How should the schema represent them?",
   "options": [
    "An <code>array</code> of <code>object</code>s, each with typed fields (<code>description</code>, <code>quantity</code>, <code>unit_price</code>)",
    "One long string",
    "Fields <code>item1</code> to <code>item50</code>",
    "A separate API call per line"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "An array of typed objects handles any number of line items cleanly.",
    "One string loses structure.",
    "Numbered fields are rigid and wasteful.",
    "A call per line costs more and loses document context."
   ],
   "links": [
    "so",
    "ex_json"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "3",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Low-quality extractions should go to human review automatically. What should the schema include?",
   "options": [
    "Nothing extra",
    "A <code>notes</code> field for jokes",
    "Fewer fields",
    "Fields such as <code>confidence</code> and <code>evidence</code> (supporting quotes), which code can use to route uncertain records to review"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Without signals, code can't route uncertain records.",
    "A jokes field is noise.",
    "Fewer fields don't flag uncertainty.",
    "Confidence plus evidence quotes let code send weak records to review."
   ],
   "links": [
    "so",
    "halluc"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "4",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "An extraction still fails validation after 3 retries with error feedback. What should the pipeline do?",
   "options": [
    "Retry forever",
    "Insert it anyway",
    "Stop retrying and send the record to a dead-letter or human-review queue with the errors attached",
    "Delete the source document"
   ],
   "answer": [
    2
   ],
   "explain": "Limit retries, then escalate.",
   "fb": [
    "Unlimited retries burn money on a record that won't pass.",
    "Inserting invalid data corrupts the database.",
    "Cap retries, then send to a dead-letter or review queue with the errors.",
    "Deleting source data is destructive."
   ],
   "links": [
    "so"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "5",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Your Python service already uses Pydantic models. What is a clean way to define and enforce the output schema?",
   "options": [
    "Write the JSON Schema by hand and never validate",
    "Generate the schema from the Pydantic model for structured outputs or tool input, then validate the response against the same model",
    "Use regexes",
    "Use free text and split on commas"
   ],
   "answer": [
    1
   ],
   "explain": "One source of truth for both the schema and validation. Zod plays the same role in TypeScript.",
   "fb": [
    "A hand-written, unvalidated schema drifts from the code.",
    "Generate the schema from the model and validate with the same model: one source of truth.",
    "Regex isn't schema validation.",
    "Free text needs fragile parsing."
   ],
   "links": [
    "so",
    "ex_json"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "6",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Structured outputs guarantee schema-valid JSON. What do they <em>not</em> guarantee?",
   "options": [
    "That the JSON parses",
    "That required fields are present",
    "That the values are factually correct and consistent with the source",
    "That types match the schema"
   ],
   "answer": [
    2
   ],
   "explain": "You still need semantic checks and evaluations.",
   "fb": [
    "It does guarantee the JSON parses.",
    "It does guarantee required fields.",
    "It doesn't guarantee the values are true or match the source. You need semantic checks and evaluations.",
    "It does guarantee types."
   ],
   "links": [
    "so",
    "evals"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "7",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "The model keeps putting the shipping address into <code>billing_address</code>. What is a low-cost schema fix?",
   "options": [
    "Add clear <code>description</code>s to each field in the JSON schema (e.g. \"Address printed under 'Bill to'; not the delivery address\")",
    "Remove one of the fields",
    "Raise <code>max_tokens</code>",
    "Use a higher temperature"
   ],
   "answer": [
    0
   ],
   "explain": "Field descriptions guide the model just like tool descriptions do.",
   "fb": [
    "Field descriptions guide the model just as tool descriptions do.",
    "Dropping a needed field loses data.",
    "Output length isn't the cause.",
    "More randomness, more errors."
   ],
   "links": [
    "so",
    "tooldef"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "8",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "How should you evaluate a classifier that has exactly one correct label per input?",
   "options": [
    "An LLM judge with a 10-point rubric",
    "Gut feel",
    "User complaints",
    "Code-based grading: exact match against the labelled answers, with accuracy and a confusion matrix"
   ],
   "answer": [
    3
   ],
   "explain": "When there's an exact right answer, use code-based grading. It's fast and objective.",
   "fb": [
    "An LLM judge adds cost and noise when an exact right answer exists.",
    "Gut feel isn't measurement.",
    "Complaints are a lagging, biased signal.",
    "Exact-match grading in code is fast, objective and cheap."
   ],
   "links": [
    "evals",
    "ex_evals"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s4",
    "label": "D4 notes §4: Determinism and consistency"
   }
  },
  {
   "n": "9",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "You use an LLM-as-judge to grade open-ended summaries. What makes it trustworthy?",
   "options": [
    "A clear, specific rubric, ideally with reasoning before the score, checked against a sample of human-graded examples",
    "Asking it \"is this good?\"",
    "Using the same prompt that generated the summary",
    "Grading at a high temperature"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "A specific rubric, reasoning before the score, and calibration against human grades make a judge trustworthy.",
    "'Is this good?' is vague and inconsistent.",
    "Reusing the generator prompt biases the judge.",
    "A high temperature makes grading noisy."
   ],
   "links": [
    "evals",
    "ex_evals"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s4",
    "label": "D4 notes §4: Determinism and consistency"
   }
  },
  {
   "n": "10",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "What makes a good evaluation dataset?",
   "options": [
    "Only the five examples you used while writing the prompt",
    "Only easy cases",
    "A representative sample of real inputs, plus deliberate edge cases (missing fields, odd formats, adversarial inputs)",
    "Synthetic data that never resembles production"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "The examples you developed against overfit and hide failures.",
    "Easy cases inflate scores.",
    "A representative sample plus deliberate edge cases reflect what production will throw at it.",
    "Unrealistic data doesn't predict production."
   ],
   "links": [
    "evals"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s4",
    "label": "D4 notes §4: Determinism and consistency"
   }
  },
  {
   "n": "11",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A teammate \"improves\" the extraction prompt, and a field that used to work silently breaks. What process prevents this?",
   "options": [
    "Peer review by eye only",
    "Run the evaluation suite automatically on every prompt change (like CI tests) and block changes that regress",
    "Freeze the prompt forever",
    "Use a bigger model"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Eyeball review misses silent regressions.",
    "Automatic evaluations on every change catch regressions before they ship.",
    "Freezing the prompt blocks improvements.",
    "Model size doesn't stop prompt regressions."
   ],
   "links": [
    "evals",
    "ex_evals"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s4",
    "label": "D4 notes §4: Determinism and consistency"
   }
  },
  {
   "n": "12",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "How do you measure how consistent a prompt is, not just whether it's accurate?",
   "options": [
    "Run each test case once",
    "Read one output",
    "Count tokens",
    "Run each test case several times and measure how much the outputs vary or how often each passes"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "One run per case hides variance.",
    "One output is anecdote.",
    "Token counts don't measure consistency.",
    "Repeated runs per case show variance and pass rate."
   ],
   "links": [
    "consist",
    "evals"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s4",
    "label": "D4 notes §4: Determinism and consistency"
   }
  },
  {
   "n": "13",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Which statements about using a forced tool call for extraction are true? (Choose 2)",
   "options": [
    "The structured result is read from the <code>tool_use</code> block's <code>input</code>",
    "Claude will also write a natural-language explanation before the tool call",
    "You don't have to execute any real function. The \"tool\" can exist only to carry the schema.",
    "It works only with Haiku"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Correct: the structured result is in tool_use.input.",
    "Forced tool choice suppresses any preamble text.",
    "Correct: the tool can exist purely to carry the schema.",
    "It works across models."
   ],
   "links": [
    "tooldef",
    "ex_json"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "14",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Can you run schema-based (tool-use) extraction through the Message Batches API for a large, non-urgent backfill?",
   "options": [
    "No. Batches only support plain text.",
    "Yes. Batched requests support the same Messages API features, including tools, at lower cost.",
    "Only with streaming",
    "Only with extended thinking turned off"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Batches support the regular Messages API features, including tools.",
    "Batches handle tool-use requests at about half the price, asynchronously.",
    "Streaming isn't how batches work.",
    "Thinking isn't a requirement or blocker here."
   ],
   "links": [
    "batch",
    "ex_batch"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "15",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Documents arrive as invoices, receipts or contracts, each needing a different schema. What is a neat single-call design?",
   "options": [
    "Three separate prompts, run every document through all three",
    "One giant schema containing every possible field",
    "Define one extraction tool per document type and set <code>tool_choice: {&quot;type&quot;:&quot;any&quot;}</code>, so Claude classifies the document by choosing the right tool and fills its schema",
    "Ask Claude to output YAML"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Running every document through three prompts triples the cost.",
    "A giant union schema invites fields filled from the wrong document type.",
    "One tool per type plus 'any' lets Claude classify by choosing the right schema.",
    "YAML loses schema guarantees."
   ],
   "links": [
    "tooldef",
    "ex_json"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  }
 ],
 "href": "d4-3.html",
 "next": "d5-1.html"
};
