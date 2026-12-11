---
'@qa-ai-stlc/mcp-server': patch
---

In a Codex run, `qa-start` tells the operator to add an identity's `QA_*` variable name to `env_vars` of the engine's `config.toml` table and restart Codex from the shell that holds the value, never to persist it. The Codex plugin README shows the `env_vars` line.
