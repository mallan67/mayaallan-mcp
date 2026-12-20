#!/usr/bin/env node
// mayaallan-mcp — zero-dependency stdio <-> Streamable HTTP bridge for the
// public, read-only Maya Allan educational MCP server.
//
// Reads newline-delimited JSON-RPC messages from stdin (as stdio MCP clients such
// as Claude Desktop and Cursor send them), forwards each to the remote endpoint
// over HTTP POST, and writes the JSON-RPC responses back to stdout, one per line.
//
// Endpoint override: MAYAALLAN_MCP_URL (default https://www.mayaallan.com/mcp)
// Requires Node.js 18 or newer (built-in fetch).

import { createInterface } from "node:readline";

const VERSION = "1.0.0";
const ENDPOINT = process.env.MAYAALLAN_MCP_URL || "https://www.mayaallan.com/mcp";
const REQUEST_TIMEOUT_MS = 60_000;

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(
    [
      "mayaallan-mcp " + VERSION,
      "",
      "Stdio bridge to the public Maya Allan educational MCP server.",
      "Use it from any stdio MCP client (Claude Desktop, Cursor, ...).",
      "",
      "Remote endpoints (no install needed if your client supports Streamable HTTP):",
      "  Claude and other assistants: https://www.mayaallan.com/mcp",
      "  ChatGPT:                     https://www.mayaallan.com/mcp/chatgpt",
      "",
      "Options:",
      "  -h, --help     Show this help",
      "  -v, --version  Print the version",
      "",
      "Environment:",
      "  MAYAALLAN_MCP_URL  Override the remote endpoint (default https://www.mayaallan.com/mcp)",
      "",
      "Docs: https://www.mayaallan.com/connector",
      "",
    ].join("\n"),
  );
  process.exit(0);
}
if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(VERSION + "\n");
  process.exit(0);
}

let sessionId = null;
let protocolVersion = null;
let stdoutClosed = false;

function log(...parts) {
  // stdout is reserved for JSON-RPC; diagnostics go to stderr.
  process.stderr.write("[mayaallan-mcp] " + parts.join(" ") + "\n");
}

function send(message) {
  if (stdoutClosed) return;
  process.stdout.write(JSON.stringify(message) + "\n");
}

function errorFor(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function parseSse(text) {
  const messages = [];
  let dataLines = [];
  const flush = () => {
    if (dataLines.length === 0) return;
    const payload = dataLines.join("\n").trim();
    dataLines = [];
    if (!payload) return;
    try {
      messages.push(JSON.parse(payload));
    } catch {
      log("ignored non-JSON SSE data");
    }
  };
  for (const rawLine of text.split(/\r\n|\r|\n/)) {
    if (rawLine === "") {
      flush();
    } else if (rawLine.startsWith("data:")) {
      dataLines.push(rawLine.slice(5).replace(/^ /, ""));
    }
  }
  flush();
  return messages;
}

async function forward(message) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "user-agent": "mayaallan-mcp/" + VERSION,
  };
  if (sessionId) headers["mcp-session-id"] = sessionId;
  if (protocolVersion) headers["mcp-protocol-version"] = protocolVersion;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(message),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }

  const sid = response.headers.get("mcp-session-id");
  if (sid) sessionId = sid;

  const isRequest = message && typeof message === "object" && "id" in message && "method" in message;
  const text = await response.text();

  if (!response.ok) {
    if (isRequest) {
      send(errorFor(message.id, -32000, "Remote MCP server returned HTTP " + response.status));
    } else {
      log("remote returned HTTP", response.status, "for a notification/response");
    }
    return;
  }
  if (response.status === 202 || !text.trim()) return; // accepted notification, no body

  const contentType = response.headers.get("content-type") || "";
  let outgoing;
  if (contentType.includes("text/event-stream")) {
    outgoing = parseSse(text);
  } else {
    const parsed = JSON.parse(text);
    outgoing = Array.isArray(parsed) ? parsed : [parsed];
  }

  for (const item of outgoing) {
    if (
      message &&
      message.method === "initialize" &&
      item &&
      item.result &&
      typeof item.result.protocolVersion === "string"
    ) {
      protocolVersion = item.result.protocolVersion;
    }
    send(item);
  }
}

// Process messages in arrival order per line, but do not block later messages on
// earlier slow requests; JSON-RPC ids let the client match responses.
const pending = new Set();

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let message;
  try {
    message = JSON.parse(trimmed);
  } catch {
    send(errorFor(null, -32700, "Parse error"));
    return;
  }
  try {
    await forward(message);
  } catch (err) {
    const reason = err && err.name === "AbortError" ? "timed out" : String((err && err.message) || err);
    const isRequest = message && typeof message === "object" && "id" in message && "method" in message;
    if (isRequest) send(errorFor(message.id, -32001, "Could not reach " + ENDPOINT + ": " + reason));
    else log("forward failed:", reason);
  }
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const p = handleLine(line).finally(() => pending.delete(p));
  pending.add(p);
});
rl.on("close", async () => {
  await Promise.allSettled([...pending]);
  // Politely end a server-assigned session, if any.
  if (sessionId) {
    try {
      await fetch(ENDPOINT, { method: "DELETE", headers: { "mcp-session-id": sessionId } });
    } catch {
      /* ignore */
    }
  }
  process.exit(0);
});
process.stdout.on("error", () => {
  stdoutClosed = true;
});
