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
    "Set temperature to 0 so each run produces exactly the same format and tone",
    "Add 3–5 diverse examples of the desired output in <code>&lt;example&gt;</code> tags",
    "Describe the format and tone in more detail, in a bulleted list",
    "Ask Claude to repeat the format rules back before it summarises"
   ],
   "answer": [
    1
   ],
   "explain": "Few-shot examples are the strongest lever for consistent format and tone.",
   "fb": [
    "Lower temperature reduces variation but doesn't show Claude what the target looks like.",
    "Diverse examples in &lt;example&gt; tags are the strongest lever for consistent format and tone.",
    "More description helps, but showing examples is the stronger lever for format and tone.",
    "Restating rules costs tokens and doesn't show the target."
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
    "Contract at the top, question last, and ask for relevant quotes first",
    "Question first so Claude knows what to look for while it reads, then the contract",
    "Contract in the system prompt and the question in the user turn",
    "Split the contract into five chunks and ask the question of each"
   ],
   "answer": [
    0
   ],
   "explain": "Long documents go at the top and the query at the end. Asking for quotes first grounds the answer.",
   "fb": [
    "Long document first, query last, and quotes before the answer improve accuracy on long inputs.",
    "Putting the question after the long document works better than before it.",
    "Where the contract sits matters less than document first, query last, and quotes before the answer.",
    "Chunking loses clauses that refer to other sections, and you then have to merge five answers."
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
    "Put the examples after the contract so they're further from the instructions",
    "Start each instruction with \"INSTRUCTION:\" in capitals",
    "Wrap sections in XML tags: <code>&lt;instructions&gt;</code>, <code>&lt;contract&gt;</code>, <code>&lt;examples&gt;</code>",
    "Remove the examples and describe the expected output in words"
   ],
   "answer": [
    2
   ],
   "explain": "XML tags clearly separate the different kinds of content.",
   "fb": [
    "Reordering doesn't mark what each part is.",
    "Labelling instructions doesn't mark where the examples begin and end.",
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
    "Move \"Do not use markdown\" to the end of the prompt and repeat it in capitals",
    "Add \"Markdown will break the display\" to explain the rule",
    "Strip markdown from the output in code after each response",
    "\"Write in flowing prose paragraphs\", with the prompt in prose too"
   ],
   "answer": [
    3
   ],
   "explain": "Positive instructions work better than prohibitions, and the prompt's own style influences the output.",
   "fb": [
    "Repeating a negative doesn't give a target.",
    "Explaining why helps, but a positive instruction is still the bigger win.",
    "Post-processing hides the problem and can mangle lists or code.",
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
    "Give it room to think: extended thinking or step-by-step reasoning",
    "Ask for just the final number, so it doesn't get distracted",
    "Use a calculator tool for every number in the problem",
    "Split the problem across several calls and add up the results in code"
   ],
   "answer": [
    0
   ],
   "explain": "Reasoning before answering helps complex problems, at the cost of latency and tokens.",
   "fb": [
    "Room to reason, through extended thinking or step-by-step tags, improves multi-step accuracy.",
    "Removing reasoning space makes multi-step problems worse.",
    "A calculator helps with arithmetic, but the errors here are in the multi-step reasoning.",
    "Splitting can help, but you'd have to design the steps yourself. Room to reason is the direct fix."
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
    "A detailed prompt instruction to return only JSON, with the schema",
    "JSON mode via a prefilled <code>{</code>, with the full schema pasted into the system prompt",
    "Structured outputs, or a forced tool whose <code>input_schema</code> is the schema",
    "Low temperature with three example outputs that match the schema"
   ],
   "answer": [
    2
   ],
   "explain": "These are the most reliable options. A prompt instruction alone can drift.",
   "fb": [
    "A prompt-only JSON request can drift or add prose.",
    "Prefill gives no schema guarantee, and prefill is being phased out on newer models.",
    "Structured outputs or a forced schema tool give reliable, parseable output.",
    "Examples and low temperature help, but don't guarantee the output parses."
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
    "Accept it, since valid output against the schema is the guarantee",
    "Check the totals in code and retry with the specific error, then escalate",
    "Add a schema constraint so that <code>total</code> must always equal the sum of the line items",
    "Drop <code>total</code> from the schema and calculate it in code instead"
   ],
   "answer": [
    1
   ],
   "explain": "A schema guarantees structure, not correctness.",
   "fb": [
    "A schema guarantees shape, not correctness.",
    "Semantic checks in code plus specific feedback on retry fix business-rule errors.",
    "JSON Schema can't express a sum constraint across fields.",
    "Calculating it yourself hides whether the source's stated total matches the lines, which may matter."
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
    "Keep it required and add a regex so it must match the PO format",
    "Add more examples where the PO number is present and extracted",
    "Add \"never invent a PO number\" to the system prompt in capitals",
    "Make it nullable and tell the model to return null when absent"
   ],
   "answer": [
    3
   ],
   "explain": "Required fields push the model to make up values.",
   "fb": [
    "A required field forces a value, which encourages invention.",
    "More 'present' examples suggest a value always exists.",
    "A prohibition helps a little, but a required field still pushes the model to fill it.",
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
    "Add <code>\"other\"</code> to the enum plus a free-text <code>category_detail</code> field",
    "Replace the enum with a free-text field so any category is allowed",
    "Add every ticket type you can think of to the enum, as a long list",
    "Add a confidence score and drop tickets below 0.7 from processing"
   ],
   "answer": [
    0
   ],
   "explain": "Give the model a valid way out, then review the \"other\" cases to evolve the enum.",
   "fb": [
    "'other' plus a detail field gives a valid way out, which you can review to grow the enum.",
    "Free text loses consistency and makes reporting hard.",
    "A very long enum makes classification harder and still misses new cases.",
    "Dropping low-confidence tickets loses them, and the enum still has no valid way out."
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
    "Prefill with <code>[</code> instead, which thinking does support",
    "Use structured outputs or a schema tool instead of prefill",
    "Keep the prefill and send the thinking in a separate request",
    "Move the <code>{</code> to the end of the user message instead"
   ],
   "answer": [
    1
   ],
   "explain": "Prefill and extended thinking are incompatible. Get the structure from a schema-based approach instead.",
   "fb": [
    "Any prefill is incompatible with extended thinking.",
    "Schema-based structure works with thinking. Prefill doesn't.",
    "Splitting thinking from the answer loses the reasoning and still relies on unsupported prefill.",
    "Text at the end of the user message isn't a prefill and doesn't guarantee JSON."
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
    "Switch to a larger model, which is better at knowing when it lacks information",
    "Lower the temperature to 0 so the bot sticks to the docs it's given",
    "Allow \"not in the docs\", require quotes, and restrict to the context",
    "Retrieve more documents per question so coverage is always complete"
   ],
   "answer": [
    2
   ],
   "explain": "Give the model permission to abstain, and make it ground its answers.",
   "fb": [
    "Bigger models still fabricate without grounding and permission to abstain.",
    "Low temperature doesn't give permission to say \"I don't know\".",
    "Permission to abstain plus quotes and a context restriction reduces hallucination.",
    "More retrieval helps coverage but doesn't stop answers when nothing relevant exists."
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
    "One detailed prompt that does all four stages in order and labels each one",
    "Four parallel calls, one per stage, merged at the end",
    "A router that sends each request to the stage it needs",
    "A chain of focused prompts, each output feeding the next"
   ],
   "answer": [
    3
   ],
   "explain": "Each step gets full attention and can be inspected.",
   "fb": [
    "One prompt can't be inspected stage by stage.",
    "The stages depend on each other, so they can't run in parallel.",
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
    "Define success criteria, then compare versions on a graded eval set",
    "Compare the two prompts side by side on a few typical inputs",
    "Ask Claude which version of the prompt it thinks is clearer",
    "Roll it out to 10% of users and compare complaint rates with the old version"
   ],
   "answer": [
    0
   ],
   "explain": "Base prompt iteration on evaluations.",
   "fb": [
    "Success criteria plus a graded evaluation set measure the improvement objectively.",
    "A few examples by eye is anecdote.",
    "Self-assessment is biased.",
    "Complaints are slow and noisy, and users bear the risk."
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
    "Lower temperature reduces variability but doesn't guarantee it",
    "Temperature matters more than examples for format consistency",
    "Examples plus a schema are stronger levers than temperature"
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
    "Communicating clearly with AI systems",
    "Critically evaluating AI outputs and behaviour",
    "Being responsible and transparent about AI use"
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
