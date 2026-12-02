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
    "Namespace the tool names by service (e.g. <code>jira_search_issues</code>, <code>asana_search_tasks</code>) and make the descriptions explicit",
    "Remove one service",
    "Randomise the tool order",
    "Lower the temperature"
   ],
   "answer": [
    0
   ],
   "explain": "Clear, namespaced names reduce confusion between similar tools.",
   "fb": [
    "Namespacing by service plus explicit descriptions removes the ambiguity between similar tools.",
    "Removing a service loses functionality instead of fixing the design.",
    "Order doesn't drive selection.",
    "Temperature doesn't clarify which tool is which."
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
    "Accept anything and guess",
    "Add more tools",
    "Rename it to <code>user_id</code>, describe the exact format (e.g. \"numeric ID from <code>find_user</code>\"), and constrain it with a <code>pattern</code>",
    "Make the parameter optional"
   ],
   "answer": [
    2
   ],
   "explain": "Unambiguous names, documented formats and schema constraints prevent bad inputs.",
   "fb": [
    "Guessing propagates bad data.",
    "More tools don't clarify what this parameter means.",
    "An unambiguous name, a documented format and a pattern constraint stop inconsistent inputs.",
    "Making it optional just invites omission."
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
    "Always return everything",
    "A <code>response_format</code> parameter (e.g. <code>&quot;concise&quot;</code> or <code>&quot;detailed&quot;</code>) so the agent can control how verbose the output is",
    "Two copies of the tool with identical descriptions",
    "Always return IDs only"
   ],
   "answer": [
    1
   ],
   "explain": "Letting the agent choose verbosity saves context when full detail isn't needed.",
   "fb": [
    "Always returning everything wastes context.",
    "A response_format control lets the agent ask for exactly the detail it needs.",
    "Duplicate tools confuse selection.",
    "IDs only make extra calls necessary when details matter."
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
    "Add a fourth tool",
    "Remove <code>create_event</code>",
    "Tell the agent to hurry",
    "A higher-level <code>schedule_meeting</code> tool that finds availability and books in one call"
   ],
   "answer": [
    3
   ],
   "explain": "Build tools around tasks the agent actually performs, not thin wrappers over API endpoints.",
   "fb": [
    "Another thin tool adds steps.",
    "The agent can't book without create_event.",
    "Asking it to hurry doesn't reduce the steps.",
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
    "Append a note such as \"Showing 50 of 1,240 results. Narrow the query (e.g. add a date range) or request the next page.\"",
    "Say nothing",
    "Return an error",
    "Return random items"
   ],
   "answer": [
    0
   ],
   "explain": "Tell the agent how to get what it needs.",
   "fb": [
    "Saying how much was cut, and how to narrow or page, guides the next call.",
    "Silent truncation makes Claude think it has everything.",
    "Truncation is normal, not an error.",
    "Random items are misleading."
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
    "Return the traceback, since it's more detailed",
    "Return <code>is_error: true</code> with an actionable message, e.g. \"<code>start_date</code> must be YYYY-MM-DD; received '13/11/2026'\"",
    "Return an empty result",
    "Silently fix the date with a guess"
   ],
   "answer": [
    1
   ],
   "explain": "Clear, specific errors let Claude correct the call itself.",
   "fb": [
    "Tracebacks are noisy and don't say how to fix the call.",
    "A specific, actionable is_error lets Claude correct its input.",
    "An empty result hides the problem.",
    "A silent guess can book the wrong date."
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
    "Rely on intuition",
    "Increase the number of tools",
    "Build realistic evaluation tasks, measure task success and tool-call accuracy, read the agent's transcripts, then refine the names, descriptions and outputs",
    "Only test the happy path"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Intuition misses real failure modes.",
    "More tools usually makes selection worse.",
    "Realistic evaluations plus transcript review show exactly where tools confuse the agent.",
    "Happy-path tests miss the edge cases that break agents."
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
    "Strict tool use (<code>strict: true</code>), so inputs are constrained to the schema, plus validation in your tool",
    "Lower the temperature",
    "Use <code>tool_choice: none</code>",
    "Remove <code>required</code>"
   ],
   "answer": [
    0
   ],
   "explain": "Constrain the input where the platform supports it, and still validate on the server side.",
   "fb": [
    "Strict tool use constrains inputs to the schema where supported. Keep validating on the server.",
    "Temperature can't guarantee types.",
    "none prevents any tool call.",
    "Removing required weakens the contract."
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
    "<code>tool_choice: none</code>",
    "Extended thinking",
    "Streaming",
    "<code>disable_parallel_tool_use: true</code>"
   ],
   "answer": [
    3
   ],
   "explain": "This limits Claude to at most one tool call per response.",
   "fb": [
    "none blocks all tools, including the first.",
    "Thinking doesn't stop parallel calls.",
    "Streaming changes delivery, not tool behaviour.",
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
    "As a base64 string inside a text block",
    "As an image content block inside the <code>tool_result</code>",
    "As a file path only",
    "As a separate user message after the next turn"
   ],
   "answer": [
    1
   ],
   "explain": "A <code>tool_result</code> can contain image blocks, so Claude can actually see the image.",
   "fb": [
    "A base64 string in a text block is just text. Claude can't see the image.",
    "Image blocks inside tool_result let Claude actually see the chart.",
    "A file path isn't viewable by the model.",
    "Sending it later breaks the tool_result pairing."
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
    "Anthropic's servers",
    "Nobody, because it's simulated",
    "Your application, in an environment you control (ideally sandboxed)",
    "The user's browser"
   ],
   "answer": [
    2
   ],
   "explain": "Anthropic-defined client tools (bash, text editor, computer use) have built-in schemas, but you execute them.",
   "fb": [
    "Anthropic doesn't run client tools such as bash.",
    "The calls are real and the commands really run.",
    "Your app executes them, ideally in a sandbox.",
    "Browsers don't run server-side bash."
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
    "Client-side. Your application implements the storage behind the tool's file-like operations.",
    "Automatically inside the model weights",
    "On Anthropic's servers indefinitely",
    "In the prompt cache"
   ],
   "answer": [
    0
   ],
   "explain": "You control where memories live and how long they're kept.",
   "fb": [
    "The memory tool is client-side: your code implements the file-like storage it calls.",
    "Model weights don't change at runtime.",
    "Anthropic doesn't store memory-tool contents for you.",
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
    "Least-privilege credentials scoped to exactly what the tool needs",
    "Broad admin credentials, for flexibility",
    "Confirmation or approval for destructive or external actions",
    "No input validation, for speed"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "",
   "fb": [
    "Least-privilege credentials limit the damage from mistakes or injection.",
    "Admin credentials widen the impact of any error.",
    "Confirmation gates stop irreversible or external actions from happening by accident.",
    "Skipping validation lets bad inputs through."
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
    "A separate user message on every turn",
    "Nowhere, because Claude should infer it",
    "The tool's own description and parameter descriptions, next to the definition Claude reads when choosing and calling it",
    "Code comments in your backend"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Repeating guidance every turn wastes tokens and gets separated from the tool.",
    "Without guidance, misuse continues.",
    "Guidance next to the tool definition is what Claude reads when choosing and calling the tool.",
    "Backend comments are invisible to the model."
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
    "Tool definitions are free",
    "Tool definitions are only billed when a tool is called",
    "Each tool reduces output token cost",
    "Tool definitions count as input tokens on every request, and because they sit at the start of the prefix they can be prompt-cached"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "Tool definitions consume input tokens.",
    "They're billed on every request that includes them, whether or not they're called.",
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
