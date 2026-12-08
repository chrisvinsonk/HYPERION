/* HYPERION terminal command logic — deterministic local demo.
   All data is illustrative simulated infrastructure data.
   No real infrastructure is accessed, no arbitrary shell commands are executed. */

export type TerminalTab = 'investigate' | 'evidence' | 'configuration';

export type CommandResult = {
  lines: string[];
  error?: boolean;
};

export const DEMO_VERSION = '0.1.0-demo';
export const SIMULATED_ENV = 'simulated-linux-01';

// ── Initial sample investigation (illustrative local-demo data) ────────────

export const INITIAL_OUTPUT: string[] = [
  'HYPERION :: LOCAL INVESTIGATION',
  `Environment: ${SIMULATED_ENV}`,
  'Mode: READ-ONLY',
  'Status: COMPLETED',
  '',
  '$ hyperion investigate "API server is responding with HTTP 502"',
  '',
  '[01] INCIDENT RECEIVED',
  '    HTTP 502 responses reported by API service.',
  '',
  '[02] INVESTIGATION PLANNED',
  '    Diagnostic tools selected based on incident context.',
  '',
  '[03] DIAGNOSTICS EXECUTED',
  '    Host identity          COMPLETED',
  '    Service health         COMPLETED',
  '    TCP port check         COMPLETED',
  '    Recent service logs    COMPLETED',
  '',
  '[04] EVIDENCE COLLECTED',
  '    Service state          Evidence recorded',
  '    Listener state         Evidence recorded',
  '    Recent logs            Evidence recorded',
  '',
  '[05] INVESTIGATION RESULT',
  '',
  '    Finding:',
  '    The simulated API service is not healthy.',
  '',
  '    Supporting evidence:',
  '    - Service health check reports a failed service state.',
  '    - TCP diagnostic reports the expected listener unavailable.',
  '    - Recent logs contain a service startup failure.',
  '',
  '    Confidence:',
  '    Based on the available simulated diagnostic evidence.',
  '',
  '[06] FINAL STATUS',
  '    Investigation completed.',
  '    No configuration was changed.',
  '    No remote resources were accessed.',
  '',
];

export const HELP_TEXT: string[] = [
  'Supported commands:',
  '  help                                Display supported commands',
  '  hyperion investigate "<incident>"   Start a simulated investigation',
  '  hyperion status                     Show simulated investigation status',
  '  hyperion tools                      Display available simulated diagnostic tools',
  '  hyperion evidence                   Display collected evidence',
  '  hyperion report                     Display the investigation report',
  '  hyperion config                     Show illustrative configuration',
  '  hyperion version                    Display demo version information',
  '  clear                               Clear terminal output',
  '',
  'Aliases: investigate, status, tools, evidence, report, config, version',
  '',
  'All diagnostics are read-only and run against a local simulated environment.',
  'No real infrastructure is accessed. No arbitrary shell commands are executed.',
  '',
];

// ── Simulated diagnostic tools ─────────────────────────────────────────────

export const SIMULATED_TOOLS: Array<{
  name: string;
  description: string;
  readOnly: boolean;
}> = [
  {
    name: 'get_host_identity',
    description: 'Return synthetic host identity for the simulated target.',
    readOnly: true,
  },
  {
    name: 'get_cpu_usage',
    description: 'Return simulated CPU usage percentage.',
    readOnly: true,
  },
  {
    name: 'get_memory_usage',
    description: 'Return simulated memory usage statistics.',
    readOnly: true,
  },
  {
    name: 'get_disk_usage',
    description: 'Return simulated disk usage statistics.',
    readOnly: true,
  },
  {
    name: 'get_service_status',
    description: 'Return simulated service state for a configured target.',
    readOnly: true,
  },
  {
    name: 'get_recent_service_logs',
    description: 'Return recent simulated service log lines.',
    readOnly: true,
  },
  {
    name: 'check_tcp_port',
    description: 'Check whether a simulated TCP port is accepting connections.',
    readOnly: true,
  },
];

// ── Simulated evidence ─────────────────────────────────────────────────────

