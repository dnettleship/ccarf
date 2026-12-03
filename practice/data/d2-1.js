/* Practice data: D2 Set 1: Tool Design & MCP Integration. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d2-1"] = {
 "id": "d2-1",
 "title": "D2 Set 1: Tool Design & MCP Integration",
 "short": "Tool Design & MCP Integration",
 "domain": "d2",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "An agent has both <code>search_customers</code> and <code>find_customer</code>, each with a one-line description, and often calls the wrong one. What is the best fix?",
   "options": [
    "Add a few-shot example to the system prompt showing a correct call to each tool",
    "Rename them <code>search_customers_v1</code> and <code>find_customer_v2</code> so the names differ more clearly",
    "Merge them, or say in each description exactly when to use it and when not to",
    "Set <code>tool_choice</code> to <code>any</code> so Claude has to commit to one of the tools on every turn"
   ],
   "answer": [
    2
   ],
   "explain": "Claude chooses tools mainly from their names and descriptions. Overlapping tools need to be merged or clearly distinguished.",
   "fb": [
    "Examples help a little, but the descriptions are what Claude reads at selection time, and they still overlap.",
    "Version suffixes don't say what's different. Claude still can't tell when to use which.",
    "Merge overlapping tools, or describe exactly when to use each one, because names and descriptions drive selection.",
    "Forcing a tool call doesn't help Claude pick the right one."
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
   "n": "2",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Every request must produce a call to <code>classify_ticket</code>. Which <code>tool_choice</code> should you use?",
   "options": [
    "<code>{&quot;type&quot;: &quot;tool&quot;, &quot;name&quot;: &quot;classify_ticket&quot;}</code>",
    "<code>{\"type\": \"auto\", \"disable_parallel_tool_use\": true}</code>",
    "<code>{\"type\": \"any\", \"name\": \"classify_ticket\"}</code>",
    "<code>{&quot;type&quot;: &quot;none&quot;}</code>"
   ],
   "answer": [
    0
   ],
   "explain": "This forces that specific tool. <code>any</code> only guarantees that <em>some</em> tool is called.",
   "fb": [
    "Forcing a named tool guarantees a call to classify_ticket.",
    "auto lets Claude skip the tool, and disabling parallel calls doesn't change that.",
    "any doesn't take a name. It guarantees some tool is called, not this one.",
    "none forbids tool calls."
   ],
   "links": [
    "tooldef",
    "ex_toolchoice"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s2",
    "label": "D2 notes §2: `tool_choice`"
   }
  },
  {
   "n": "3",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Claude must call one of <code>search_kb</code>, <code>search_tickets</code> or <code>search_docs</code>, but it should choose which one. Which <code>tool_choice</code> fits?",
   "options": [
    "<code>auto</code>",
    "<code>none</code>",
    "<code>tool</code> with <code>search_kb</code>",
    "<code>any</code>"
   ],
   "answer": [
    3
   ],
   "explain": "<code>any</code> requires at least one tool call and leaves the choice of tool to Claude.",
   "fb": [
    "auto allows answering without any tool.",
    "none forbids tools.",
    "Forcing search_kb removes Claude's choice.",
    "any requires at least one tool call and lets Claude pick which."
   ],
   "links": [
    "tooldef",
    "ex_toolchoice"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s2",
    "label": "D2 notes §2: `tool_choice`"
   }
  },
  {
   "n": "4",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "With a forced <code>tool_choice</code>, you notice Claude never writes any explanatory text before the <code>tool_use</code> block. Why?",
   "options": [
    "The SDK strips text blocks from the response when a tool is forced",
    "With <code>any</code> or a named tool, the response is prefilled to call the tool",
    "The model stops writing text when max_tokens is reserved for tool input",
    "Forced tool calls use a separate model that doesn't produce text"
   ],
   "answer": [
    1
   ],
   "explain": "This is documented behaviour. Use <code>auto</code> with an instruction if you want text and a tool call together.",
   "fb": [
    "It's documented API behaviour, not something the SDK does.",
    "Forced tool_choice prefills the tool call, so there's no text preamble.",
    "Output length isn't the reason.",
    "The same model handles the request. The tool call is prefilled."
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
   "n": "5",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "You turn on extended thinking and set <code>tool_choice: {&quot;type&quot;: &quot;any&quot;}</code>, and the request fails. Why?",
   "options": [
    "Extended thinking can't be combined with tools; disable one of them",
    "Extended thinking needs temperature 1, and <code>any</code> sets temperature to 0",
    "With extended thinking, <code>tool_choice</code> only supports <code>auto</code> and <code>none</code>",
    "<code>any</code> was replaced by <code>required</code> in the API version that added thinking"
   ],
   "answer": [
    2
   ],
   "explain": "Forced tool choice isn't compatible with extended thinking.",
   "fb": [
    "Extended thinking works with tools. Only the tool_choice mode is restricted.",
    "Thinking does need the default temperature, but <code>any</code> doesn't change temperature. The constraint is on tool_choice.",
    "With extended thinking, tool_choice must be auto or none.",
    "<code>any</code> is still the name. It's just incompatible with thinking."
   ],
   "links": [
    "think",
    "tooldef"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s2",
    "label": "D2 notes §2: `tool_choice`"
   }
  },
  {
   "n": "6",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A <code>get_order</code> tool returns 500 lines of raw JSON, including internal fields and UUIDs. Answers get worse and context fills up. What is the best fix?",
   "options": [
    "Return only the fields Claude needs, with readable IDs, and paginate the rest",
    "Raise max_tokens so Claude has room to reason about the full order record",
    "Tell Claude in the tool description which fields to focus on and which to skip",
    "Minify the JSON (no whitespace) so the same data takes fewer tokens to send"
   ],
   "answer": [
    0
   ],
   "explain": "Tools should return concise output that carries the information Claude actually needs.",
   "fb": [
    "Concise, relevant fields with readable identifiers and a truncation note give high-signal output.",
    "max_tokens limits output, not the size of the input context.",
    "Claude still reads all 500 lines. Telling it what to skip doesn't free context or attention.",
    "Minifying saves some whitespace, but the irrelevant fields and UUIDs are still there."
   ],
   "links": [
    "writingtools",
    "ctxeng"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s1",
    "label": "D2 notes §1: Tool definitions"
   }
  },
  {
   "n": "7",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "When the database is down, <code>lookup_customer</code> returns <code>[]</code>, and Claude tells the user \"No such customer exists.\" What is the fix?",
   "options": [
    "Retry inside the tool until the database responds, however long that takes",
    "Add a system prompt note that empty results may mean the database is down",
    "Return <code>{\"customers\": [], \"status\": \"ok\"}</code> so the structure is explicit",
    "Return <code>is_error: true</code> with a message saying the database is temporarily down"
   ],
   "answer": [
    3
   ],
   "explain": "Claude can't tell \"no results\" from \"the call failed\" unless the tool says so.",
   "fb": [
    "Retrying forever hangs the conversation.",
    "Claude still can't tell which empty results are outages. Only the tool knows.",
    "Saying status ok is still a lie. The call failed.",
    "An actionable is_error lets Claude tell the user the truth and retry or escalate."
   ],
   "links": [
    "tooldef",
    "writingtools"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s3",
    "label": "D2 notes §3: Tool errors"
   }
  },
  {
   "n": "8",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Which of these belong in a tool description? (Choose 2)",
   "options": [
    "The database tables and indexes it queries, so Claude can predict performance",
    "What the tool does, and when to use it and when not to",
    "Version history, so Claude knows which behaviours changed recently",
    "What each parameter means, its format, and an example value"
   ],
   "answer": [
    1,
    3
   ],
   "explain": "A and C add tokens without helping Claude choose or call the tool.",
   "fb": [
    "Internal table and index names add tokens and don't help Claude choose or call the tool.",
    "Purpose plus when and when not to use is the core of selection.",
    "Version history is noise for the model.",
    "Parameter meaning, format and an example prevent malformed calls."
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
   "n": "9",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "You want an MCP server to expose a database schema as read-only context that the <em>application</em> decides when to include. Which MCP primitive fits?",
   "options": [
    "Tools",
    "Resources",
    "Prompts",
    "Sampling"
   ],
   "answer": [
    1
   ],
   "explain": "Resources are application-controlled, read-only data addressed by URI.",
   "fb": [
    "Tools are model-controlled actions.",
    "Resources are application-controlled, read-only data addressed by URI.",
    "Prompts are user-controlled templates.",
    "Sampling lets a server request completions. It doesn't expose data."
   ],
   "links": [
    "mcp_resources",
    "mcp_server"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "10",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A vendor hosts an MCP server for its SaaS product, and many customers connect to it over the internet. Which transport and auth are typical?",
   "options": [
    "stdio, with each customer running the vendor's binary locally",
    "stdio, with an API key in each customer's <code>.mcp.json</code>",
    "Streamable HTTP with OAuth",
    "Server-sent events over WebSockets with an API key header"
   ],
   "answer": [
    2
   ],
   "explain": "stdio is for local subprocesses. Remote servers use Streamable HTTP, usually with OAuth.",
   "fb": [
    "stdio is for local subprocesses. A hosted service means a remote transport.",
    "stdio can't reach a remote hosted server.",
    "Streamable HTTP is the standard remote transport, usually with OAuth.",
    "WebSockets isn't a standard MCP transport."
   ],
   "links": [
    "mcp_transports",
    "cc_mcp"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "11",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A team wants to share an internal MCP server's configuration through the repo, but the server needs an API token. What is the best approach?",
   "options": [
    "Commit <code>.mcp.json</code> with <code>${TICKETS_TOKEN}</code>; each developer sets it locally",
    "Commit <code>.mcp.json</code> with the token in it, since the repo is private to the company",
    "Keep the server in user scope and share the token through a team password manager",
    "Commit the token encrypted in <code>.mcp.json</code> and decrypt it in a <code>SessionStart</code> hook"
   ],
   "answer": [
    0
   ],
   "explain": "Share the configuration, never the secrets. Environment variable expansion in <code>.mcp.json</code> is built for this.",
   "fb": [
    "Share the configuration and keep secrets in each developer's environment through variable expansion.",
    "Private repos still leak: forks, CI logs, contractors. A committed token is shared with everyone who can read the repo.",
    "User scope means everyone configures the server by hand, so the configuration isn't shared.",
    "Workable but complex, and the decryption key still has to be distributed. Environment variable expansion is the built-in way."
   ],
   "links": [
    "cc_mcp"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "12",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A new team member opens the repo and Claude Code asks them to approve the MCP servers from <code>.mcp.json</code>. Why?",
   "options": [
    "Their Claude Code login doesn't yet include the organisation's MCP permissions",
    "MCP servers in <code>.mcp.json</code> must be approved again whenever the file changes",
    "New users have to install each server's package before Claude Code can start it",
    "Servers from a checked-in file need approval before use, as a security measure"
   ],
   "answer": [
    3
   ],
   "explain": "This protects users from running servers configured by whoever last edited the repo.",
   "fb": [
    "Approval is about trusting the repo's configuration, not account permissions.",
    "A first-time user sees the prompt because they haven't approved these servers yet, not because the file changed.",
    "Installation isn't the reason for the prompt.",
    "Project-scoped servers come from the repo, so Claude Code asks you to trust them first."
   ],
   "links": [
    "cc_mcp",
    "cc_security"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "13",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "An agent needs web search, and the team doesn't want to build or host search infrastructure. What should they use?",
   "options": [
    "A client tool that calls a third-party search API from the team's own backend",
    "Anthropic's server-side web search tool, which returns cited results",
    "An MCP server for a search engine, run as a local stdio process",
    "Extended thinking with a large budget, so Claude recalls recent facts"
   ],
   "answer": [
    1
   ],
   "explain": "Server tools run on Anthropic's side. You don't run them yourself.",
   "fb": [
    "A client tool means building and running the integration yourselves.",
    "Anthropic runs the web search server tool and returns cited results.",
    "An MCP server still has to be built or hosted and maintained by the team.",
    "Thinking can't fetch live information."
   ],
   "links": [
    "websearch",
    "toolov"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s4",
    "label": "D2 notes §4: Client tools vs server tools"
   }
  },
  {
   "n": "14",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "One agent has 60 tools across six business systems, and it increasingly picks the wrong tool. What is the best architectural fix?",
   "options": [
    "Group the 60 tools into six by system, each with an <code>action</code> parameter",
    "Lower the temperature to 0 so tool selection becomes deterministic",
    "Give subagents only their area's tools, or load tools on demand",
    "Prefix each tool name with its system, such as <code>crm_</code> or <code>billing_</code>"
   ],
   "answer": [
    2
   ],
   "explain": "Selection accuracy and context cost get worse as the tool list grows, so expose only the tools that are relevant.",
   "fb": [
    "Grouping by system hides intent inside a parameter and makes inputs ambiguous.",
    "Deterministic doesn't mean correct. It would pick the same wrong tool consistently.",
    "Specialised subagents or on-demand tool search keep each tool set small and relevant.",
    "Prefixes help a little, but all 60 definitions still compete in the same context."
   ],
   "links": [
    "toolsearch",
    "advtools",
    "writingtools"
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
   "stem": "Your team has a 12-step, brand-compliant procedure for building slide decks, with templates and a helper script. It doesn't touch any external system. What is the best way to package it?",
   "options": [
    "A Skill (<code>SKILL.md</code> plus templates and script), loaded only when relevant",
    "An MCP server that exposes the templates as resources and the script as a tool",
    "A slash command whose prompt contains all 12 steps and the template paths",
    "A section of the project <code>CLAUDE.md</code> with the full procedure and templates"
   ],
   "answer": [
    0
   ],
   "explain": "Skills package procedures and know-how and load them on demand. MCP is for external actions and data.",
   "fb": [
    "A Skill packages the procedure, templates and script, and loads only when relevant.",
    "MCP is for external systems. None is involved here.",
    "A slash command can hold a prompt, but a Skill also bundles the script and templates and can load automatically.",
    "CLAUDE.md loads in every session, so the procedure wastes context when it isn't needed."
   ],
   "links": [
    "cc_skills",
    "skillspost",
    "ex_skills"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s6",
    "label": "D2 notes §6: Tools vs Skills vs MCP vs subagents"
   }
  }
 ],
 "href": "d2-1.html",
 "next": "d2-2.html"
};
