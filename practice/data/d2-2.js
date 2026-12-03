/* Practice data: D2 Set 2: Tool Design in Depth. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d2-2"] = {
 "id": "d2-2",
 "title": "D2 Set 2: Tool Design in Depth",
 "short": "Tool Design in Depth",
 "domain": "d2",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "An agent is connected to both Jira and Asana, and each exposes a tool called <code>search</code>. Claude mixes them up. What is the best fix?",
   "options": [
    "Namespace the names by service, e.g. <code>jira_search_issues</code>, with explicit descriptions",
    "Expose only one service's <code>search</code> per session, chosen from the user's first message",
    "Merge them into one <code>search</code> tool with a <code>service</code> parameter set to jira or asana",
    "Add a system prompt rule that Jira holds engineering work and Asana holds marketing"
   ],
   "answer": [
    0
   ],
   "explain": "Clear, namespaced names reduce confusion between similar tools.",
   "fb": [
    "Namespacing by service plus explicit descriptions removes the ambiguity between similar tools.",
    "Guessing a service up front loses functionality when a user needs both.",
    "A merged tool can work, but a vague <code>service</code> parameter moves the ambiguity rather than removing it. Distinct, namespaced tools are clearer.",
    "A distant prompt rule helps less than names and descriptions at the point of selection."
   ],
   "links": [
    "writingtools"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "2",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A tool has a parameter named <code>user</code>, and Claude sometimes passes names, sometimes emails and sometimes IDs. What is the best fix?",
   "options": [
    "Accept any of the three and resolve it to an ID inside the tool by guessing",
    "Split it into three optional parameters: <code>user_name</code>, <code>user_email</code>, <code>user_id</code>",
    "Rename it <code>user_id</code>, document the format, and constrain it with a pattern",
    "Add an example call to the system prompt showing a user passed by email"
   ],
   "answer": [
    2
   ],
   "explain": "Unambiguous names, documented formats and schema constraints prevent bad inputs.",
   "fb": [
    "Guessing propagates bad data, for example when two users share a name.",
    "Three optional parameters invite calls with none or several, and the tool still has to resolve ambiguity.",
    "An unambiguous name, a documented format and a pattern constraint stop inconsistent inputs.",
    "One example in a distant prompt is weaker than a clear name, format and constraint on the parameter itself."
   ],
   "links": [
    "tooldef",
    "writingtools"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "3",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Sometimes the agent needs just IDs from a tool, and sometimes full details. What design helps?",
   "options": [
    "Always return full details, and let the agent ignore the fields it doesn't need",
    "Add a <code>response_format</code> parameter (<code>concise</code> or <code>detailed</code>)",
    "Offer two tools, <code>get_item</code> and <code>get_item_full</code>, with the same description",
    "Always return IDs, and have the agent call a details tool when it needs more"
   ],
   "answer": [
    1
   ],
   "explain": "Letting the agent choose verbosity saves context when full detail isn't needed.",
   "fb": [
    "Always returning everything wastes context.",
    "A response_format control lets the agent ask for exactly the detail it needs.",
    "Two tools with the same description confuse selection. One parameter is simpler.",
    "IDs only means an extra call every time details matter."
   ],
   "links": [
    "writingtools"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "4",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "To book a meeting, an agent must call <code>list_users</code>, <code>list_events</code> and <code>create_event</code>, which takes many steps and fills its context. What is a better design?",
   "options": [
    "Add a <code>find_free_slot</code> tool so the agent can skip calling <code>list_events</code>",
    "Return smaller pages from <code>list_users</code> and <code>list_events</code> to save context",
    "Add a planning step that lists the calls before the agent makes them",
    "One <code>schedule_meeting</code> tool that finds availability and books in one call"
   ],
   "answer": [
    3
   ],
   "explain": "Build tools around tasks the agent actually performs, not thin wrappers over API endpoints.",
   "fb": [
    "Another thin tool still leaves several steps.",
    "Smaller pages may mean more calls, not fewer.",
    "Planning doesn't reduce the number of calls or the context they use.",
    "Task-shaped tools match how agents work and save calls and context."
   ],
   "links": [
    "writingtools",
    "advtools"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "5",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A search tool truncates results at 50 items. How should it say so?",
   "options": [
    "Append \"Showing 50 of 1,240. Narrow the query or request the next page.\"",
    "Return the 50 items with no note, since the cap is in the tool description",
    "Return <code>is_error: true</code> so Claude knows the results are incomplete",
    "Return a random sample of 50, so the results represent the full set"
   ],
   "answer": [
    0
   ],
   "explain": "Tell the agent how to get what it needs.",
   "fb": [
    "Saying how much was cut, and how to narrow or page, guides the next call.",
    "A cap in the description is easy to forget. Without a note, Claude assumes it has everything.",
    "Truncation is normal, not an error. An error suggests the call failed.",
    "A random sample is misleading and can't be paged through."
   ],
   "links": [
    "writingtools"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "6",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A date parameter is rejected, and the tool returns a 40-line Python traceback. What is better?",
   "options": [
    "Return the full traceback, since it shows exactly where parsing failed",
    "Return <code>is_error: true</code> saying \"start_date must be YYYY-MM-DD; got 13/11/2026\"",
    "Return an empty result, so Claude assumes nothing matched and moves on",
    "Parse the date as best you can (here, 13 November) and continue the booking"
   ],
   "answer": [
    1
   ],
   "explain": "Clear, specific errors let Claude correct the call itself.",
   "fb": [
    "Tracebacks are noisy and don't say how to fix the call.",
    "A specific, actionable is_error lets Claude correct its input.",
    "An empty result hides the problem.",
    "Guessing a date format can book the wrong date (is 01/02 January or February?)."
   ],
   "links": [
    "writingtools",
    "tooldef"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s3",
    "label": "D2 notes §3: Tool errors"
   }
  },
  {
   "n": "7",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "How should you systematically improve a set of tools?",
   "options": [
    "Review each tool's description with the team and agree a style guide",
    "Track how often each tool is called and remove the least-used ones",
    "Run realistic eval tasks, measure accuracy, read transcripts, then refine",
    "Write unit tests that check each tool returns valid output for valid input"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "A style guide helps consistency but doesn't reveal how the agent actually fails.",
    "Low use may mean the description is bad, not that the tool is useless.",
    "Realistic evaluations plus transcript review show exactly where tools confuse the agent.",
    "Unit tests check the tool, not whether the agent chooses and calls it correctly."
   ],
   "links": [
    "writingtools",
    "evals"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "8",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Tool inputs must always match the schema exactly, for example an integer quantity that can never be a string. What helps most, where supported?",
   "options": [
    "Strict tool use (<code>strict: true</code>), plus validation in your tool",
    "Lower the temperature to 0 so the model's output is consistent",
    "Describe the parameter as \"quantity (integer, not a string)\"",
    "Coerce whatever arrives to an integer inside the tool, without errors"
   ],
   "answer": [
    0
   ],
   "explain": "Constrain the input where the platform supports it, and still validate on the server side.",
   "fb": [
    "Strict tool use constrains inputs to the schema where supported. Keep validating on the server.",
    "Temperature can't guarantee types.",
    "A clearer description helps but doesn't guarantee the type.",
    "Silent coercion hides bad input. \"two\" or \"2.5\" becomes something unintended."
   ],
   "links": [
    "so",
    "tooldef"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "9",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Two tools must never run in the same turn, because the second depends on the first's result. What setting helps?",
   "options": [
    "<code>tool_choice: {\"type\": \"none\"}</code> for the second request",
    "Extended thinking, so Claude plans the order of calls",
    "Mark the second tool as dependent in its description",
    "<code>disable_parallel_tool_use: true</code>"
   ],
   "answer": [
    3
   ],
   "explain": "This limits Claude to at most one tool call per response.",
   "fb": [
    "none blocks all tools, including the first.",
    "Thinking may help Claude plan, but it doesn't stop parallel calls.",
    "A description can't enforce sequencing. The setting can.",
    "disable_parallel_tool_use limits each response to at most one tool call."
   ],
   "links": [
    "tooldef"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s2",
    "label": "D2 notes §2: `tool_choice`"
   }
  },
  {
   "n": "10",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A <code>render_chart</code> tool produces a PNG that Claude should look at. How should you return it?",
   "options": [
    "As a base64 string in a text block, with a note that it's a PNG",
    "As an image content block inside the <code>tool_result</code>",
    "As a URL to the image, so Claude can fetch it with a tool",
    "As a separate user message with the image, after the <code>tool_result</code>"
   ],
   "answer": [
    1
   ],
   "explain": "A <code>tool_result</code> can contain image blocks, so Claude can actually see the image.",
   "fb": [
    "A base64 string in a text block is just text. Claude can't see the image.",
    "Image blocks inside tool_result let Claude actually see the chart.",
    "Claude can't open a URL unless it has a fetch tool, and even then it's an extra round trip. Return the image directly.",
    "Sending the image outside the result splits it from the tool call that produced it."
   ],
   "links": [
    "tooldef"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s4",
    "label": "D2 notes §4: Client tools vs server tools"
   }
  },
  {
   "n": "11",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "You enable Anthropic's bash tool. Who actually runs the commands?",
   "options": [
    "Anthropic's servers, in a sandbox attached to your account",
    "Nobody; Claude simulates the output from what it knows",
    "Your application, in an environment you control (ideally sandboxed)",
    "Anthropic's code execution container, shared across requests"
   ],
   "answer": [
    2
   ],
   "explain": "Anthropic-defined client tools (bash, text editor, computer use) have built-in schemas, but you execute them.",
   "fb": [
    "Anthropic doesn't run client tools such as bash.",
    "The calls are real and the commands really run.",
    "Your app executes them, ideally in a sandbox.",
    "The code execution tool is a separate server tool. bash is a client tool you run."
   ],
   "links": [
    "bashtool",
    "toolov"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s4",
    "label": "D2 notes §4: Client tools vs server tools"
   }
  },
  {
   "n": "12",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "You enable the memory tool for a long-running agent. Where is the memory stored?",
   "options": [
    "Client-side: your app implements the storage behind the tool",
    "On Anthropic's servers, for as long as the API key is active",
    "In a managed vector database attached to your workspace",
    "In the prompt cache, which keeps it for up to an hour"
   ],
   "answer": [
    0
   ],
   "explain": "You control where memories live and how long they're kept.",
   "fb": [
    "The memory tool is client-side: your code implements the file-like storage it calls.",
    "Anthropic doesn't store memory-tool contents for you.",
    "The memory tool is file-like operations your code implements. There's no managed database.",
    "The prompt cache is a temporary performance feature, not memory."
   ],
   "links": [
    "memtool",
    "ex_memory"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s4",
    "label": "D2 notes §4: Client tools vs server tools"
   }
  },
  {
   "n": "13",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "What should tools with side effects, such as deleting records or sending email, have? (Choose 2)",
   "options": [
    "Least-privilege credentials scoped to what the tool needs",
    "One shared service account, so permissions are managed in one place",
    "Confirmation or approval for destructive or external actions",
    "Automatic retries on failure, so actions always complete"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Least-privilege credentials limit the damage from mistakes or injection.",
    "A shared account usually means broad permissions, which widens the impact of any error.",
    "Confirmation gates stop irreversible or external actions from happening by accident.",
    "Blind retries can repeat side effects, such as sending the same email twice."
   ],
   "links": [
    "writingtools",
    "jailbreak"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "14",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Guidance on how to use <code>refund_order</code> is scattered across a 3-page system prompt, and Claude misuses the tool. Where should most of that guidance go?",
   "options": [
    "A reminder in the user message on each turn that refund_order is involved",
    "A separate \"Tool usage\" section at the top of the system prompt",
    "In <code>refund_order</code>'s description and parameter descriptions",
    "A few-shot example in the system prompt showing a correct refund"
   ],
   "answer": [
    2
   ],
   "explain": "Guidance next to the tool definition is what Claude reads when it chooses and calls the tool.",
   "fb": [
    "Repeating guidance every turn wastes tokens and gets separated from the tool.",
    "Gathering it in one section is better, but it's still separate from the definition Claude reads when calling the tool.",
    "Guidance next to the tool definition is what Claude reads when choosing and calling the tool.",
    "Examples help, but the core guidance belongs in the tool definition."
   ],
   "links": [
    "writingtools",
    "tooldef"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "15",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Which statement about tool definitions and cost is true?",
   "options": [
    "They're free unless a tool is actually called in that request",
    "They're billed once per conversation, then reused for free",
    "They reduce output cost, since tool calls are shorter than prose",
    "They're input tokens on every request, and can be prompt-cached"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "They're billed on every request that includes them, whether or not they're called.",
    "They're billed on every request. Caching discounts them but isn't automatic for free.",
    "Tools don't reduce output cost.",
    "They count as input and sit at the start of the cacheable prefix."
   ],
   "links": [
    "toolov",
    "cache"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  }
 ],
 "href": "d2-2.html",
 "next": "d2-3.html"
};