export const SIMULATED_EVIDENCE: Array<{
  id: string;
  name: string;
  source: string;
  result: string;
  tool: string;
  params: Record<string, unknown>;
  timestamp: string;
  finding: string;
}> = [
  {
    id: 'ev-001',
    name: 'Host identity',
    source: 'Linux simulator',
    result: 'Collected',
    tool: 'get_host_identity',
    params: { target: SIMULATED_ENV },
    timestamp: '2026-12-08T10:00:01Z',
    finding: 'Confirmed simulated host identity for simulated-linux-01.',
  },
  {
    id: 'ev-002',
    name: 'Service health',
    source: 'Linux simulator',
    result: 'Failed',
    tool: 'get_service_status',
    params: { target: SIMULATED_ENV, service: 'api-service' },
    timestamp: '2026-12-08T10:00:02Z',
    finding: 'Service health check reports a failed service state.',
  },
  {
    id: 'ev-003',
    name: 'TCP port check',
    source: 'Linux simulator',
    result: 'Unavailable',
    tool: 'check_tcp_port',
    params: { target: SIMULATED_ENV, port: 8080 },
    timestamp: '2026-12-08T10:00:03Z',
    finding: 'TCP diagnostic reports the expected listener unavailable.',
  },
  {
    id: 'ev-004',
    name: 'Recent logs',
    source: 'Linux simulator',
    result: 'Startup failure',
    tool: 'get_recent_service_logs',
    params: { target: SIMULATED_ENV, service: 'api-service', lines: 50 },
    timestamp: '2026-12-08T10:00:04Z',
    finding: 'Recent logs contain a service startup failure.',
  },
];

// ── Command handlers ───────────────────────────────────────────────────────

function cmdHelp(): CommandResult {
  return { lines: [...HELP_TEXT] };
}

function cmdVersion(): CommandResult {
  return {
    lines: [
      `HYPERION CLI ${DEMO_VERSION}`,
      'Local demo — simulated investigation workspace.',
      'No real infrastructure access.',
      '',
    ],
  };
}

function cmdTools(): CommandResult {
  const lines: string[] = [
    'Available simulated diagnostic tools (read-only):',
    '',
  ];
  for (const tool of SIMULATED_TOOLS) {
    lines.push(`  ${tool.name}`);
    lines.push(`    ${tool.description}`);
    lines.push(`    Read-only: ${tool.readOnly}`);
    lines.push('');
  }
  return { lines };
}

function cmdStatus(): CommandResult {
  return {
    lines: [
      'Investigation status: COMPLETED',
      `Environment: ${SIMULATED_ENV}`,
      'Mode: READ-ONLY',
      'Tools executed: 4',
      'Evidence collected: 4',
      'Finding: Simulated API service is not healthy.',
      '',
    ],
  };
}

function cmdEvidence(): CommandResult {
  const lines: string[] = [
    'Collected evidence (simulated):',
    '',
    '| Evidence           | Source            | Result         |',
    '|--------------------|-------------------|----------------|',
  ];
  for (const e of SIMULATED_EVIDENCE) {
    lines.push(
      `| ${e.name.padEnd(20)} | ${e.source.padEnd(17)} | ${e.result.padEnd(14)} |`
    );
  }
  lines.push('');
  lines.push('Use `hyperion report` for the full investigation report.');
  lines.push('');
  return { lines };
}

function cmdReport(): CommandResult {
  return {
    lines: [
      'INVESTIGATION REPORT (simulated)',
      `Environment: ${SIMULATED_ENV}`,
      'Mode: READ-ONLY',
      'Status: COMPLETED',
      '',
      'Finding:',
      'The simulated API service is not healthy.',
      '',
      'Supporting evidence:',
      ...SIMULATED_EVIDENCE.map((e) => `- ${e.name}: ${e.finding}`),
      '',
      'Confidence:',
      'Based on the available simulated diagnostic evidence.',
      '',
      'No configuration was changed. No remote resources were accessed.',
      '',
    ],
  };
}

function cmdConfig(): CommandResult {
  return {
    lines: [
      'ILLUSTRATIVE CONFIGURATION (local demo)',
      '',
      '[llm]',
      '  provider = "openai-compatible"',
      '  base_url = "<your-model-endpoint>"',
      '  model = "<your-model-name>"',
      '',
      '[mcp]',
      '  transport = "streamable-http"',
      '  server = "linux-simulator"',
      '',
      '[policy]',
      '  mode = "read-only"',
      '',
      'This configuration is illustrative and is not saved to the backend.',
      'No real credentials or API keys are stored.',
      '',
    ],
  };
}

