// Copyright The QA-AI-STLC Authors
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const repoRoot = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..');
const readText = (...segments) => readFileSync(join(repoRoot, ...segments), 'utf8');

describe('credential guidance for the engine environment', () => {
  it('tells a Codex run to list the variable name in env_vars', () => {
    const skill = readText('adapters', 'codex-plugin', 'skills', 'qa-start', 'SKILL.md');

    expect(skill).toContain('`env_vars`');
    expect(skill).toContain('restart Codex from that');
  });

  it('keeps the Codex-only instruction out of the Claude Code plugin', () => {
    const skill = readText('adapters', 'claude-plugin', 'skills', 'qa-start', 'SKILL.md');

    expect(skill).not.toContain('env_vars');
    expect(skill).toContain('Never persist the value');
  });

  it('shows the env_vars line in the Codex plugin README', () => {
    const readme = readText('adapters', 'codex-plugin', 'README.md');

    expect(readme).toContain('[mcp_servers.qa-ai-stlc]');
    expect(readme).toContain('env_vars = ["QA_ADMIN_PASSWORD"]');
  });
});
