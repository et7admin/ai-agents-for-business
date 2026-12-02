#!/usr/bin/env node
// stdio transport for the Skills over MCP server (revision 2026-07-28 + legacy initialize fallback).
// Reads newline-delimited JSON-RPC messages from stdin and writes JSON-RPC responses to stdout.
// Never writes non-MCP output to stdout; diagnostics go to stderr only.
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ERROR_CODES,
  buildSkillIndex,
  createHandler,
  makeErrorResponse,
} from './index.mjs';

export function attachStdio({
  input = process.stdin,
  output = process.stdout,
  error = process.stderr,
  handler,
}) {
  if (!handler) {
    throw new Error('attachStdio requires a handler');
  }

  const state = { legacy: false };
  let buffer = '';

  function writeMessage(message) {
    // JSON.stringify escapes all embedded newlines so each message is strictly one line.
    output.write(`${JSON.stringify(message)}\n`);
  }

  function processLine(rawLine) {
    const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
    if (line.trim().length === 0) return;

    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      writeMessage(makeErrorResponse(undefined, ERROR_CODES.PARSE_ERROR, 'Parse error'));
      return;
    }

    const outcome = handler.handleMessageWithStatus(parsed, state);
    if (outcome.legacyInitialized) {
      state.legacy = true;
    }
    if (outcome.response !== null) {
      writeMessage(outcome.response);
    }
  }

  output.on('error', (err) => {
    if (err && err.code !== 'EPIPE') {
      error.write(`stdio output error: ${err.message}\n`);
    }
  });

  input.setEncoding('utf8');
  input.on('data', (chunk) => {
    buffer += chunk;
    let newlineIndex = buffer.indexOf('\n');
    while (newlineIndex !== -1) {
      const line = buffer.slice(0, newlineIndex);
      buffer = buffer.slice(newlineIndex + 1);
      processLine(line);
      newlineIndex = buffer.indexOf('\n');
    }
  });

  input.on('end', () => {
    if (buffer.length > 0) {
      const remaining = buffer;
      buffer = '';
      processLine(remaining);
    }
  });

  return { state };
}

function isMainModule(metaUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(metaUrl));
  } catch {
    return resolve(process.argv[1]) === fileURLToPath(metaUrl);
  }
}

if (isMainModule(import.meta.url)) {
  try {
    const index = buildSkillIndex();
    const handler = createHandler(index);
    attachStdio({ handler });
  } catch (err) {
    process.stderr.write(`Failed to start skills-mcp stdio server: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  }
}