function cmdClear(): CommandResult {
  return { lines: [] };
}

type ParseResult = {
  command: string;
  args: string[];
};

function parseInput(input: string): ParseResult {
  const trimmed = input.trim();
  if (!trimmed) return { command: '', args: [] };
  const parts = trimmed.split(/\s+/);
  return { command: parts[0].toLowerCase(), args: parts.slice(1) };
}

export function executeCommand(input: string): CommandResult {
  const { command, args } = parseInput(input);

  if (!command) {
    return { lines: [] };
  }

  // Aliases
  const aliases: Record<string, string> = {
    investigate: 'hyperion investigate',
    status: 'hyperion status',
    tools: 'hyperion tools',
    evidence: 'hyperion evidence',
    report: 'hyperion report',
    config: 'hyperion config',
    version: 'hyperion version',
  };

  const resolved = aliases[command] ?? command;

  // Handle hyperion <subcommand>
  if (resolved === 'hyperion' || resolved.startsWith('hyperion ')) {
    const subcommand = resolved.replace('hyperion ', '') || command;

    if (subcommand === 'investigate') {
      return cmdInvestigate(args.join(' '));
    }
    if (subcommand === 'status') {
      return cmdStatus();
    }
    if (subcommand === 'tools') {
      return cmdTools();
    }
    if (subcommand === 'evidence') {
      return cmdEvidence();
    }
    if (subcommand === 'report') {
      return cmdReport();
    }
    if (subcommand === 'config') {
      return cmdConfig();
    }
    if (subcommand === 'version') {
      return cmdVersion();
    }
    return {
      lines: [
        `Unknown hyperion subcommand: ${command}`,
        'Type `help` for supported commands.',
        '',
      ],
      error: true,
    };
  }

  if (command === 'help') {
    return cmdHelp();
  }
  if (command === 'clear') {
    return cmdClear();
  }
  if (command === 'version') {
    return cmdVersion();
  }

  return {
    lines: [
      `Unknown command: ${command}`,
      'Type `help` for supported commands.',
      '',
    ],
    error: true,
  }
}

function cmdInvestigate(incident: string): CommandResult {
  const clean = incident.replace(/^["']|["']$/g, '').trim();

  if (!clean) {
    return {
      lines: [
        'Error: incident description is required.',
        'Usage: hyperion investigate "<description>"',
        '',
      ],
      error: true,
    };
  }

  const lines: string[] = [
    '',
    'HYPERION :: LOCAL INVESTIGATION',
    `Environment: ${SIMULATED_ENV}`,
    'Mode: READ-ONLY',
    `Status: INVESTIGATING`,
    '',
    `$ hyperion investigate "${clean}"`,
    '',
    '[01] INCIDENT RECEIVED',
    `    ${clean}`,
    '',
    '[02] INVESTIGATION PLANNED',
    '    Diagnostic tools selected based on incident context.',
    '',
    '[03] DIAGNOSTICS EXECUTED',
    '    Host identity          COMPLETED',
    '    Service health         COMPLETED',
    '    TCP port check         COMPLETED',
    '    Recent service logs    COMPLETED',
    '',
    '[04] EVIDENCE COLLECTED',
    '    Service state          Evidence recorded',
    '    Listener state         Evidence recorded',
    '    Recent logs            Evidence recorded',
    '',
    '[05] INVESTIGATION RESULT',
    '',
    '    Finding:',
    '    The simulated API service is not healthy.',
    '',
    '    Supporting evidence:',
    '    - Service health check reports a failed service state.',
    '    - TCP diagnostic reports the expected listener unavailable.',
    '    - Recent logs contain a service startup failure.',
    '',
    '    Confidence:',
    '    Based on the available simulated diagnostic evidence.',
    '',
    '[06] FINAL STATUS',
    '    Investigation completed.',
    '    No configuration was changed.',
    '    No remote resources were accessed.',
    '',
  ];
  return { lines };
}
