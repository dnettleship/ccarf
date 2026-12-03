/* Practice data: D2 Set 3: MCP in Depth. Each question: stem, options, answer (0-based indexes), explain, fb (per-option feedback), links (keys in assets/links.js), see (notes section). */
window.CCARF_SETS = window.CCARF_SETS || {};
window.CCARF_SETS["d2-3"] = {
 "id": "d2-3",
 "title": "D2 Set 3: MCP in Depth",
 "short": "MCP in Depth",
 "domain": "d2",
 "minutes": 30,
 "questions": [
  {
   "n": "1",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A company wants the same internal knowledge-base integration available in Claude Code, Claude Desktop and its own agents. What is the best approach?",
   "options": [
    "Build a plugin for each host using that host's native extension API",
    "Build one MCP server and connect each host to it",
    "Export the knowledge base nightly and attach it as a file in every session",
    "Package the lookup logic as a Skill and copy it into each host"
   ],
   "answer": [
    1
   ],
   "explain": "MCP's value is one integration that many hosts can reuse.",
   "fb": [
    "Separate integrations for each host multiply the maintenance.",
    "One MCP server can be reused by every MCP-capable host.",
    "A nightly export goes stale and costs context every session.",
    "A Skill can call scripts, but it isn't a shared live integration across all three hosts, and own agents may not load Skills."
   ],
   "links": [
    "mcp_intro",
    "mcp_arch"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "2",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "In MCP, how do hosts, clients and servers relate?",
   "options": [
    "One MCP client in the host connects to every server and multiplexes requests",
    "Servers register with a central MCP broker, which routes calls from hosts",
    "The host runs one client per server; each client talks to one server",
    "The model opens a direct connection to each server named in its tools"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "There's one client per server connection, not one client for all.",
    "MCP has no central broker. Hosts connect to servers through their own clients.",
    "The host runs one client per server connection.",
    "The model always goes through the host's client."
   ],
   "links": [
    "mcp_arch"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "3",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "What message format does MCP use?",
   "options": [
    "GraphQL over HTTP",
    "JSON-RPC 2.0",
    "gRPC with protobuf",
    "REST with OpenAPI"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "MCP doesn't use GraphQL.",
    "MCP messages are JSON-RPC 2.0.",
    "MCP doesn't use gRPC.",
    "MCP isn't a REST API. Its messages are JSON-RPC 2.0."
   ],
   "links": [
    "mcp_arch"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "4",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "How do an MCP client and server learn which features (tools, resources, prompts and so on) the other supports?",
   "options": [
    "Capability negotiation in the <code>initialize</code> handshake",
    "The client calls <code>tools/list</code>, <code>resources/list</code> and <code>prompts/list</code> and sees which fail",
    "The server publishes a manifest file that the client downloads before connecting",
    "The host reads the server's entry in <code>.mcp.json</code>, which declares its features"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "The initialize handshake exchanges capabilities.",
    "Listing calls come after the handshake. Capabilities are declared up front, not discovered by trial and error.",
    "There's no separate manifest download. Capabilities are exchanged in the protocol.",
    "<code>.mcp.json</code> says how to start or reach the server, not which features it supports."
   ],
   "links": [
    "mcp_arch"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "5",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A platform team wants every engineer to have standard, parameterised workflows like \"review this PR\" or \"draft a release\" that users choose explicitly. Which MCP primitive fits?",
   "options": [
    "Tools, with descriptions telling Claude when to run each workflow",
    "Resources, one per workflow, which users attach as context",
    "Sampling, so the server drives each workflow with the client's model",
    "Prompts"
   ],
   "answer": [
    3
   ],
   "explain": "Prompts are user-controlled templates. In Claude Code they appear as slash commands.",
   "fb": [
    "Tools are model-controlled. Here the user chooses explicitly.",
    "Resources supply data, not parameterised workflows.",
    "Sampling is a server asking for completions. It isn't user-selected.",
    "Prompts are user-selected templates and appear as slash commands in Claude Code."
   ],
   "links": [
    "mcp_prompts",
    "cc_mcp"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "6",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A server should expose any database table's schema without listing every table up front. What is the right feature?",
   "options": [
    "A <code>get_schema</code> tool per table, generated when the server starts",
    "A resource template with a URI such as <code>db://tables/{name}/schema</code>",
    "A prompt per table that inserts the schema into the conversation",
    "A static resource list, regenerated nightly from the database"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "One tool per table explodes the tool list.",
    "Resource templates expose parameterised URIs without listing every table.",
    "Prompts are templates, not data access.",
    "A huge static list is unwieldy and goes stale between regenerations."
   ],
   "links": [
    "mcp_resources"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "7",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "In Claude Code, you want to add a remote HTTP MCP server and share its configuration with the team through the repo. Which command?",
   "options": [
    "<code>claude mcp add --transport http --scope project linear &lt;url&gt;</code>",
    "<code>claude mcp add --transport http --scope user linear &lt;url&gt;</code>",
    "<code>claude mcp add --transport stdio --scope project linear &lt;url&gt;</code>",
    "<code>claude mcp add --transport http --scope local linear &lt;url&gt;</code>"
   ],
   "answer": [
    0
   ],
   "explain": "Project scope writes the server to <code>.mcp.json</code>, which you check in, and a remote server uses the HTTP transport.",
   "fb": [
    "HTTP transport at project scope writes to .mcp.json for the team.",
    "User scope stores the server for you only, across projects. It isn't shared through the repo.",
    "A remote server needs the HTTP transport. stdio starts a local process.",
    "Local scope is private to you in this project. It isn't written to <code>.mcp.json</code>."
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
   "n": "8",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "In Claude Code permission rules, how do you refer to a specific MCP tool?",
   "options": [
    "<code>MCP(github.create_issue)</code>",
    "<code>github:create_issue</code>",
    "<code>mcp__github__create_issue</code>",
    "<code>mcp.github.create_issue</code>"
   ],
   "answer": [
    2
   ],
   "explain": "MCP tools are named <code>mcp__&lt;server&gt;__&lt;tool&gt;</code>.",
   "fb": [
    "That isn't Claude Code's naming format.",
    "Colon syntax isn't used.",
    "MCP tools are named mcp__server__tool in rules and hooks.",
    "Dot paths aren't used."
   ],
   "links": [
    "cc_mcp",
    "cc_iam"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "9",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "Claude should be able to create GitHub issues without asking, but must not merge PRs without approval. What is the best configuration?",
   "options": [
    "Allow <code>mcp__github__*</code>, then add a CLAUDE.md rule never to merge",
    "Use <code>acceptEdits</code> mode, which approves tool calls but not merges",
    "Deny <code>mcp__github__*</code>, then ask Claude to request issues in chat",
    "Allow <code>mcp__github__create_issue</code>; leave merge tools on ask or deny"
   ],
   "answer": [
    3
   ],
   "explain": "Use fine-grained permission rules per MCP tool.",
   "fb": [
    "A wildcard allows merges too, and a CLAUDE.md rule doesn't enforce anything.",
    "acceptEdits auto-approves file edits. It doesn't distinguish between MCP tools.",
    "Denying everything removes the issue-creation ability you wanted.",
    "A per-tool allow plus ask or deny on merges gives fine-grained control."
   ],
   "links": [
    "cc_iam",
    "cc_mcp"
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
   "stem": "A stdio MCP server randomly breaks with protocol parse errors. Its developer uses <code>print()</code> for debug logging. What is the cause?",
   "options": [
    "Printing to stdout corrupts the JSON-RPC stream; log to stderr",
    "Python's stdio buffering splits messages; switch to unbuffered mode",
    "The server needs OAuth, and unauthenticated requests are malformed",
    "Too many tools make the <code>tools/list</code> response exceed the size limit"
   ],
   "answer": [
    0
   ],
   "explain": "In stdio transport, stdout carries the protocol messages.",
   "fb": [
    "In stdio transport, stdout carries JSON-RPC, so stray prints corrupt the stream. Log to stderr.",
    "Buffering isn't the problem. Any non-protocol text on stdout breaks the stream.",
    "OAuth is for remote HTTP servers.",
    "The tool count doesn't cause parse errors."
   ],
   "links": [
    "mcp_build",
    "mcp_transports"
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
   "stem": "You want a Messages API application to use tools from a remote MCP server without writing an MCP client. What can you use?",
   "options": [
    "The Agent SDK, which includes a built-in MCP client",
    "The MCP connector (<code>mcp_servers</code> on the Messages API)",
    "A Skill whose script calls the MCP server over HTTP",
    "Claude Code in headless mode as a proxy to the server"
   ],
   "answer": [
    1
   ],
   "explain": "The MCP connector lets the Messages API call remote MCP servers directly, with no client code.",
   "fb": [
    "The Agent SDK does include MCP support, but this is a plain Messages API app. The connector needs no extra runtime.",
    "The MCP connector lets the Messages API call remote MCP servers directly.",
    "A Skill script calling the server is writing a client after all.",
    "Running Claude Code as a proxy is a heavy workaround when the API supports MCP directly."
   ],
   "links": [
    "mcpconn"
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
   "stem": "An MCP server needs an LLM to summarise data, but it shouldn't hold its own model API key. Which MCP feature lets it ask the client's model instead?",
   "options": [
    "Resources",
    "Roots",
    "Sampling",
    "Elicitation"
   ],
   "answer": [
    2
   ],
   "explain": "Sampling lets a server request a completion through the client, with the user in control.",
   "fb": [
    "Resources expose data. They don't request completions.",
    "Roots tell servers which filesystem boundaries to use.",
    "Sampling lets a server ask the client's model for a completion, under the user's control.",
    "Elicitation lets a server ask the user for input, not ask the model for a completion."
   ],
   "links": [
    "mcp_sampling",
    "mcp_client"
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
   "stem": "Your team wants to install a popular third-party MCP server. What is the main security consideration?",
   "options": [
    "Little, because MCP servers run in a sandbox the protocol provides",
    "Licence compatibility, since most servers are open source",
    "Latency, since each extra server slows every tool call",
    "Its descriptions and outputs can carry injection; review it and pin it"
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "MCP doesn't sandbox servers for you.",
    "Licences matter, but they aren't the main security concern.",
    "Latency isn't a security concern, and servers don't slow each other's calls.",
    "Review, least privilege and version pinning defend against malicious descriptions or outputs."
   ],
   "links": [
    "mcp_security",
    "cc_security"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "14",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "When should a capability be an MCP <em>tool</em> rather than a <em>resource</em>? (Choose 2)",
   "options": [
    "When it performs an action with side effects, such as creating a ticket",
    "When it's read-only data the application attaches as context",
    "When the model should decide whether and when to invoke it",
    "When it's a parameterised template the user picks from a menu"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "B describes a resource, and D describes a prompt.",
   "fb": [
    "Actions with side effects are tools.",
    "Static, app-attached data is a resource.",
    "Model-decided invocation is what makes something a tool.",
    "User-picked templates are prompts."
   ],
   "links": [
    "mcp_server"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  },
  {
   "n": "15",
   "domain": "d2",
   "tag": null,
   "scenario": null,
   "stem": "A newly added MCP server's tools don't appear in Claude Code. What are good first debugging steps?",
   "options": [
    "Restart the machine and reinstall Claude Code to reset MCP state",
    "Run <code>/mcp</code> to check its status, and test the server with MCP Inspector",
    "Move the server to user scope, which loads before project scope",
    "Add the server's tool names to CLAUDE.md so Claude knows about them"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Reinstalling is out of proportion before you know what's wrong.",
    "/mcp shows connection status, and the MCP Inspector tests the server on its own.",
    "Changing scope doesn't diagnose why the server isn't connecting.",
    "CLAUDE.md can't register tools."
   ],
   "links": [
    "mcp_inspector",
    "cc_mcp"
   ],
   "see": {
    "href": "domains/d2-tool-design-mcp.html#s5",
    "label": "D2 notes §5: Model Context Protocol (MCP)"
   }
  }
 ],
 "href": "d2-3.html",
 "next": "d3-1.html"
};
