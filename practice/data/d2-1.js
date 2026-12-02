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
    "Raise the temperature",
    "Put them in alphabetical order",
    "Merge them, or rewrite both descriptions to say exactly when to use each and when not to",
    "Remove tool descriptions to save tokens"
   ],
   "answer": [
    2
   ],
   "explain": "Claude chooses tools mainly from their names and descriptions. Overlapping tools need to be merged or clearly distinguished.",
   "fb": [
    "More randomness makes selection less reliable.",
    "Claude doesn't choose tools by their order.",
    "Merge overlapping tools, or describe exactly when to use each one, because names and descriptions drive selection.",
    "Without descriptions Claude has almost nothing to choose by."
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
    "<code>{&quot;type&quot;: &quot;auto&quot;}</code>",
    "<code>{&quot;type&quot;: &quot;any&quot;}</code>",
    "<code>{&quot;type&quot;: &quot;none&quot;}</code>"
   ],
   "answer": [
    0
   ],
   "explain": "This forces that specific tool. <code>any</code> only guarantees that <em>some</em> tool is called.",
   "fb": [
    "Forcing a named tool guarantees a call to classify_ticket.",
    "auto lets Claude skip the tool.",
    "any guarantees some tool, not necessarily this one.",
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
    "A bug in the SDK",
    "When <code>tool_choice</code> is <code>any</code> or a specific tool, the response is prefilled to call the tool, so there's no natural-language preamble",
    "<code>max_tokens</code> is too low",
    "The system prompt forbids text"
   ],
   "answer": [
    1
   ],
   "explain": "This is documented behaviour. Use <code>auto</code> with an instruction if you want text and a tool call together.",
   "fb": [
    "It's documented behaviour, not a bug.",
    "Forced tool_choice prefills the tool call, so there's no text preamble.",
    "Output length isn't the reason.",
    "Your system prompt isn't the cause."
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
    "Extended thinking doesn't support tools at all",
    "You must also set <code>temperature</code> to 0",
    "With extended thinking, only <code>auto</code> and <code>none</code> are supported for <code>tool_choice</code>",
    "<code>any</code> is deprecated"
   ],
   "answer": [
    2
   ],
   "explain": "Forced tool choice isn't compatible with extended thinking.",
   "fb": [
    "Extended thinking works with tools. Only the tool_choice mode is restricted.",
    "Temperature isn't the constraint here.",
    "With extended thinking, tool_choice must be auto or none.",
    "any isn't deprecated. It's incompatible with thinking."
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
    "Return only the fields Claude needs, with human-readable identifiers, and paginate or truncate with a note saying more is available",
    "Raise <code>max_tokens</code>",
    "Ask Claude to ignore irrelevant fields",
    "Compress the JSON with base64"
   ],
   "answer": [
    0
   ],
   "explain": "Tools should return concise output that carries the information Claude actually needs.",
   "fb": [
    "Concise, relevant fields with readable identifiers and a truncation note give high-signal output.",
    "max_tokens limits output, not the size of the input context.",
    "Asking Claude to ignore noise still costs tokens and attention.",
    "Base64 makes content unreadable to Claude and saves no tokens."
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
    "Retry forever",
    "Add \"the database might be down\" to the system prompt",
    "Return an empty object instead",
    "Return a <code>tool_result</code> with <code>is_error: true</code> and a message such as \"Customer database unavailable (timeout); temporary — try again shortly\""
   ],
   "answer": [
    3
   ],
   "explain": "Claude can't tell \"no results\" from \"the call failed\" unless the tool says so.",
   "fb": [
    "Retrying forever hangs the conversation.",
    "A system prompt can't tell when the database is actually down.",
    "An empty object is just as ambiguous as an empty list.",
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
    "The internal database table names it queries",
    "What the tool does, and when to use it and when not to",
    "A marketing tagline",
    "What each parameter means, its format, and an example value"
   ],
   "answer": [
    1,
    3
   ],
   "explain": "A and C add tokens without helping Claude choose or call the tool.",
   "fb": [
    "Internal table names add tokens and don't help Claude choose.",
    "Purpose plus when and when not to use is the core of selection.",
    "Marketing copy is noise.",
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
    "stdio, no auth",
    "stdio with an API key in <code>.mcp.json</code>",
    "Streamable HTTP with OAuth",
    "WebSockets with basic auth"
   ],
   "answer": [
    2
   ],
   "explain": "stdio is for local subprocesses. Remote servers use Streamable HTTP, usually with OAuth.",
   "fb": [
    "stdio is for local subprocesses, and no auth is unsafe for a hosted service.",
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
    "Commit <code>.mcp.json</code> and reference the token through environment variable expansion (e.g. <code>${TICKETS_TOKEN}</code>). Each developer sets it locally.",
    "Commit the token into <code>.mcp.json</code>",
    "Put the token in CLAUDE.md",
    "Email the token and ask everyone to paste it into the config"
   ],
   "answer": [
    0
   ],
   "explain": "Share the configuration, never the secrets.",
   "fb": [
    "Share the configuration and keep secrets in each developer's environment through variable expansion.",
    "A committed token is leaked to everyone with repo access.",
    "CLAUDE.md is model-visible text, not a secret store.",
    "Pasting by hand doesn't scale and still risks a commit."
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
    "Their licence has expired",
    "MCP servers must be reinstalled on every launch",
    "<code>.mcp.json</code> is corrupt",
    "Project-scoped servers come from a checked-in file, so Claude Code asks for approval before using them, as a security measure"
   ],
   "answer": [
    3
   ],
   "explain": "This protects users from running servers configured by whoever last edited the repo.",
   "fb": [
    "Licensing has nothing to do with MCP server approval.",
    "Servers don't need reinstalling on each launch.",
    "A corrupt file would error rather than prompt.",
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
    "A client tool that scrapes Google",
    "Anthropic's server-side web search tool, which Anthropic executes and returns results with citations",
    "Prefilling the answer",
    "A Skill that contains a search engine"
   ],
   "answer": [
    1
   ],
   "explain": "Server tools run on Anthropic's side. You don't run them yourself.",
   "fb": [
    "Scraping is brittle, may break terms of service, and needs your own infrastructure.",
    "Anthropic runs the web search server tool and returns cited results.",
    "Prefill can't fetch live information.",
    "A Skill is instructions and scripts, not a search engine."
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
    "Raise the temperature",
    "Merge all 60 tools into a single <code>do_anything</code> tool",
    "Give specialised subagents only the tools for their area, or load tools on demand through tool search",
    "Remove all the descriptions"
   ],
   "answer": [
    2
   ],
   "explain": "Selection accuracy and context cost get worse as the tool list grows, so expose only the tools that are relevant.",
   "fb": [
    "Temperature makes selection noisier.",
    "One do-anything tool hides intent and makes inputs ambiguous.",
    "Specialised subagents or on-demand tool search keep each tool set small and relevant.",
    "Removing descriptions makes selection worse."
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
    "A Skill (<code>SKILL.md</code> plus the templates and script), loaded only when relevant",
    "An MCP server",
    "A <code>PreToolUse</code> hook",
    "Copy the whole procedure into every prompt"
   ],
   "answer": [
    0
   ],
   "explain": "Skills package procedures and know-how and load them on demand. MCP is for external actions and data.",
   "fb": [
    "A Skill packages the procedure, templates and script, and loads only when relevant.",
    "MCP is for external systems. None is involved here.",
    "Hooks enforce actions around tool calls. They don't hold procedures.",
    "Copying the procedure into every prompt wastes context."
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
