import { useCallback, useRef, useState } from 'react';
import {
  executeCommand,
  INITIAL_OUTPUT,
  type CommandResult,
} from './terminalCommands';
import TerminalTabs from './TerminalTabs';
import TerminalOutput from './TerminalOutput';
import TerminalInput from './TerminalInput';
import Button from '../ui/Button';
import Panel from '../ui/Panel';
import Badge from '../ui/Badge';

type ExecutionState =
  | 'ready'
  | 'investigating'
  | 'collecting'
  | 'analyzing'
  | 'completed'
  | 'failed';

export default function Terminal() {
  const [lines, setLines] = useState<string[]>(INITIAL_OUTPUT);
  const [activeTab, setActiveTab] = useState<'investigate' | 'evidence' | 'configuration'>(
    'investigate'
  );
  const [executionState, setExecutionState] = useState<ExecutionState>('completed');
  const [inputDisabled, setInputDisabled] = useState(false);
  const [statusText, setStatusText] = useState('Ready');
  const abortControllerRef = useRef<AbortController | null>(null);
  const announcementRef = useRef<string>('');

  const announce = useCallback((message: string) => {
    announcementRef.current = message;
  }, []);

  const addOutput = useCallback((result: CommandResult) => {
    setLines((prev) => [...prev, ...result.lines]);
    if (result.error) {
      announce(`Error: ${result.lines.join(' ')}`);
    } else if (result.lines.length > 0) {
      announce(result.lines[result.lines.length - 1]);
    }
  }, [announce]);

  const handleCommand = useCallback(
    (command: string) => {
      if (executionState !== 'ready' && command.toLowerCase() !== 'clear') {
        // Prevent overlapping investigations; allow clear/cancel during run.
        setLines((prev) => [
          ...prev,
          '',
          'An investigation is already in progress. Wait for it to complete or run `clear`.',
          '',
        ]);
        announce('An investigation is already in progress.');
        return;
      }

      const result = executeCommand(command);
      addOutput(result);

      // If this is an investigation command, simulate execution states.
      if (
        command.toLowerCase().startsWith('hyperion investigate') ||
        command.toLowerCase() === 'investigate'
      ) {
        runSimulatedInvestigation(command);
      }
    },
    [executionState, addOutput]
  );

  const runSimulatedInvestigation = useCallback(
    (command: string) => {
      // Extract incident description.
      const match = command.match(/hyperion investigate\s+"([^"]*)"/i);
      const incident = match ? match[1] : command.replace(/hyperion\s*investigate\s*/i, '').trim();

      if (!incident) {
        setLines((prev) => [
          ...prev,
          '',
          'Error: incident description is required.',
          'Usage: hyperion investigate "<description>"',
          '',
        ]);
        announce('Incident description is required.');
        setExecutionState('ready');
        setInputDisabled(false);
        return;
      }

      setInputDisabled(true);
      setExecutionState('investigating');
      announce('Investigation started.');

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const stages: Array<{ state: ExecutionState; text: string; delay: number }> = [
        { state: 'investigating', text: 'Investigating...', delay: 400 },
        { state: 'collecting', text: 'Collecting evidence...', delay: 800 },
        { state: 'analyzing', text: 'Analyzing findings...', delay: 1200 },
        { state: 'completed', text: 'Investigation completed.', delay: 1600 },
      ];

      let stageIndex = 0;

      const nextStage = () => {
        if (controller.signal.aborted) {
          setLines((prev) => [
            ...prev,
            '',
            'Investigation cancelled by user.',
            'Controls restored.',
            '',
          ]);
          announce('Investigation cancelled.');
          setExecutionState('ready');
          setInputDisabled(false);
          abortControllerRef.current = null;
          return;
        }

        const stage = stages[stageIndex];
        setExecutionState(stage.state);
        setStatusText(stage.text);
        announce(stage.text);

        stageIndex++;

        if (stageIndex < stages.length && !controller.signal.aborted) {
          setTimeout(nextStage, stage.delay);
        } else if (!controller.signal.aborted) {
          // Add the investigation output.
          const result = executeCommand(command);
          addOutput(result);
          setExecutionState('completed');
          setStatusText('Completed');
          announce('Investigation completed. Evidence recorded.');
          setInputDisabled(false);
          abortControllerRef.current = null;
        }
      };

      setTimeout(nextStage, stages[0].delay);
    },
    [addOutput, executeCommand]
  );

  const handleClear = useCallback(() => {
    // Cancel any in-progress investigation.
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLines([]);
    setExecutionState('ready');
    setInputDisabled(false);
    setStatusText('Ready');
    announce('Terminal cleared.');
  }, []);

  const handleCancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  const stateBadgeVariant: Record<ExecutionState, 'ok' | 'warn' | 'error' | 'info' | 'muted'> =
    {
      ready: 'info',
      investigating: 'info',
      collecting: 'info',
      analyzing: 'info',
      completed: 'ok',
      failed: 'error',
    };

  return (
    <Panel raised className="max-w-4xl">
      <div className="flex flex-col gap-4">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <span className="text-accent font-bold text-sm">&gt;_</span>
            <span className="text-sm font-semibold text-text">HYPERION / INCIDENT INVESTIGATION</span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="muted">LOCAL SANDBOX</Badge>
            <Badge variant={stateBadgeVariant[executionState]}>
              {executionState.charAt(0).toUpperCase() + executionState.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Status announcer for screen readers */}
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {statusText}
        </div>

        {/* Tabs */}
        <TerminalTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab panels */}
        <div
          id="panel-investigate"
          role="tabpanel"
          aria-labelledby="tab-investigate"
          hidden={activeTab !== 'investigate'}
          className="flex flex-col gap-4"
        >
          <TerminalOutput
            lines={lines}
            announce={announce}
          />
          <TerminalInput
            onSubmit={handleCommand}
            onClear={handleClear}
            disabled={inputDisabled}
            placeholder='Type a command (e.g. hyperion investigate "API server is responding with HTTP 502")'
          />
          {executionState !== 'ready' && (
            <Button
              variant="secondary"
              onClick={handleCancel}
              disabled={inputDisabled}
            >
              Cancel investigation
            </Button>
          )}
        </div>

        <div
          id="panel-evidence"
          role="tabpanel"
          aria-labelledby="tab-evidence"
          hidden={activeTab !== 'evidence'}
          className="flex flex-col gap-4"
        >
          <TerminalOutput
            lines={[
              '| Evidence           | Source            | Result         |',
              '|--------------------|-------------------|----------------|',
              '| Host identity      | Linux simulator   | Collected      |',
              '| Service health     | Linux simulator   | Failed         |',
              '| TCP port check     | Linux simulator   | Unavailable    |',
              '| Recent logs        | Linux simulator   | Startup failure|',
              '',
              'Select an evidence entry to expand tool parameters, structured result, and timestamp.',
              '',
            ]}
            announce={announce}
          />
        </div>

        <div
          id="panel-configuration"
          role="tabpanel"
          aria-labelledby="tab-configuration"
          hidden={activeTab !== 'configuration'}
          className="flex flex-col gap-4"
        >
          <Panel padded>
            <h3 className="text-sm font-semibold text-text mb-2">ILLUSTRATIVE CONFIGURATION</h3>
            <pre className="text-xs font-mono text-muted bg-canvas p-3 rounded border border-border overflow-x-auto">
              {[`[llm]
  provider = "openai-compatible"
  base_url = "<your-model-endpoint>"
  model = "<your-model-name>"

[mcp]
  transport = "streamable-http"
  server = "linux-simulator"

[policy]
  mode = "read-only"`].join('\n')}
            </pre>
            <p className="text-xs text-muted mt-3">
              This configuration is illustrative and is not saved to the backend.
              No real credentials or API keys are stored.
            </p>
          </Panel>
        </div>
      </div>
    </Panel>
  );
}
