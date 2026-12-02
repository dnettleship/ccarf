/* Practice data: D4 Set 1: Prompt Engineering & Structured Output. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d4-1"] = {
 "id": "d4-1",
 "title": "D4 Set 1: Prompt Engineering & Structured Output",
 "short": "Prompt Engineering & Structured Output",
 "domain": "d4",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A summarisation prompt produces output in a different format and tone on every run. What is the most effective single change?",
   "options": [
    "Set <code>temperature</code> to 1",
    "Add 3–5 diverse examples of the desired output, wrapped in <code>&lt;example&gt;</code> tags",
    "Write the instructions in capital letters",
    "Shorten the prompt"
   ],
   "answer": [
    1
   ],
   "explain": "Few-shot examples are the strongest lever for consistent format and tone.",
   "fb": [
    "Higher temperature increases variation.",
    "Diverse examples in &lt;example&gt; tags are the strongest lever for consistent format and tone.",
    "Capitals don't show Claude what the target looks like.",
    "A shorter prompt usually removes the guidance you need."
   ],
   "links": [
    "pb_examples",
    "consist"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "2",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "You need answers about an 80-page contract. Where should things go in the prompt?",
   "options": [
    "The contract at the top, the instructions and question at the end, and a request to quote the relevant clauses before answering",
    "The question first, then the contract",
    "Split the contract across several system prompts",
    "Put the question in the middle of the contract"
   ],
   "answer": [
    0
   ],
   "explain": "Long documents go at the top and the query at the end. Asking for quotes first grounds the answer.",
   "fb": [
    "Long document first, query last, and quotes before the answer improve accuracy on long inputs.",
    "A question before 80 pages gets diluted.",
    "Splitting across system prompts isn't a supported pattern and fragments the context.",
    "Burying the question in the middle is the worst placement."
   ],
   "links": [
    "pb_long",
    "halluc"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "3",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A prompt mixes instructions, a pasted contract and example outputs, and Claude sometimes treats example text as instructions. What fixes this?",
   "options": [
    "A higher <code>max_tokens</code>",
    "More capital letters",
    "Separating the sections with XML tags such as <code>&lt;instructions&gt;</code>, <code>&lt;contract&gt;</code> and <code>&lt;examples&gt;</code>",
    "Removing the examples"
   ],
   "answer": [
    2
   ],
   "explain": "XML tags clearly separate the different kinds of content.",
   "fb": [
    "Output length isn't the issue.",
    "Capitals don't separate kinds of content.",
    "XML tags clearly mark what's an instruction, what's data and what's an example.",
    "Examples are valuable. They just need clear boundaries."
   ],
   "links": [
    "pb_xml"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "4",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "\"Do not use markdown\" is often ignored. What is the better instruction?",
   "options": [
    "Repeat \"NO MARKDOWN\" three times",
    "Lower the temperature",
    "Add a markdown parser",
    "Say what to do instead, e.g. \"Write in flowing prose paragraphs,\" and write the prompt itself in prose too"
   ],
   "answer": [
    3
   ],
   "explain": "Positive instructions work better than prohibitions, and the prompt's own style influences the output.",
   "fb": [
    "Repeating a negative doesn't give a target.",
    "Temperature doesn't control formatting.",
    "Post-processing hides the problem instead of fixing the prompt.",
    "A positive instruction, with the prompt written in the same style, steers better."
   ],
   "links": [
    "pb_format"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "5",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Claude makes mistakes on multi-step quantitative reasoning. What is the most direct improvement?",
   "options": [
    "Give it room to think: enable extended thinking with a budget, or ask for step-by-step reasoning in <code>&lt;thinking&gt;</code> tags before the answer",
    "Ask for a shorter answer",
    "Raise the temperature",
    "Remove the context"
   ],
   "answer": [
    0
   ],
   "explain": "Reasoning before answering helps complex problems, at the cost of latency and tokens.",
   "fb": [
    "Room to reason, through extended thinking or step-by-step tags, improves multi-step accuracy.",
    "A shorter answer removes the reasoning space.",
    "More randomness hurts arithmetic.",
    "Removing context removes the information it needs."
   ],
   "links": [
    "think",
    "pb_think"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "6",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A nightly pipeline extracts 30 fields into a database, and the output must always parse. What should you use?",
   "options": [
    "\"Respond only in JSON\" in the prompt",
    "Markdown tables",
    "Structured outputs, or a forced tool call whose <code>input_schema</code> is the target schema",
    "Prefilling with <code>[</code>"
   ],
   "answer": [
    2
   ],
   "explain": "These are the most reliable options. A prompt instruction alone can drift.",
   "fb": [
    "A prompt-only JSON request can drift or add prose.",
    "Tables are harder to parse reliably.",
    "Structured outputs or a forced schema tool give reliable, parseable output.",
    "A [ prefill gives no schema guarantee, and prefill is being phased out on newer models."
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
   "n": "7",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "The output is valid against the schema, but sometimes the line items don't add up to <code>total</code>. What should you do?",
   "options": [
    "Accept it, since the schema passed",
    "Validate the business rules in code, then retry with the specific error fed back (\"line items sum to 412.50 but total is 421.50\"), up to N times, then escalate",
    "Remove the <code>total</code> field",
    "Raise <code>max_tokens</code>"
   ],
   "answer": [
    1
   ],
   "explain": "A schema guarantees structure, not correctness.",
   "fb": [
    "A schema guarantees shape, not correctness.",
    "Semantic checks in code plus specific feedback on retry fix business-rule errors.",
    "Dropping the field hides the problem.",
    "Output length isn't the cause."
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
   "n": "8",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Some source documents have no <code>po_number</code>, and the model invents plausible-looking ones. What is the best schema change?",
   "options": [
    "Make it required, with a regex",
    "Add more examples where the PO number is present",
    "Lower the temperature",
    "Make it nullable and instruct the model to return null when it isn't present, optionally with an evidence quote when it is"
   ],
   "answer": [
    3
   ],
   "explain": "Required fields push the model to make up values.",
   "fb": [
    "A required field forces a value, which encourages invention.",
    "More 'present' examples suggest a value always exists.",
    "Lower temperature doesn't give permission to say 'absent'.",
    "Nullable plus an explicit null instruction gives an honest 'not found'."
   ],
   "links": [
    "halluc",
    "so"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "9",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A <code>category</code> enum doesn't cover new ticket types, so the model forces them into the wrong categories. What fixes this?",
   "options": [
    "Add <code>&quot;other&quot;</code> to the enum, plus a free-text <code>category_detail</code> field",
    "Remove the enum",
    "Add 50 more enum values",
    "Use a higher temperature"
   ],
   "answer": [
    0
   ],
   "explain": "Give the model a valid way out, then review the \"other\" cases to evolve the enum.",
   "fb": [
    "'other' plus a detail field gives a valid way out, which you can review to grow the enum.",
    "Removing the enum loses consistency.",
    "Fifty values make classification harder and still miss new cases.",
    "Temperature doesn't add categories."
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
   "n": "10",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A team prefills the assistant turn with <code>{</code> to get JSON, then turns on extended thinking and the requests fail. What should they do?",
   "options": [
    "Prefill with <code>[</code> instead",
    "Use structured outputs or a tool with a schema, because prefill isn't supported with extended thinking",
    "Turn on streaming",
    "Put the <code>{</code> in the system prompt"
   ],
   "answer": [
    1
   ],
   "explain": "Prefill and extended thinking are incompatible. Get the structure from a schema-based approach instead.",
   "fb": [
    "Any prefill is incompatible with extended thinking.",
    "Schema-based structure works with thinking. Prefill doesn't.",
    "Streaming doesn't fix the incompatibility.",
    "The system prompt can't prefill the assistant turn."
   ],
   "links": [
    "pb_prefill",
    "think",
    "so"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s2",
    "label": "D4 notes §2: Structured output options"
   }
  },
  {
   "n": "11",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A documentation Q&amp;A bot confidently answers questions the docs don't cover. Which combination reduces this most?",
   "options": [
    "A higher temperature and longer answers",
    "A bigger model only",
    "Explicitly allow \"I don't know — not in the docs,\" require supporting quotes or citations, and restrict answers to the provided context",
    "Remove the docs and rely on the model's knowledge"
   ],
   "answer": [
    2
   ],
   "explain": "Give the model permission to abstain, and make it ground its answers.",
   "fb": [
    "More randomness and length mean more fabrication.",
    "Bigger models still fabricate without grounding.",
    "Permission to abstain plus quotes and a context restriction reduces hallucination.",
    "Removing the docs guarantees answers aren't grounded."
   ],
   "links": [
    "halluc",
    "cite"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s3",
    "label": "D4 notes §3: Reducing hallucination"
   }
  },
  {
   "n": "12",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "You need research → outline → draft → edit, with a human able to inspect each stage. Which approach fits?",
   "options": [
    "One giant prompt",
    "Parallel voting",
    "Routing",
    "Prompt chaining: one focused prompt per stage, with each output passed to the next"
   ],
   "answer": [
    3
   ],
   "explain": "Each step gets full attention and can be inspected.",
   "fb": [
    "A giant prompt can't be inspected step by step.",
    "Voting is for confidence, not a staged pipeline.",
    "Routing classifies inputs.",
    "Chaining gives each stage full attention and an inspection point."
   ],
   "links": [
    "pb_chain",
    "agents"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "13",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "How should you tell whether a prompt change is actually an improvement?",
   "options": [
    "Define success criteria first, then run an evaluation set graded by code, an LLM with a rubric, or humans, and compare versions",
    "Try three examples by eye",
    "Ask Claude whether the new prompt is better",
    "Ship it and wait for complaints"
   ],
   "answer": [
    0
   ],
   "explain": "Base prompt iteration on evaluations.",
   "fb": [
    "Success criteria plus a graded evaluation set measure the improvement objectively.",
    "Eyeballing three examples is anecdote.",
    "Self-assessment is biased.",
    "Waiting for complaints is too late and too noisy."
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
   "n": "14",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Which statements about output consistency are true? (Choose 2)",
   "options": [
    "<code>temperature: 0</code> guarantees identical output every time",
    "Lowering the temperature reduces variability but doesn't guarantee identical output",
    "Temperature matters more than examples for format consistency",
    "Few-shot examples combined with a schema are stronger levers for consistency than temperature"
   ],
   "answer": [
    1,
    3
   ],
   "explain": "",
   "fb": [
    "Temperature 0 reduces variation but doesn't guarantee identical output.",
    "Correct: it reduces variability without guaranteeing it.",
    "Examples matter more than temperature for format.",
    "Correct: few-shot examples plus a schema are the stronger levers."
   ],
   "links": [
    "consist"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s4",
    "label": "D4 notes §4: Determinism and consistency"
   }
  },
  {
   "n": "15",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "In Anthropic's AI Fluency \"4D\" framework, what does <strong>Discernment</strong> refer to?",
   "options": [
    "Deciding which tasks to hand to AI",
    "Writing clear prompts",
    "Critically evaluating AI outputs, processes and behaviour",
    "Taking responsibility and being transparent about AI use"
   ],
   "answer": [
    2
   ],
   "explain": "A is Delegation, B is Description, and D is Diligence.",
   "fb": [
    "Deciding what to hand to AI is Delegation.",
    "Communicating clearly is Description.",
    "Critically evaluating outputs and behaviour is Discernment.",
    "Responsibility and transparency is Diligence."
   ],
   "links": [
    "fluency"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s5",
    "label": "D4 notes §5: The 4D framework (AI Fluency)"
   }
  }
 ],
 "href": "d4-1.html",
 "next": "d4-2.html"
};
