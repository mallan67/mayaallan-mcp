# mayaallan-mcp

A tiny stdio bridge to **Maya Allan's public educational MCP server**, which is already live at [mayaallan.com](https://www.mayaallan.com). It lets stdio-only MCP clients (Claude Desktop, Cursor, and others) use the server through `npx mayaallan-mcp`. Clients that support remote Streamable HTTP can connect directly and do not need this package.

The server is a read-only, educational index of published material by Maya Allan, author of [*Psilocybin Integration Guide: 40 Real Scenarios for Navigating What You See, Feel & Experience*](https://www.mayaallan.com/books/psilocybin-integration-guide). It needs no account, API key, or sign-in, and it cannot change anything on the site.

- Connector docs: <https://www.mayaallan.com/connector>
- Book: <https://www.mayaallan.com/books/psilocybin-integration-guide>
- Author: <https://www.mayaallan.com>

## Remote endpoints (no install)

| Client | URL | Transport |
|---|---|---|
| Claude and other assistants | `https://www.mayaallan.com/mcp` | Streamable HTTP |
| ChatGPT connector | `https://www.mayaallan.com/mcp/chatgpt` | Streamable HTTP |

## Install in a stdio MCP client

### Claude Desktop

Add this to `claude_desktop_config.json` (Settings → Developer → Edit Config):

```json
{
  "mcpServers": {
    "mayaallan": {
      "command": "npx",
      "args": ["-y", "mayaallan-mcp"]
    }
  }
}
```

If your Claude Desktop version supports remote connectors, you can instead add the custom connector URL `https://www.mayaallan.com/mcp`.

### Cursor

Add this to `~/.cursor/mcp.json` (or the project's `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "mayaallan": {
      "command": "npx",
      "args": ["-y", "mayaallan-mcp"]
    }
  }
}
```

Cursor also accepts the remote form directly:

```json
{
  "mcpServers": {
    "mayaallan": {
      "url": "https://www.mayaallan.com/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http mayaallan https://www.mayaallan.com/mcp
```

### ChatGPT

In ChatGPT, add a connector (developer mode / custom connector) with the URL:

```
https://www.mayaallan.com/mcp/chatgpt
```

No authentication is required.

### Any other stdio client

```bash
npx -y mayaallan-mcp
```

Set `MAYAALLAN_MCP_URL` to point the bridge at a different endpoint (for example `https://www.mayaallan.com/mcp/chatgpt`).

## Tools

All four tools are read-only and return canonical links to [mayaallan.com](https://www.mayaallan.com).

| Tool | What it does |
|---|---|
| `search_educational_resources` | Searches published educational material on mayaallan.com (scenarios, articles, questions, FAQs, glossary definitions, and the book listing) and returns titles, short summaries, categories, and links. |
| `get_resource_details` | Returns one published resource found through search, with its educational summary, key sections, and a link to the original page. |
| `get_book_information` | Returns verified facts about *Psilocybin Integration Guide* by Maya Allan: its description, intended readers, a few short public excerpts, and the book page. |
| `find_reflection_resources` | Finds the free reflection and journaling tools on mayaallan.com and links to them. It does not run them and never receives what a person writes in them. |

## How the bridge works

`bin/mayaallan-mcp.mjs` is a zero-dependency Node.js script (Node 18+). It reads newline-delimited JSON-RPC messages from stdin, POSTs each one to `https://www.mayaallan.com/mcp`, and writes the JSON-RPC responses (JSON or Server-Sent Events) back to stdout. It stores no data and sends nothing anywhere except the Maya Allan MCP endpoint.

## Educational notice

Everything the server returns is educational information, not medical, psychological, or legal advice. It does not provide dosing or substance-use instructions, and it never returns the full text of the book.

## License

[MIT](./LICENSE) © 2026 Maya Allan. The educational content served by the remote endpoint belongs to Maya Allan and remains subject to the terms of [mayaallan.com](https://www.mayaallan.com/terms).
