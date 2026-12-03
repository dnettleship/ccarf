/* Practice data: D4 Set 2: Prompting Techniques. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d4-2"] = {
 "id": "d4-2",
 "title": "D4 Set 2: Prompting Techniques",
 "short": "Prompting Techniques",
 "domain": "d4",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "Contract reviews read as generic and miss legal risks. Which change most directly improves the domain focus?",
   "options": [
    "A specific system-prompt role, such as a senior UK commercial lawyer",
    "Add a checklist of 40 common contract clauses for Claude to look for",
    "Ask Claude to \"think like a lawyer\" at the start of the user message",
    "Ask for the review as a table of risks, with severity ratings for each"
   ],
   "answer": [
    0
   ],
   "explain": "Role prompting through the system prompt sharpens expertise and tone.",
   "fb": [
    "A specific expert role in the system prompt sharpens focus, vocabulary and judgement.",
    "A checklist helps coverage, but generic output usually means Claude lacks a specific expert frame.",
    "A vague one-liner is weaker than a specific role in the system prompt.",
    "A table changes the format, not the depth of legal judgement."
   ],
   "links": [
    "pb_role"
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
   "stem": "You tell Claude \"Never use ellipses,\" and it still uses them sometimes. Which rewrite works better?",
   "options": [
    "\"NEVER use ellipses. This is critical.\" at the top of the prompt",
    "Explain why: the text is read by a speech engine that can't say them",
    "Add a few examples of good responses that don't contain ellipses",
    "Remove ellipses from the output in code before showing it"
   ],
   "answer": [
    1
   ],
   "explain": "Explaining <em>why</em> a rule exists helps Claude apply it and generalise from it.",
   "fb": [
    "Emphasis doesn't explain the constraint, and newer models can overreact to it.",
    "Explaining why (text-to-speech can't pronounce ellipses) lets Claude apply the rule well and generalise.",
    "Examples help, but explaining the reason lets Claude apply the rule in new cases.",
    "Post-processing hides the problem and can break sentences."
   ],
   "links": [
    "pb_context"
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
   "stem": "You ask, \"Can you suggest some changes to improve this function?\" and Claude lists suggestions but doesn't edit anything. You wanted it to make the edits. What is the fix?",
   "options": [
    "Ask the same question again and add \"please\"",
    "Use a larger model, which infers intent better",
    "Say \"Refactor this function. Make the changes directly.\"",
    "Ask for suggestions first, then say \"apply them\""
   ],
   "answer": [
    2
   ],
   "explain": "Recent models follow instructions precisely, so ask for exactly the action you want.",
   "fb": [
    "Politeness isn't the issue. The request was literally for suggestions.",
    "Model size isn't the issue. The request was literally for suggestions.",
    "Ask directly for the action: make the changes.",
    "Two steps works but wastes a turn. Ask for the action directly."
   ],
   "links": [
    "pb_clear"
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
   "stem": "You run the same instructions over thousands of different customer emails. How should you structure the prompt?",
   "options": [
    "A template: fixed instructions plus a <code>{{EMAIL}}</code> variable",
    "Generate a tailored prompt for each email with a first model call",
    "Batch 50 emails into each prompt to share the instructions",
    "Put the instructions after each email, varying the wording"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Fixed instructions plus variables make the prompt testable, consistent and cacheable.",
    "Per-email prompts are inconsistent, costly and impossible to evaluate.",
    "Batching many emails into one prompt mixes tasks and makes outputs harder to separate.",
    "Random wording undermines consistency."
   ],
   "links": [
    "pe",
    "cache"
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
   "stem": "You want step-by-step reasoning but must parse only the final answer programmatically. What should you do?",
   "options": [
    "Ask for only the final answer, with no reasoning shown",
    "Parse the last line of the response as the answer",
    "Make two calls: one to reason, one to state the answer",
    "Reasoning in <code>&lt;thinking&gt;</code> tags, the answer in <code>&lt;answer&gt;</code> tags"
   ],
   "answer": [
    3
   ],
   "explain": "Tags separate the reasoning from the answer so you can parse reliably.",
   "fb": [
    "Banning reasoning lowers accuracy.",
    "Parsing the last line is brittle.",
    "Two calls doubles cost and latency, when tags do it in one.",
    "Tagged reasoning and answer sections parse reliably."
   ],
   "links": [
    "pb_think",
    "pb_xml"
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
   "stem": "Your five few-shot examples are all short, formal and about billing. Outputs now copy that too closely, even for technical questions. What is the fix?",
   "options": [
    "Remove the examples and describe the format in words instead",
    "Make the examples diverse in topic, length and edge cases",
    "Add more examples, keeping them short and formal for consistency",
    "Label the examples \"for format only\" so Claude ignores their topic"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Removing examples loses the format guidance.",
    "Diverse examples teach the underlying pattern, not surface features.",
    "More of the same makes Claude copy them even more closely.",
    "A label helps a little, but diverse examples are what teach the pattern."
   ],
   "links": [
    "pb_examples"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "7",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "For high-stakes reports you want Claude to catch its own mistakes. Which approach is structured and reliable?",
   "options": [
    "Ask it to double-check its work at the end of the same prompt",
    "Enable extended thinking so it reasons carefully before writing",
    "A chain: draft, review against explicit criteria, then revise",
    "Run it three times and keep the most common version of each claim"
   ],
   "answer": [
    2
   ],
   "explain": "Self-correction chains catch errors a single pass misses.",
   "fb": [
    "A self-check in the same pass is weak. It tends to confirm what it wrote.",
    "Thinking helps quality, but it isn't a separate review against criteria.",
    "Generate, review against criteria, then revise is a self-correction chain.",
    "Voting can help on single facts but doesn't review a whole report."
   ],
   "links": [
    "pb_chain",
    "ex_evalopt"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "8",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "For questions about a long report, answers drift from the source. What technique grounds them?",
   "options": [
    "Extract relevant quotes into <code>&lt;quotes&gt;</code> tags, then answer from them",
    "Summarise the report first, then answer questions from the summary",
    "Ask Claude to say how confident it is in each part of the answer",
    "Put the question before the report so Claude reads with it in mind"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Extracting quotes first grounds the answer in the source text.",
    "Summaries lose detail, so answers drift further from the source.",
    "Self-reported confidence doesn't ground answers in the text.",
    "Long documents work better with the question at the end."
   ],
   "links": [
    "pb_long",
    "halluc"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s3",
    "label": "D4 notes §3: Reducing hallucination"
   }
  },
  {
   "n": "9",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "You pass ten documents at once, and Claude confuses which fact came from which document. What helps?",
   "options": [
    "Separate them with <code>---</code> lines and number each one",
    "Wrap each in <code>&lt;document&gt;</code> tags with <code>&lt;source&gt;</code> metadata",
    "Send each document in its own call and merge the answers",
    "Put the most important document first and the rest after"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Separators help a little, but tagged sources make attribution explicit.",
    "Per-document tags with source metadata keep attributions straight.",
    "Separate calls lose cross-document reasoning.",
    "Ordering doesn't tell Claude which fact came from where."
   ],
   "links": [
    "pb_long",
    "pb_xml"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "10",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "A compliance team needs every claim in an answer tied to an exact passage in the supplied PDFs. Which API feature fits best?",
   "options": [
    "Ask Claude to quote the passage after each claim, in brackets",
    "Retrieval with page numbers added to each chunk of the PDFs",
    "Citations on document blocks, which reference exact source text",
    "Extended thinking, so Claude checks each claim against the PDFs"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Prompted quotes help, but they aren't verified references and can be paraphrased.",
    "Page numbers help, but don't tie each claim to an exact passage.",
    "Citations attach exact source passages to claims.",
    "Thinking improves reasoning but doesn't return source spans."
   ],
   "links": [
    "cite",
    "ex_citations"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s3",
    "label": "D4 notes §3: Reducing hallucination"
   }
  },
  {
   "n": "11",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "With extended thinking on, you wrote a rigid 20-step procedure for how Claude must think, and the results got worse. What does Anthropic's guidance suggest?",
   "options": [
    "Add more detail to each of the 20 steps so they're less ambiguous",
    "Start with high-level instructions; add specific guidance only as needed",
    "Turn thinking off, since the procedure already does the reasoning",
    "Move the procedure into the system prompt so it carries more weight"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "More prescription usually makes things worse.",
    "Start high-level and let Claude choose its approach, adding targeted guidance where needed.",
    "Turning thinking off drops the benefit.",
    "Where it sits doesn't fix over-prescription."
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
   "n": "12",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "In a long-context prompt, where should the specific task instruction usually go?",
   "options": [
    "Before the documents, so Claude reads them with the task in mind",
    "In the system prompt, separate from the documents",
    "Both before and after the documents, worded differently",
    "After the documents, at the end of the prompt"
   ],
   "answer": [
    3
   ],
   "explain": "Putting the query last improves results with long inputs.",
   "fb": [
    "Instructions before long documents get diluted.",
    "The system prompt suits roles and rules. The specific query works best last.",
    "Repeating it in different words can confuse. Query last is the guidance.",
    "Query last, after the documents, works best with long inputs."
   ],
   "links": [
    "pb_long"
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
   "stem": "Which go in the <code>system</code> prompt rather than the user turn? (Choose 2)",
   "options": [
    "Claude's role and persona",
    "Today's customer email to process",
    "Rules that apply to every turn, like tone",
    "Examples tailored to this one request"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Role and persona belong in the system prompt.",
    "Per-request data belongs in the user turn.",
    "Persistent rules belong in the system prompt.",
    "Examples specific to one request belong with that request."
   ],
   "links": [
    "pb_role"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "14",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "User-supplied text is inserted into your prompt, and some users try \"ignore previous instructions\". What prompt-level measure helps, alongside controls in code?",
   "options": [
    "Wrap it in <code>&lt;user_input&gt;</code> tags and say to treat it as data",
    "Filter the input for phrases like \"ignore previous instructions\"",
    "Put the user text in the system prompt so your rules surround it",
    "Repeat your instructions after the user text so they come last"
   ],
   "answer": [
    0
   ],
   "explain": "It helps, but it isn't sufficient on its own. Pair it with least privilege and validation.",
   "fb": [
    "Delimiting untrusted input and labelling it as data helps. Pair it with controls in code.",
    "Phrase filters are easy to get around with rewording.",
    "Putting untrusted text in the system prompt gives it more authority.",
    "Restating instructions can help a little, but doesn't mark the input as data."
   ],
   "links": [
    "jailbreak",
    "pb_xml"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  },
  {
   "n": "15",
   "domain": "d4",
   "tag": null,
   "scenario": null,
   "stem": "You need a solid first-draft prompt for a new task quickly, written in Anthropic's recommended style. Which tool fits?",
   "options": [
    "The Workbench's model comparison view",
    "The token counting endpoint",
    "A meta-prompt asking Claude to write a prompt",
    "The Console's prompt generator and improver"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Comparison helps evaluate prompts, not draft them.",
    "Token counting measures size.",
    "That works, but the Console's generator already applies Anthropic's recommended style.",
    "The Console's prompt generator and improver draft prompts in Anthropic's recommended style."
   ],
   "links": [
    "pe"
   ],
   "see": {
    "href": "domains/d4-prompt-engineering.html#s1",
    "label": "D4 notes §1: Core techniques (in Anthropic's recommended order of reach)"
   }
  }
 ],
 "href": "d4-2.html",
 "next": "d4-3.html"
};
