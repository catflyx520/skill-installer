// What the page is told when a tool's own command is not on this computer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listPlugins } from '../src/plugins.mjs';

test('a tool that is not installed is named in plain English, whatever language the system uses', async () => {
  process.env.SKILL_INSTALLER_CLAUDE_BIN = 'no-such-tool-xyz';
  process.env.SKILL_INSTALLER_CODEX_BIN = 'no-such-tool-xyz';
  const found = await listPlugins();
  assert.match(found.claude.error, /The "claude" command was not found/);
  assert.match(found.codex.error, /The "codex" command was not found/);
});
