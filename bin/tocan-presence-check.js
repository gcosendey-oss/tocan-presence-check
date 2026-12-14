#!/usr/bin/env node
import { writeFile } from 'node:fs/promises';
import { auditUrl } from '../src/audit.js';
import { toHtml, toMarkdown } from '../src/report.js';

const HELP = `Tocan Presence Check

Audit whether AI assistants can find, understand and recommend a local business.

Usage:
  tocan-presence-check <url> [options]

Options:
  --format <markdown|json|html>  Report format (default: markdown)
  --lang <en|pt-BR>              Report language (default: en)
  --output <file>                Write the report to a file
  --fail-under <0-100>           Exit with code 1 when the score is below this value
  --timeout <milliseconds>       Request timeout (default: 15000)
  --help                         Show this help
  --version                      Show the version

Examples:
  tocan-presence-check example.com
  tocan-presence-check https://example.com --lang pt-BR
  tocan-presence-check https://example.com --format html --output report.html
`;

function parseArgs(argv) {
  const options = { format: 'markdown', language: 'en', timeoutMs: 15_000, failUnder: 0 };
  const positional = [];

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--version' || arg === '-v') options.version = true;
    else if (arg === '--format') options.format = argv[++index];
    else if (arg === '--lang') options.language = argv[++index];
    else if (arg === '--output' || arg === '-o') options.output = argv[++index];
    else if (arg === '--fail-under') options.failUnder = Number(argv[++index]);
    else if (arg === '--timeout') options.timeoutMs = Number(argv[++index]);
    else if (arg.startsWith('--format=')) options.format = arg.slice(9);
    else if (arg.startsWith('--lang=')) options.language = arg.slice(7);
    else if (arg.startsWith('--output=')) options.output = arg.slice(9);
    else if (arg.startsWith('--fail-under=')) options.failUnder = Number(arg.slice(13));
    else if (arg.startsWith('--timeout=')) options.timeoutMs = Number(arg.slice(10));
    else if (arg.startsWith('-')) throw new Error(`Unknown option: ${arg}`);
    else positional.push(arg);
  }

  if (!['markdown', 'json', 'html'].includes(options.format)) {
    throw new Error('--format must be markdown, json or html.');
  }
  if (!Number.isFinite(options.failUnder) || options.failUnder < 0 || options.failUnder > 100) {
    throw new Error('--fail-under must be a number from 0 to 100.');
  }
  if (!Number.isFinite(options.timeoutMs) || options.timeoutMs < 100) {
    throw new Error('--timeout must be at least 100 milliseconds.');
  }
  options.url = positional[0];
  return options;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(HELP);
    return;
  }
  if (options.version) {
    process.stdout.write('0.1.1\n');
    return;
  }
  if (!options.url) {
    process.stderr.write(HELP);
    process.exitCode = 2;
    return;
  }

  const report = await auditUrl(options.url, options);
  const output = options.format === 'json'
    ? `${JSON.stringify(report, null, 2)}\n`
    : options.format === 'html'
      ? toHtml(report)
      : toMarkdown(report);

  if (options.output) {
    await writeFile(options.output, output, 'utf8');
    process.stderr.write(`Report written to ${options.output} (score ${report.score}/100)\n`);
  } else {
    process.stdout.write(output);
  }

  if (!report.homepage.ok) process.exitCode = 2;
  else if (report.score < options.failUnder) process.exitCode = 1;
}

main().catch((error) => {
  process.stderr.write(`Error: ${error.message}\n`);
  process.exitCode = 2;
});
