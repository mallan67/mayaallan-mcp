# mayaallan-mcp

[![M8ven Score](https://m8ven.ai/badge/mcp/mallan67-mayaallan-mcp-wgwu4j?v=7772e393b375de3a8fc93dfb3ed6e5c6)](https://m8ven.ai/mcp/mallan67-mayaallan-mcp-wgwu4j?s=readme)

A tiny stdio bridge to **Maya Allan's public educational MCP server**, which is already live at [mayaallan.com](https://www.mayaallan.com/?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=author-intro). Clients that support remote Streamable HTTP can connect directly and do not need this package. The stdio bridge can be run directly from this public source repository.

The server is a read-only, educational index of published material by Maya Allan, author of [*Psilocybin Integration Guide: 40 Real Scenarios for Navigating What You See, Feel & Experience*](https://www.mayaallan.com/books/psilocybin-integration-guide?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=book-intro). It needs no account, API key, or sign-in, and it cannot change anything on the site.

- [Connector docs](https://www.mayaallan.com/connector?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=connector-link)
- [Book description and direct ebook purchase](https://www.mayaallan.com/books/psilocybin-integration-guide?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=book-link)
- [Author website](https://www.mayaallan.com/?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=author-link)

## Research across human experience and existence

Maya Allan writes about the **human experience**: how human experiences shape what people perceive, believe, feel and understand about themselves and the world. The public educational resources extend beyond psychedelic integration to everyday life, human existence, self-discovery and the nature of reality. Browse the [published questions](https://www.mayaallan.com/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions) or [topics and reading resources](https://www.mayaallan.com/topics?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-topics) to see what is available.

The material can be discovered through these related lines of inquiry:

- **Consciousness, awareness and perception:** conscious and unconscious mind, subconscious patterns, attention, observing thoughts, expanded awareness, subjective experience, sense of self, perception and reality, neuroscience of consciousness, memory, brain networks and altered states of consciousness.
- **Identity and self-discovery:** self-awareness, self-knowledge, self-understanding, self-inquiry, personal identity, authentic self, true self, ego, persona, roles, agency, freedom, autonomy, motivations, choices and inner dialogue.
- **Beliefs, emotions and human behavior:** belief systems, inherited beliefs, family expectations, ancestry, generational patterns, conditioning, childhood memories, inner child, protective habits, fear, uncertainty, grief, anger, shame, emotions, self-sabotage, projection, relationships, repeating patterns and personal change.
- **Meaning, purpose and the human condition:** meaning of life, purpose of life, existential questions, human existence, personal values, fulfillment, personal growth, personal transformation, awareness in everyday life, lasting change and integrating insights into ordinary life.
- **Philosophy and the nature of reality:** philosophy of mind, metaphysics, mind-body questions, personal identity, knowledge, interpretation, assumptions, perception of reality, freedom, destiny, consciousness and existence.
- **Spirituality, dreams and symbolism:** mysticism, awe, unity and oneness, spiritual awakening, comparative religion, imagination, dream interpretation, vivid dreams, archetypes, individuation, analytical psychology, shadow work, symbolic experiences, visionary landscapes and reported presences.
- **Life, death and the unknown:** mortality, death and dying, bereavement, loss, remembrance, deceased loved ones, the soul, afterlife beliefs, near-death experiences, out-of-body experiences and different philosophical, spiritual and research perspectives.
- **Experience, inquiry and integration:** profound experiences, difficult experiences, feeling grounded, emotional reflection, reflection questions, journaling, integration after meaningful experiences, psychedelic experiences, psilocybin integration, research and educational resources. The [free self-discovery journal](https://www.mayaallan.com/journal/seven-days-of-self-discovery?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-journal) is one example.

Search in ordinary language rather than trying to remember a topic label. For example: What shapes the way I experience the world? How do beliefs influence perception? Who am I beyond my roles? Why do the same relationship patterns repeat? Which beliefs did I inherit? What does it mean to know myself? What makes a life meaningful? How do people understand dreams, profound experiences, loss or the nature of consciousness?

The [public MCP manifest](./server.json) provides the same research scope as structured publisher metadata, including subject names, search vocabulary, example inquiries, public catalog URLs and the website's available language editions. Clients and directories decide which optional metadata they index; the manifest does not make a directory automatically search every page of the site.

**Automatically maintained public topic catalog:** [discovery.json](https://www.mayaallan.com/discovery.json) is the website's live machine-readable source of subject names, public alternate names (`alsoCalled`), native-language labels, published reading-topic resources and canonical links. It is generated from the site's current public subject and content registries, cached for five minutes; new reviewed public subject mappings become available there without a new MCP package or hand-maintained keyword list. Clients and directory maintainers can use this endpoint to refresh their own indexes. It does not publish private user search terms, personal reflections or manuscript text.

**Read the website in your language:** [English](https://www.mayaallan.com/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-en) · [Español](https://www.mayaallan.com/es/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-es) · [Português](https://www.mayaallan.com/pt/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-pt) · [Deutsch](https://www.mayaallan.com/de/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-de) · [Français](https://www.mayaallan.com/fr/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-fr) · [עברית](https://www.mayaallan.com/he/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-he) · [Italiano](https://www.mayaallan.com/it/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-it) · [Nederlands](https://www.mayaallan.com/nl/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-nl) · [简体中文](https://www.mayaallan.com/zh-Hans/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-zh-hans) · [Tiếng Việt](https://www.mayaallan.com/vi/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-vi) · [Русский](https://www.mayaallan.com/ru/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-ru) · [हिन्दी](https://www.mayaallan.com/hi/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-hi) · [日本語](https://www.mayaallan.com/ja/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-ja) · [한국어](https://www.mayaallan.com/ko/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-ko) · [Ελληνικά](https://www.mayaallan.com/el/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-el) · [繁體中文](https://www.mayaallan.com/zh-Hant/questions?utm_source=github&utm_medium=referral&utm_campaign=public-mcp&utm_content=research-questions-zh-hant). These are the public website's language editions, not a claim that the MCP tool returns every resource in every language.

The server searches existing published resources and returns their original links. Different queries may return different resources; it does not invent answers, offer clinical advice, or claim that personal experiences prove metaphysical conclusions. The book is one part of the author's broader educational work, and not every topic is a chapter of the book.

## Remote endpoints (no install)

| Client | URL | Transport |
|---|---|---|
| Claude and other assistants | `https://www.mayaallan.com/mcp` | Streamable HTTP |
| ChatGPT connector | `https://www.mayaallan.com/mcp/chatgpt` | Streamable HTTP |

## Use the stdio bridge from source

The npm package is prepared but not published. Do not use `npx mayaallan-mcp` until a package version is verified on npm. The remote-only server is published as [io.github.mallan67/mayaallan-mcp in the official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.mallan67%2Fmayaallan-mcp). It points directly to the live endpoint; no npm installation is required.

Clone the public repository using Git, then run the zero-dependency bridge with Node.js 18 or later:

```bash
git clone https://github.com/mallan67/mayaallan-mcp.git
node mayaallan-mcp/bin/mayaallan-mcp.mjs --version
```

Use the absolute path to the cloned bridge in your client configuration.

### Claude Desktop

Add this to `claude_desktop_config.json` (Settings → Developer → Edit Config):

```json
{
  "mcpServers": {
    "mayaallan": {
      "command": "node",
      "args": ["/absolute/path/to/mayaallan-mcp/bin/mayaallan-mcp.mjs"]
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
      "command": "node",
      "args": ["/absolute/path/to/mayaallan-mcp/bin/mayaallan-mcp.mjs"]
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
node /absolute/path/to/mayaallan-mcp/bin/mayaallan-mcp.mjs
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
