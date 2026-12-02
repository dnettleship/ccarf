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
    "Write a separate custom integration for each one",
    "Build one MCP server and connect each host to it",
    "Paste the knowledge base into every prompt",
    "Use a Skill only"
   ],
   "answer": [
    1
   ],
   "explain": "MCP's value is one integration that many hosts can reuse.",
   "fb": [
    "Separate integrations for each host multiply the maintenance.",
    "One MCP server can be reused by every MCP-capable host.",
    "Pasting the knowledge base everywhere is static, costly and quickly stale.",
    "A Skill can't query a live knowledge base by itself."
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
    "One client serves many hosts",
    "Servers connect to each other directly",
    "The host runs one MCP client per server connection, and each client talks to exactly one server",
    "The LLM connects to servers directly without a client"
   ],
   "answer": [
    2
   ],
   "explain": "",
   "fb": [
    "Each client connects to one server.",
    "Servers don't talk to each other through MCP.",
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
    "GraphQL",
    "JSON-RPC 2.0",
    "gRPC/protobuf",
    "SOAP"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "MCP doesn't use GraphQL.",
    "MCP messages are JSON-RPC 2.0.",
    "MCP doesn't use gRPC.",
    "MCP doesn't use SOAP."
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
    "Capability negotiation during the <code>initialize</code> handshake",
    "They guess",
    "From the server's README",
    "From the model's training data"
   ],
   "answer": [
    0
   ],
   "explain": "",
   "fb": [
    "The initialize handshake exchanges capabilities.",
    "Nothing is guessed. Capabilities are declared.",
    "A README isn't read by the protocol.",
    "Training data has nothing to do with a live connection."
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
    "Tools",
    "Resources",
    "Sampling",
    "Prompts"
   ],
   "answer": [
    3
   ],
   "explain": "Prompts are user-controlled templates. In Claude Code they appear as slash commands.",
   "fb": [
    "Tools are model-controlled, not chosen by the user.",
    "Resources supply context, not workflows.",
    "Sampling is a server asking for completions.",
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
    "One tool per table",
    "A resource template with a parameterised URI, e.g. <code>db://tables/{name}/schema</code>",
    "A prompt per table",
    "A static resource list of 10,000 entries"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "One tool per table explodes the tool list.",
    "Resource templates expose parameterised URIs without listing every table.",
    "Prompts are templates, not data access.",
    "A huge static list is unwieldy and goes stale."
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
    "<code>claude mcp add --transport http --scope project linear https://mcp.example.com/mcp</code>",
    "<code>claude mcp add --scope user linear</code>",
    "<code>claude -p &quot;add linear&quot;</code>",
    "Edit <code>~/.claude/CLAUDE.md</code>"
   ],
   "answer": [
    0
   ],
   "explain": "Project scope writes the server to <code>.mcp.json</code>, which you check in.",
   "fb": [
    "HTTP transport at project scope writes to .mcp.json for the team.",
    "User scope is just you, and no URL or transport is given.",
    "-p runs a headless prompt. It doesn't configure MCP.",
    "CLAUDE.md isn't MCP configuration."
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
    "<code>tool/github/create_issue</code>"
   ],
   "answer": [
    2
   ],
   "explain": "MCP tools are named <code>mcp__&lt;server&gt;__&lt;tool&gt;</code>.",
   "fb": [
    "That isn't Claude Code's naming format.",
    "Colon syntax isn't used.",
    "MCP tools are named mcp__server__tool in rules and hooks.",
    "Slash paths aren't used."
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
    "Allow all <code>mcp__github__*</code> tools",
    "Use <code>bypassPermissions</code>",
    "Add a CLAUDE.md note",
    "Allow <code>mcp__github__create_issue</code> explicitly, and leave merge tools on ask, or deny them"
   ],
   "answer": [
    3
   ],
   "explain": "Use fine-grained permission rules per MCP tool.",
   "fb": [
    "A wildcard would allow merges too.",
    "Bypass removes every safeguard.",
    "CLAUDE.md doesn't enforce permissions.",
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
    "Logging to stdout corrupts the JSON-RPC stream. Log to stderr (or a file) instead.",
    "Python is unsupported",
    "The server needs OAuth",
    "Too many tools"
   ],
   "answer": [
    0
   ],
   "explain": "In stdio transport, stdout carries the protocol messages.",
   "fb": [
    "In stdio transport, stdout carries JSON-RPC, so stray prints corrupt the stream. Log to stderr.",
    "Python is fully supported.",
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
    "The Batch API",
    "The MCP connector: the <code>mcp_servers</code> parameter on the Messages API",
    "Prompt caching",
    "A Skill"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Batch is about async pricing, not MCP.",
    "The MCP connector lets the Messages API call remote MCP servers directly.",
    "Caching isn't an integration mechanism.",
    "Skills don't connect to MCP servers."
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
    "Prompts"
   ],
   "answer": [
    2
   ],
   "explain": "Sampling lets a server request a completion through the client, with the user in control.",
   "fb": [
    "Resources expose data. They don't request completions.",
    "Roots tell servers which filesystem boundaries to use.",
    "Sampling lets a server ask the client's model for a completion, under the user's control.",
    "Prompts are user templates."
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
    "None, because MCP servers are sandboxed by the protocol",
    "Only check its star count",
    "Disable all other servers",
    "Review it before trusting it, since tool descriptions and outputs can carry prompt injection or malicious instructions. Use least privilege and pin versions."
   ],
   "answer": [
    3
   ],
   "explain": "",
   "fb": [
    "MCP doesn't sandbox servers for you.",
    "Popularity isn't a security review.",
    "Disabling other servers doesn't address this one's risk.",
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
    "When it performs an action with side effects (e.g. creating a ticket)",
    "When it's static, read-only reference data that the application attaches as context",
    "When the model should decide on its own whether and when to invoke it",
    "When it's a template the user picks"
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
    "Reinstall the OS",
    "Run <code>/mcp</code> in Claude Code to check connection status, and test the server on its own with the MCP Inspector",
    "Rewrite the server in another language",
    "Increase <code>max_tokens</code>"
   ],
   "answer": [
    1
   ],
   "explain": "",
   "fb": [
    "Reinstalling the OS is far out of proportion.",
    "/mcp shows connection status, and the MCP Inspector tests the server on its own.",
    "Rewriting before diagnosing wastes effort.",
    "max_tokens is unrelated to whether tools are listed."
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
