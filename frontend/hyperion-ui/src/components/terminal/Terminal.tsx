import { useCallback, useRef, useState } from 'react';
import {
  executeCommand,
  INITIAL_OUTPUT,
  type CommandResult,
} from './terminalCommands';
import TerminalTabs from './TerminalTabs';
import TerminalOutput from './TerminalOutput';
import TerminalInput from './TerminalInput';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ExecutionState =
  | 'ready'
  | 'investigating'
  | 'collecting'
  | 'analyzing'
  | 'completed'
  | 'failed';

type TerminalTab = 'investigate' | 'evidence' | 'configuration';

const stateBadgeVariant: Record<
  ExecutionState,
  'default' | 'secondary' | 'destructive' | 'success' | 'warning'
> = {
  ready: 'default',
  investigating: 'default',
  collecting: 'default',
  analyzing: 'default',
  completed: 'success',
  failed: 'destructive',
};

export default function Terminal({ className }: { className?: string }) {
  const [lines, setLines] = useState<string[]>(INITIAL_OUTPUT);
  const [activeTab, setActiveTab] = useState<TerminalTab>('investigate');
  const [executionState, setExecutionState] = useState<ExecutionState>(
    'completed'
  );
  const [inputDisabled, setInputDisabled] = useState(false);
  const [statusText, setStatusText] = useState('Ready');
  const abortControllerRef = useRef<AbortController | null>(null);

  const addOutput = useCallback((result: CommandResult) => {
    setLines((prev) => [...prev, ...result.lines]);
  }, []);

  const handleCommand = useCallback(
    (command: string) => {
      if (executionState !== 'ready' && command.toLowerCase() !== 'clear') {
        setLines((prev) => [
          ...prev,
          '',
          'An investigation is already in progress. Wait for it to complete or run `clear`.',
          '',
        ]);
        return;
      }

      const result = executeCommand(command);
      addOutput(result);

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
        setExecutionState('ready');
        setInputDisabled(false);
        return;
      }

      setInputDisabled(true);
      setExecutionState('investigating');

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
          setExecutionState('ready');
          setInputDisabled(false);
          abortControllerRef.current = null;
          return;
        }

        const stage = stages[stageIndex];
        setExecutionState(stage.state);
        setStatusText(stage.text);

        stageIndex++;

        if (stageIndex < stages.length && !controller.signal.aborted) {
          setTimeout(nextStage, stage.delay);
        } else if (!controller.signal.aborted) {
          const result = executeCommand(command);
          addOutput(result);
          setExecutionState('completed');
          setStatusText('Completed');
          setInputDisabled(false);
          abortControllerRef.current = null;
        }
      };

      setTimeout(nextStage, stages[0].delay);
    },
    [addOutput, executeCommand]
  );

  const handleClear = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLines([]);
    setExecutionState('ready');
    setInputDisabled(false);
    setStatusText('Ready');
  }, []);

  const handleCancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  return (
    <Card
      className={cn(
        'border-border shadow-none max-h-[calc(100vh-14rem)] flex flex-col overflow-hidden',
        className
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between shrink-0 pb-2">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-primary font-bold text-sm">&gt;_</span>
          <span className="text-sm font-semibold text-foreground truncate max-w-[200px]">
            HYPERION / INCIDENT INVESTIGATION
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="secondary" className="text-xs shrink-0">
            LOCAL SANDBOX
          </Badge>
          <Badge variant={stateBadgeVariant[executionState]} className="text-xs shrink-0">
            {executionState.charAt(0).toUpperCase() + executionState.slice(1)}
          </Badge>
        </div>
      </CardHeader>

      <div className="border-t border-border pt-2 flex-1 min-h-0 overflow-hidden flex flex-col">
        {/* Status announcer for screen readers */}
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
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
          className="flex flex-col gap-2 flex-1 min-h-0 overflow-hidden"
        >
          <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
            <TerminalOutput
              lines={lines}
              announce={() => {}}
              className="flex-1 min-h-0"
            />
          </div>
          <TerminalInput
            onSubmit={handleCommand}
            onClear={handleClear}
            disabled={inputDisabled}
            placeholder='Type a command (e.g. hyperion investigate "API server is responding with HTTP 502")'
          />
          {executionState !== 'ready' && (
            <Button
              variant="outline"
              size="sm"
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
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <Card className="border-border shadow-none">
            <CardContent className="p-4">
              <div className="overflow-x-auto">
                <table className="text-xs w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-2 text-muted-foreground font-medium uppercase tracking-wider">
                        Evidence
                      </th>
                      <th className="pb-2 text-muted-foreground font-medium uppercase tracking-wider">
                        Source
                      </th>
                      <th className="pb-2 text-muted-foreground font-medium uppercase tracking-wider">
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="py-3 text-foreground">Host identity</td>
                      <td className="py-3 text-muted-foreground">Linux simulator</td>
                      <td className="py-3">
                        <Badge variant="success" className="text-xs">
                          Collected
                        </Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 text-foreground">Service health</td>
                      <td className="py-3 text-muted-foreground">Linux simulator</td>
                      <td className="py-3">
                        <Badge variant="destructive" className="text-xs">
                          Failed
                        </Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 text-foreground">TCP port check</td>
                      <td className="py-3 text-muted-foreground">Linux simulator</td>
                      <td className="py-3">
                        <Badge variant="warning" className="text-xs">
                          Unavailable
                        </Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 text-foreground">Recent logs</td>
                      <td className="py-3 text-muted-foreground">Linux simulator</td>
                      <td className="py-3">
                        <Badge variant="warning" className="text-xs">
                          Startup failure
                        </Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Select an evidence entry to expand tool parameters, structured result,
                and timestamp.
              </p>
            </CardContent>
          </Card>
        </div>

        <div
          id="panel-configuration"
          role="tabpanel"
          aria-labelledby="tab-configuration"
          hidden={activeTab !== 'configuration'}
          className="flex flex-col gap-4 overflow-y-auto"
        >
          <Card className="border-border shadow-none">
            <CardHeader>
              <CardTitle className="text-xs font-bold text-primary uppercase tracking-wider">
                ILLUSTRATIVE CONFIGURATION
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <pre className="text-xs font-mono text-muted-foreground bg-background p-3 rounded border border-border overflow-x-auto">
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
              <p className="mt-4 text-xs text-muted-foreground">
                This configuration is illustrative. Inspect the actual configuration
                contract before implementing a functional editor. No real credentials
                or API keys are stored, and no secrets are rendered back to the
                browser.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Card>
  );
}
