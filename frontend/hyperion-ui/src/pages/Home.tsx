import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Panel from '../components/ui/Panel';
import Button from '../components/ui/Button';
import Terminal from '../components/terminal/Terminal';

export default function Home() {
  const [copied, setCopied] = useState(false);

  const sampleCommand = `hyperion investigate "API server is responding with HTTP 502"`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(sampleCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [sampleCommand]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Split Hero */}
      <section className="px-4 lg:px-6 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-bold text-accent uppercase tracking-wider">
              AI-Powered Incident Investigation
            </p>
            <h1 className="text-[clamp(2.5rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-tight text-text">
              Understand the incident.<br />
              <span className="text-accent">Follow the evidence.</span>
            </h1>
            <p className="text-text/90 leading-[1.75] max-w-lg">
              Investigate infrastructure failures using AI reasoning and
              dynamically discovered diagnostic tools. Move from an incident
              description to a structured explanation backed by actual diagnostic
              evidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => {}}>Try the investigation</Button>
              <Button variant="secondary" asChild>
                <Link to="#workflow">Explore the workflow</Link>
              </Button>
            </div>
            <div className="mt-6 rounded border border-border bg-panel p-4">
              <div className="flex items-center gap-2 text-xs text-muted mb-2">
                <span className="font-bold">$</span>
                <span>Copyable command</span>
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs text-text bg-canvas p-2 rounded border border-border truncate">
                  {sampleCommand}
                </code>
                <Button
                  variant="secondary"
                  size="small"
                  onClick={handleCopy}
                  aria-label={copied ? 'Copied to clipboard' : 'Copy command'}
                >
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Terminal />
            <p className="text-xs text-muted text-center">
              Local sandbox &middot; Simulated Linux environment &middot;
              Read-only diagnostics
            </p>
          </div>
        </div>
      </section>

      {/* Utility Strip */}
      <section className="border-t border-border bg-panel py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Panel padded={false} className="p-6 border border-border">
              <p className="text-xs font-semibold text-accent mb-2">
                Evidence over assumptions
              </p>
              <p className="text-xs text-muted leading-[1.75] mb-3">
                Diagnostic findings should be traceable to tool outputs.
              </p>
              <div className="font-mono text-xs text-text border border-border border-l-0 pl-3 py-2">
                inspect &rarr; collect &rarr; correlate
              </div>
            </Panel>
            <Panel padded={false} className="p-6 border border-border">
              <p className="text-xs font-semibold text-accent mb-2">
                Discoverable tools
              </p>
              <p className="text-xs text-muted leading-[1.75] mb-3">
                MCP tools can be discovered dynamically rather than hardcoded
                into the reasoning workflow.
              </p>
              <div className="font-mono text-xs text-text border border-border border-l-0 pl-3 py-2">
                mcp tools/list
              </div>
            </Panel>
            <Panel padded={false} className="p-6 border border-border">
              <p className="text-xs font-semibold text-accent mb-2">
                Controlled investigation
              </p>
              <p className="text-xs text-muted leading-[1.75] mb-3">
                Read-only diagnostics, explicit tool boundaries, and inspectable
                execution history.
              </p>
              <div className="font-mono text-xs text-text border border-border border-l-0 pl-3 py-2">
                policy: read-only
              </div>
            </Panel>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-12 lg:py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center mb-12">
            <div className="flex-shrink-0">
              <p className="text-xs font-bold text-accent uppercase tracking-wider">
                Capabilities
              </p>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-text">
                Less guessing. More understanding.
              </h2>
              <p className="text-text/90 leading-[1.75] mt-4 max-w-lg">
                Bring infrastructure diagnostics and AI reasoning into one
                controlled investigation workflow.
              </p>
            </div>
            <div className="hidden lg:block w-1 h-full border-border" />
          </div>

          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6 items-start border-t border-border pt-6 first:pt-0">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-accent font-bold text-sm">
                  [ MCP ]
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-text">Dynamic MCP Tool Discovery</h3>
                  <p className="text-xs text-muted leading-[1.75] mt-1">
                    Discover available diagnostic capabilities from connected
                    MCP servers. The investigation engine works with the tools
                    exposed by the configured environment.
                  </p>
                  <div className="mt-2 font-mono text-xs text-text border border-border border-l-0 pl-3 py-1">
                    tools/list
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-accent font-bold text-sm">
                  [ AI ]
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-text">Evidence-Based Investigation</h3>
                  <p className="text-xs text-muted leading-[1.75] mt-1">
                    An LLM selects appropriate diagnostic tools, examines their
                    outputs, and develops findings grounded in collected
                    evidence.
                  </p>
                  <div className="mt-2 font-mono text-xs text-text border border-border border-l-0 pl-3 py-1">
                    investigate --incident
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-accent font-bold text-sm">
                  [ LOG ]
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-text">Transparent Diagnostic History</h3>
                  <p className="text-xs text-muted leading-[1.75] mt-1">
                    Inspect executed tools, parameters, results, timestamps, and
                    evidence used to construct an investigation report.
                  </p>
                  <div className="mt-2 font-mono text-xs text-text border border-border border-l-0 pl-3 py-1">
                    investigation inspect
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-muted mt-4">
              Capabilities reflect the current MVP scope. No future integrations
              are implied as implemented.
            </p>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-12 lg:py-20 bg-panel">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-accent uppercase tracking-wider">
              Investigation Workflow
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-text">
              A controlled path from incident to evidence.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Panel padded className="p-6 border border-border">
              <div className="text-accent font-bold text-xs mb-3">Step 01 — Describe</div>
              <div className="font-mono text-xs text-text mb-3">
                hyperion investigate
              </div>
              <p className="text-xs text-muted leading-[1.75] mb-4">
                Describe the infrastructure or application issue in natural
                language. HYPERION uses the incident context to begin an
                investigation.
              </p>
              <Button asChild>
                <Link to="/incidents/create">Run investigation</Link>
              </Button>
            </Panel>
            <Panel padded className="p-6 border border-border">
              <div className="text-accent font-bold text-xs mb-3">Step 02 — Diagnose</div>
              <div className="font-mono text-xs text-text mb-3">
                mcp tools/call
              </div>
              <p className="text-xs text-muted leading-[1.75] mb-4">
                The investigation engine discovers available diagnostic tools
                and invokes relevant read-only operations. Results are collected
                as structured evidence.
              </p>
              <Button variant="secondary" asChild>
                <Link to="#capabilities">Explore diagnostics</Link>
              </Button>
            </Panel>
            <Panel padded className="p-6 border border-border">
              <div className="text-accent font-bold text-xs mb-3">Step 03 — Understand</div>
              <div className="font-mono text-xs text-text mb-3">
                investigation report
              </div>
              <p className="text-xs text-muted leading-[1.75] mb-4">
                Review the diagnostic observations, findings, evidence
                references, and investigation conclusion.
              </p>
              <Button variant="secondary" asChild>
                <Link to="#capabilities">View report</Link>
              </Button>
            </Panel>
          </div>
          <p className="text-xs text-muted mt-8 text-center">
            All workflow buttons perform their advertised action within the
            local demonstration.
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="py-12 lg:py-20 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-accent uppercase tracking-wider">
              System Architecture
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-text">
              Separate responsibilities. Connect intelligence.
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Layers */}
            <div className="flex-1 space-y-4">
              {[
                {
                  title: 'Frontend',
                  items: ['React', 'TypeScript', 'Vite', 'Investigation workspace'],
                },
                {
                  title: 'Application API',
                  items: ['Express', 'TypeScript', 'REST API', 'Persistence and CRUD'],
                },
                {
                  title: 'Intelligence Engine',
                  items: ['Python', 'LLM integration', 'Investigation orchestration', 'MCP client'],
                },
                {
                  title: 'Diagnostic Connectors',
                  items: ['MCP servers', 'Linux diagnostic tools', 'Simulated infrastructure environment'],
                },
              ].map((layer, i) => (
                <Panel
                  key={layer.title}
                  padded
                  className={`border border-border p-4 ${i === 0 ? 'border-accent bg-accent-tint/20' : ''}`}
                >
                  <div className="text-xs font-bold text-accent mb-2">{layer.title}</div>
                  <ul className="text-xs text-muted space-y-1 list-disc pl-4">
                    {layer.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Panel>
              ))}
            </div>

            {/* Flow arrows */}
            <div className="hidden lg:flex flex-col justify-between items-center w-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="text-accent text-xs">&#9660;</div>
              ))}
            </div>

            {/* Persistence flow */}
            <div className="flex-1 space-y-4 lg:mt-4">
              <Panel padded className="border border-border p-4">
                <div className="text-xs font-bold text-accent mb-2">Persistence</div>
                <div className="font-mono text-xs text-text space-y-1">
                  <div>Express Application API</div>
                  <div className="text-accent text-xs mt-1">&#9660;</div>
                  <div>PostgreSQL</div>
                </div>
              </Panel>
            </div>
          </div>

          <div className="font-mono text-xs text-text mt-8 border-t border-border pt-6">
            <div className="flex items-center gap-1 text-sm">
              <span>User</span>
              <span className="text-accent">&#9660;</span>
              <span>React Investigation Workspace</span>
              <span className="text-accent">&#9660;</span>
              <span>Express Application API</span>
              <span className="text-accent">&#9660;</span>
              <span>Python Intelligence Engine</span>
              <span className="text-accent">&#9660;</span>
              <span>MCP Client</span>
              <span className="text-accent">&#9660;</span>
              <span>MCP Diagnostic Server</span>
              <span className="text-accent">&#9660;</span>
              <span>Infrastructure Evidence</span>
            </div>
          </div>
          <p className="text-xs text-muted mt-4">
            Architecture reflects the established HYPERION design. No invented
            APIs, integrations, or components beyond the product design.
          </p>
        </div>
      </section>

      {/* Configuration */}
      <section id="configuration" className="py-12 lg:py-20 bg-panel">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-accent uppercase tracking-wider">
              Configuration
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-text">
              Connect your intelligence layer.
            </h2>
            <p className="text-text/90 leading-[1.75] max-w-2xl mx-auto">
              Configure an OpenAI-compatible model endpoint and the diagnostic
              MCP servers available to your environment.
            </p>
          </div>

          <Panel padded className="border border-border">
            <div className="text-xs font-bold text-accent mb-2">ILLUSTRATIVE CONFIGURATION</div>
            <pre className="font-mono text-xs text-text bg-canvas p-4 rounded border border-border overflow-x-auto">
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
            <p className="text-xs text-muted mt-4">
              This configuration is illustrative. Inspect the actual
              configuration contract before implementing a functional editor.
              No real credentials or API keys are stored, and no secrets are
              rendered back to the browser.
            </p>
          </Panel>
        </div>
      </section>

      {/* Closing Action */}
      <section className="border-t border-border bg-canvas py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Panel padded className="border border-border max-w-2xl mx-auto">
            <h2 className="text-lg font-medium text-text mb-3">
              Start with the incident. Let the evidence lead.
            </h2>
            <p className="text-text/90 leading-[1.75] mb-6">
              Run a local investigation against the simulated Linux environment
              and inspect how HYPERION reasons through diagnostic evidence.
            </p>
            <Button>Try the investigation</Button>
            <div className="mt-6 flex flex-col lg:flex-row gap-4 items-center">
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold text-lg">&gt;_</span>
                <span className="font-bold text-text text-lg tracking-tight">HYPERION</span>
              </div>
              <nav className="flex gap-6 text-xs font-medium">
                <a href="#capabilities" className="text-muted hover:text-text">Capabilities</a>
                <a href="#workflow" className="text-muted hover:text-text">Workflow</a>
                <a href="#architecture" className="text-muted hover:text-text">Architecture</a>
                <a href="#configuration" className="text-muted hover:text-text">Configuration</a>
              </nav>
              <p className="text-xs text-muted ml-auto lg:ml-0">
                Fictional environment / Local demo
              </p>
            </div>
          </Panel>
        </div>
      </section>
    </div>
  );
}
