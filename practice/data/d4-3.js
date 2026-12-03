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
    "Normalise the strings in code with lowercase and a mapping table",
    "A forced tool or structured output with an enum of allowed values",
    "List the allowed values in the prompt and say \"use exactly one\"",
    "Set temperature to 0 so the label is written the same way each time"
   ],
   "answer": [
    1
   ],
   "explain": "Constrain the output to the exact set of allowed values.",
   "fb": [
    "Normalising after the fact is fragile and misses new variants.",
    "An enum of exact values constrains the output itself.",
    "Listing values helps, but a prompt isn't a guarantee.",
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
    "An array of objects with typed fields",
    "A string with one line item per line",
    "Fields <code>item_1</code> to <code>item_50</code>, each nullable",
    "A map from description to quantity"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "An array of typed objects handles any number of line items cleanly.",
    "A string loses structure and needs fragile parsing.",
    "Numbered fields are rigid, wasteful, and fail at 51 items.",
    "A map loses unit prices and breaks when two lines share a description."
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
    "A free-text <code>notes</code> field for any comments the model has",
    "Strict types on every field so bad values fail validation",
    "A <code>status</code> field the model sets to \"ok\" when it's finished",
    "<code>confidence</code> and <code>evidence</code> fields that code uses for routing"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Free-text notes are hard for code to route on.",
    "Strict types catch malformed values, not plausible but uncertain ones.",
    "A finished flag doesn't say how reliable the extraction is.",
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
    "Keep retrying with a more detailed error message each time until it passes",
    "Insert the best attempt and flag it in a log for later review",
    "Send the record to a dead-letter or review queue with the errors",
    "Switch to a larger model and restart the retries from zero"
   ],
   "answer": [
    2
   ],
   "explain": "Limit retries, then escalate.",
   "fb": [
    "Unlimited retries burn money on a record that won't pass.",
    "Inserting invalid data corrupts the database, even if logged.",
    "Cap retries, then send to a dead-letter or review queue with the errors.",
    "Escalating models once can be reasonable, but you still need a cap and a review queue."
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
    "Write the JSON Schema by hand to match the model and keep both updated",
    "Generate the schema from the Pydantic model, then validate with it",
    "Describe the model's fields in the prompt and parse the response with <code>json.loads</code>",
    "Use structured outputs and skip validation, since the schema is enforced"
   ],
   "answer": [
    1
   ],
   "explain": "One source of truth for both the schema and validation. Zod plays the same role in TypeScript.",
   "fb": [
    "A hand-written schema drifts from the code.",
    "Generate the schema from the model and validate with the same model: one source of truth.",
    "A prompt description and plain parsing don't enforce or validate the schema.",
    "Structured outputs enforce shape, but validating with the model also catches constraints the schema can't express."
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
    "That values match the source",
    "That enum values are respected"
   ],
   "answer": [
    2
   ],
   "explain": "You still need semantic checks and evaluations.",
   "fb": [
    "It does guarantee the JSON parses.",
    "It does guarantee required fields.",
    "It doesn't guarantee the values are true or match the source. You need semantic checks and evaluations.",
    "It does enforce enum values."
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
    "Add descriptions to each field, e.g. \"the address under Bill to\"",
    "Rename the fields to <code>addr_1</code> and <code>addr_2</code> and map them in code",
    "Add a validator that rejects responses where the two addresses match",
    "Reorder the schema so <code>billing_address</code> comes before <code>shipping_address</code>"
   ],
   "answer": [
    0
   ],
   "explain": "Field descriptions guide the model just like tool descriptions do.",
   "fb": [
    "Field descriptions guide the model just as tool descriptions do.",
    "Vaguer names make the confusion worse.",
    "Billing and shipping addresses are often legitimately the same.",
    "Field order isn't what tells the model which address is which."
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
    "An LLM judge that scores each label against a short rubric with examples",
    "A reviewer who reads a sample of 50 outputs each week",
    "Track how often users correct the label in production",
    "Exact match in code against labelled answers, with accuracy"
   ],
   "answer": [
    3
   ],
   "explain": "When there's an exact right answer, use code-based grading. It's fast and objective.",
   "fb": [
    "An LLM judge adds cost and noise when an exact right answer exists.",
    "A weekly sample is slow and doesn't give an accuracy figure.",
    "Corrections are a lagging, biased signal.",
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
    "A specific rubric, reasoning before the score, checked against human grades",
    "A larger judge model than the one that wrote the summaries",
    "The same prompt that generated the summary, so it knows the task",
    "A 1–10 score with a high temperature to cover more viewpoints"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "A specific rubric, reasoning before the score, and calibration against human grades make a judge trustworthy.",
    "A bigger judge helps a little, but without a rubric and calibration you can't trust its scores.",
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
    "The examples you used while writing the prompt, since they're well understood",
    "A set of clear, typical cases so scores are stable between runs",
    "Real inputs plus deliberate edge cases and adversarial ones",
    "Synthetic examples generated by Claude to cover every field"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "The examples you developed against overfit and hide failures.",
    "Typical cases alone inflate scores and miss the failures.",
    "A representative sample plus deliberate edge cases reflect what production will throw at it.",
    "Synthetic data can help but must be checked against real inputs. On its own it may not predict production."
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
    "Require a second engineer to review and approve every prompt change",
    "Run the eval suite on every prompt change and block regressions",
    "Keep each prompt version in git so changes can be rolled back",
    "Ask Claude to review the new prompt for possible regressions"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Review by eye misses silent regressions.",
    "Automatic evaluations on every change catch regressions before they ship.",
    "Version control helps you roll back, but doesn't detect the break.",
    "Claude reviewing the prompt text can't measure behaviour."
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
    "Run each case once on several different models",
    "Measure accuracy on a larger set of test cases",
    "Compare token counts between repeated runs of the same test case",
    "Run each case several times and measure how outputs vary"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Different models measure model differences, not this prompt's consistency.",
    "A larger set still runs each case once, so it hides variance.",
    "Token counts don't show whether answers differ.",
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
    "The result is read from the <code>tool_use</code> block's <code>input</code>",
    "Claude writes a short explanation before the tool call",
    "No real function needs to run; the tool can just carry the schema",
    "You must return a <code>tool_result</code> before reading the data"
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
    "For extraction you can just read the input. You only return a result if the conversation continues."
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
    "No, batches only accept plain text prompts and responses",
    "Yes, batches support tools, at lower cost",
    "Only if each batch request uses the same tool definition",
    "Only if you poll each request with streaming enabled"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Batches support the regular Messages API features, including tools.",
    "Batches handle tool-use requests at about half the price, asynchronously.",
    "Each batched request is independent and can define its own tools.",
    "Streaming isn't how batches work."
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
    "Run each document through all three extraction prompts and keep the best",
    "One schema containing every field, with a <code>document_type</code> field",
    "One tool per document type, with <code>tool_choice: any</code>",
    "A first call to classify the type, then a second call to extract"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Running all three triples the cost.",
    "A giant union schema invites fields filled from the wrong document type.",
    "One tool per type plus 'any' lets Claude classify by choosing the right schema.",
    "Two calls works, but it isn't a single call. Choosing among typed tools does both at once."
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
