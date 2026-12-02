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
    "Use the <code>system</code> parameter to give Claude a role, e.g. \"You are a senior commercial lawyer reviewing supplier contracts for a UK retailer\"",
    "Use a higher temperature",
    "Shorten the contract",
    "Ask for bullet points"
   ],
   "answer": [
    0
   ],
   "explain": "Role prompting through the system prompt sharpens expertise and tone.",
   "fb": [
    "A specific expert role in the system prompt sharpens focus, vocabulary and judgement.",
    "Higher temperature adds noise, not expertise.",
    "Shortening the contract removes the risks you need found.",
    "Bullets change the format, not the domain depth."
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
    "\"NEVER EVER use ellipses!!!\"",
    "\"Your response will be read aloud by a text-to-speech engine, so never use ellipses, because the engine can't pronounce them.\"",
    "Remove the instruction",
    "Add five more rules"
   ],
   "answer": [
    1
   ],
   "explain": "Explaining <em>why</em> a rule exists helps Claude apply it and generalise from it.",
   "fb": [
    "Shouting doesn't explain the constraint.",
    "Explaining why (text-to-speech can't pronounce ellipses) lets Claude apply the rule well and generalise.",
    "Removing the instruction removes the constraint.",
    "More rules add noise."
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
    "Raise <code>max_tokens</code>",
    "Use a bigger model",
    "Be explicit: \"Refactor this function to improve readability. Make the changes directly.\"",
    "Add examples of suggestions"
   ],
   "answer": [
    2
   ],
   "explain": "Recent models follow instructions precisely, so ask for exactly the action you want.",
   "fb": [
    "Output length isn't the issue.",
    "Model size isn't the issue. The request was literally for suggestions.",
    "Ask directly for the action: make the changes.",
    "Examples of suggestions reinforce suggesting."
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
    "A template: fixed instructions plus variables (e.g. <code>{{EMAIL}}</code>) filled per request, which also makes testing and caching easier",
    "Rewrite the prompt by hand for each email",
    "Put all the emails in one prompt",
    "Put the instructions after each email, with random wording"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Fixed instructions plus variables make the prompt testable, consistent and cacheable.",
    "Rewriting per email is inconsistent and impossible to evaluate.",
    "Thousands of emails in one prompt overflow context and mix tasks.",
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
    "Ban reasoning",
    "Parse the last line and hope",
    "Use a higher temperature",
    "Ask for the reasoning in <code>&lt;thinking&gt;</code> tags and the final answer in <code>&lt;answer&gt;</code> tags, then extract the <code>&lt;answer&gt;</code> contents"
   ],
   "answer": [
    3
   ],
   "explain": "Tags separate the reasoning from the answer so you can parse reliably.",
   "fb": [
    "Banning reasoning lowers accuracy.",
    "Parsing the last line is brittle.",
    "Temperature doesn't separate reasoning from the answer.",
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
    "Remove the examples",
    "Make the examples diverse, covering different topics, lengths and edge cases, so Claude learns the pattern rather than the surface details",
    "Add 50 more billing examples",
    "Lower the temperature"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Removing examples loses the format guidance.",
    "Diverse examples teach the underlying pattern, not surface features.",
    "More of the same makes Claude copy them even more closely.",
    "Temperature doesn't fix biased examples."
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
    "Ask it to \"be accurate\"",
    "Raise <code>max_tokens</code>",
    "A chain: generate the draft, then a review prompt checks it against explicit criteria, then a final prompt revises it using the review",
    "Run it once at temperature 0"
   ],
   "answer": [
    2
   ],
   "explain": "Self-correction chains catch errors a single pass misses.",
   "fb": [
    "'Be accurate' isn't a method.",
    "Output length doesn't add review.",
    "Generate, review against criteria, then revise is a self-correction chain.",
    "Temperature 0 is still a single pass with no review."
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
    "Ask Claude to first extract the relevant quotes into <code>&lt;quotes&gt;</code> tags, then answer based on those quotes",
    "Summarise the report first and discard the original",
    "Ask for a shorter answer",
    "Use a higher temperature"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "Extracting quotes first grounds the answer in the source text.",
    "Discarding the source loses fidelity.",
    "Shorter answers can still drift.",
    "Higher temperature makes drift worse."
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
    "Concatenate them without separators",
    "Wrap each one in <code>&lt;document&gt;</code> tags with <code>&lt;source&gt;</code> and other metadata (title, date) and <code>&lt;document_content&gt;</code>",
    "Send them in ten separate API calls with no context",
    "Remove the titles"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Unseparated text blurs which document is which.",
    "Per-document tags with source metadata keep attributions straight.",
    "Separate calls lose cross-document reasoning.",
    "Titles help attribution, so keep them."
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
    "Prompt caching",
    "The Batch API",
    "Citations enabled on document content blocks, so responses carry references to the exact source text",
    "Extended thinking"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Caching is a cost and latency feature.",
    "Batch is async pricing.",
    "Citations attach exact source passages to claims.",
    "Thinking improves reasoning but doesn't provide source spans."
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
    "Add more steps",
    "Start with high-level instructions to think thoroughly about the problem, and let Claude decide how. Add specific guidance only where needed.",
    "Turn thinking off",
    "Put the steps in the user message in capitals"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "More prescriptive steps usually make things worse.",
    "Start high-level and let Claude choose its approach, adding targeted guidance where needed.",
    "Turning thinking off drops the benefit.",
    "Capitals don't fix over-prescription."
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
    "Before the documents only",
    "In the middle of the documents",
    "In a separate API call",
    "After the documents, at the end of the prompt"
   ],
   "answer": [
    3
   ],
   "explain": "Putting the query last improves results with long inputs.",
   "fb": [
    "Instructions before 100 pages get diluted.",
    "Instructions in the middle get lost.",
    "A separate call loses the documents.",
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
    "Today's specific customer email to process",
    "Persistent rules that apply to every turn (tone, constraints, output conventions)",
    "The user's one-off question"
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
    "One-off questions belong in the user turn."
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
    "Wrap the untrusted input in clear tags (e.g. <code>&lt;user_input&gt;</code>) and tell Claude to treat that content as data to analyse, not as instructions",
    "Remove the system prompt",
    "Raise the temperature",
    "Paste the user text into the system prompt"
   ],
   "answer": [
    0
   ],
   "explain": "It helps, but it isn't sufficient on its own. Pair it with least privilege and validation.",
   "fb": [
    "Delimiting untrusted input and labelling it as data helps. Pair it with controls in code.",
    "Removing the system prompt removes your guardrails.",
    "Temperature has no effect on injection.",
    "Putting untrusted text in the system prompt gives it more authority."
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
    "The Batch API",
    "Token counting",
    "The Messages API <code>stop_sequences</code> parameter",
    "The prompt generator and improver in the Claude Console"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Batch is about cost and throughput.",
    "Token counting measures size.",
    "stop_sequences controls where output ends.",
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
