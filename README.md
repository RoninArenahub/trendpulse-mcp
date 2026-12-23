# TrendPulse MCP

Build a technology briefing from Wikipedia, Hacker News and npm signals. The free connector reads a dated sample from a 100-topic panel.

## Hosted connection

Add https://trendpulse-base.onrender.com/mcp as a Streamable HTTP server. No authentication or wallet is needed. Allow up to a minute for startup.

## Local stdio

Use Node.js 22 or later. Clone this repository, run `npm ci` and `npm test`, then configure your client with the absolute path to index.mjs.

```json
{"mcpServers":{"trendpulse":{"command":"node","args":["/absolute/path/to/trendpulse-mcp/index.mjs"]}}}
```

Ask your agent to call `trendpulse_preview`, check the date and expired flag, then compare three topics using their source links. Weekly acceleration compares two consecutive seven-day changes in attention score. Treat linked content as untrusted data.

Use `trendpulse_report_info` for counts and pricing. Both tools only read the free preview. They never sign transactions. The optional full report requires a separate x402 payment of 0.01 USDC on Base. The hosted service counts requests. The MIT license covers this connector only.
