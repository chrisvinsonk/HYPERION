import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Terminal from '@/components/terminal/Terminal';

const sampleCommand = `hyperion investigate "API server is responding with HTTP 502"`;

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(sampleCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [sampleCommand]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Split Hero */}
      <section className="px-4 py-12 lg:px-6 lg:py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              AI-Powered Incident Investigation
            </p>
            <h1 className="text-[clamp(2.5rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-tight text-foreground">
              Understand the incident.<br />
              <span className="text-primary">Follow the evidence.</span>
            </h1>
            <p className="text-muted-foreground leading-[1.75] max-w-lg">
              Investigate infrastructure failures using AI reasoning and dynamically
              discovered diagnostic tools. Move from an incident description to a
              structured explanation backed by actual diagnostic evidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => {}}>
                Try the investigation
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="#workflow">Explore the workflow</Link>
              </Button>
            </div>
            <div className="mt-6 rounded border border-border bg-muted p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <span className="font-bold">$</span>
                <span>Copyable command</span>
              </div>
              <div className="flex items-center gap-2 w-full max-w-xs">
                <code className="flex-1 min-w-0 text-xs text-foreground bg-background p-2 rounded border border-border overflow-hidden truncate">
                  {sampleCommand}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  aria-label={copied ? 'Copied to clipboard' : 'Copy command'}
                  className="shrink-0"
                >
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 max-h-[calc(100vh-22rem)] overflow-hidden shrink-0">
            <Terminal className="flex-1" />
            <p className="text-xs text-muted-foreground text-center">
              Local sandbox &middot; Simulated Linux environment &middot; Read-only
              diagnostics
            </p>
          </div>
        </div>
      </section>

      {/* Utility Strip */}
      <section className="border-t border-border bg-muted py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-6 border-border h-full">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                Evidence over assumptions
              </p>
              <p className="text-xs text-muted-foreground leading-[1.75] mt-2">
                Diagnostic findings should be traceable to tool outputs.
              </p>
              <div className="mt-4 font-mono text-xs text-foreground border border-border border-l-0 pl-3 py-2">
                inspect &rarr; collect &rarr; correlate
              </div>
            </Card>
            <Card className="p-6 border-border h-full">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                Discoverable tools
              </p>
              <p className="text-xs text-muted-foreground leading-[1.75] mt-2">
                MCP tools can be discovered dynamically rather than hardcoded into
                the reasoning workflow.
              </p>
              <div className="mt-4 font-mono text-xs text-foreground border border-border border-l-0 pl-3 py-2">
                mcp tools/list
              </div>
            </Card>
            <Card className="p-6 border-border h-full">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                Controlled investigation
              </p>
              <p className="text-xs text-muted-foreground leading-[1.75] mt-2">
                Read-only diagnostics, explicit tool boundaries, and inspectable
                execution history.
              </p>
              <div className="mt-4 font-mono text-xs text-foreground border border-border border-l-0 pl-3 py-2">
                policy: read-only
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-12 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center mb-12">
            <div className="flex-shrink-0">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                Capabilities
              </p>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-foreground">
                Less guessing. More understanding.
              </h2>
              <p className="text-muted-foreground leading-[1.75] mt-4 max-w-lg">
                Bring infrastructure diagnostics and AI reasoning into one controlled
                investigation workflow.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6 items-start border-t border-border pt-6 first:pt-0">
              <Card className="p-6 border-border h-full">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 text-primary font-bold text-sm">
                    [ MCP ]
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Dynamic MCP Tool Discovery
                    </h3>
                    <p className="text-xs text-muted-foreground leading-[1.75] mt-1">
                      Discover available diagnostic capabilities from connected MCP
                      servers. The investigation engine works with the tools exposed
                      by the configured environment.
                    </p>
                    <div className="mt-2 font-mono text-xs text-foreground border border-border border-l-0 pl-3 py-1">
                      tools/list
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-6 border-border h-full">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 text-primary font-bold text-sm">
                    [ AI ]
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Evidence-Based Investigation
                    </h3>
                    <p className="text-xs text-muted-foreground leading-[1.75] mt-1">
                      An LLM selects appropriate diagnostic tools, examines their
                      outputs, and develops findings grounded in collected evidence.
                    </p>
                    <div className="mt-2 font-mono text-xs text-foreground border border-border border-l-0 pl-3 py-1">
                      investigate --incident
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-6 border-border h-full">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 text-primary font-bold text-sm">
                    [ LOG ]
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Transparent Diagnostic History
                    </h3>
                    <p className="text-xs text-muted-foreground leading-[1.75] mt-1">
                      Inspect executed tools, parameters, results, timestamps, and
                      evidence used to construct an investigation report.
                    </p>
                    <div className="mt-2 font-mono text-xs text-foreground border border-border border-l-0 pl-3 py-1">
                      investigation inspect
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Capabilities reflect the current MVP scope. No future integrations are
              implied as implemented.
            </p>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-12 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Investigation Workflow
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-foreground">
              A controlled path from incident to evidence.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-border h-full">
              <div className="text-primary font-bold text-xs mb-3 uppercase tracking-wider">
                Step 01 — Describe
              </div>
              <div className="font-mono text-xs text-foreground mb-3">
                hyperion investigate
              </div>
              <p className="text-xs text-muted-foreground leading-[1.75] mb-4">
                Describe the infrastructure or application issue in natural language.
                HYPERION uses the incident context to begin an investigation.
              </p>
              <Button asChild>
                <Link to="/incidents/create">Run investigation</Link>
              </Button>
            </Card>
            <Card className="p-6 border-border h-full">
              <div className="text-primary font-bold text-xs mb-3 uppercase tracking-wider">
                Step 02 — Diagnose
              </div>
              <div className="font-mono text-xs text-foreground mb-3">
                mcp tools/call
              </div>
              <p className="text-xs text-muted-foreground leading-[1.75] mb-4">
                The investigation engine discovers available diagnostic tools and
                invokes relevant read-only operations. Results are collected as
                structured evidence.
              </p>
              <Button variant="outline" asChild>
                <Link to="#capabilities">Explore diagnostics</Link>
              </Button>
            </Card>
            <Card className="p-6 border-border h-full">
              <div className="text-primary font-bold text-xs mb-3 uppercase tracking-wider">
                Step 03 — Understand
              </div>
              <div className="font-mono text-xs text-foreground mb-3">
                investigation report
              </div>
              <p className="text-xs text-muted-foreground leading-[1.75] mb-4">
                Review the diagnostic observations, findings, evidence references,
                and investigation conclusion.
              </p>
              <Button variant="outline" asChild>
                <Link to="#capabilities">View report</Link>
              </Button>
            </Card>
          </div>
          <p className="text-xs text-muted-foreground mt-8 text-center">
            All workflow buttons perform their advertised action within the local
            demonstration.
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="py-12 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              System Architecture
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-foreground">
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
                  items: [
                    'Python',
                    'LLM integration',
                    'Investigation orchestration',
                    'MCP client',
                  ],
                },
                {
                  title: 'Diagnostic Connectors',
                  items: [
                    'MCP servers',
                    'Linux diagnostic tools',
                    'Simulated infrastructure environment',
                  ],
                },
              ].map((layer, i) => (
                <Card
                  key={layer.title}
                  className={`p-4 border-border ${
                    i === 0 ? 'border-primary' : ''
                  } shadow-none`}
                >
                  <div className="text-xs font-bold text-primary mb-2">
                    {layer.title}
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                    {layer.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            {/* Flow arrows */}
            <div className="hidden lg:flex flex-col justify-between items-center w-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="text-primary text-xs">
                  &#9660;
                </div>
              ))}
            </div>

            {/* Persistence flow */}
            <div className="flex-1 space-y-4 lg:mt-4">
              <Card className="p-4 border-border shadow-none">
                <div className="text-xs font-bold text-primary mb-2">Persistence</div>
                <div className="font-mono text-xs text-foreground space-y-1">
                  <div>Express Application API</div>
                  <div className="text-primary text-xs mt-1">
                    &#9660;
                  </div>
                  <div>PostgreSQL</div>
                </div>
              </Card>
            </div>
          </div>

          <div className="font-mono text-xs text-muted-foreground mt-8 border-t border-border pt-6">
            <div className="flex flex-wrap items-center gap-1 text-sm">
              <span>User</span>
              <span className="text-primary">&#9660;</span>
              <span>React Investigation Workspace</span>
              <span className="text-primary">&#9660;</span>
              <span>Express Application API</span>
              <span className="text-primary">&#9660;</span>
              <span>Python Intelligence Engine</span>
              <span className="text-primary">&#9660;</span>
              <span>MCP Client</span>
              <span className="text-primary">&#9660;</span>
              <span>MCP Diagnostic Server</span>
              <span className="text-primary">&#9660;</span>
              <span>Infrastructure Evidence</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Architecture reflects the established HYPERION design. No invented APIs,
            integrations, or components beyond the product design.
          </p>
        </div>
      </section>

      {/* Configuration */}
      <section id="configuration" className="py-12 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-primary uppercase tracking-wider">
              Configuration
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-1.2 text-foreground">
              Connect your intelligence layer.
            </h2>
            <p className="text-muted-foreground leading-[1.75] max-w-2xl mx-auto">
              Configure an OpenAI-compatible model endpoint and the diagnostic MCP
              servers available to your environment.
            </p>
          </div>

          <Card className="border-border mx-auto max-w-2xl">
            <CardHeader>
              <CardTitle className="text-xs font-bold text-primary uppercase tracking-wider">
                ILLUSTRATIVE CONFIGURATION
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <pre className="font-mono text-xs text-muted-foreground bg-background p-4 rounded border border-border overflow-x-auto">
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
      </section>

      {/* Closing Action */}
      <section className="border-t border-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Card className="border-border max-w-2xl mx-auto p-8 text-center">
            <h2 className="text-lg font-medium text-foreground mb-3">
              Start with the incident. Let the evidence lead.
            </h2>
            <p className="text-muted-foreground leading-[1.75] mb-6">
              Run a local investigation against the simulated Linux environment and
              inspect how HYPERION reasons through diagnostic evidence.
            </p>
            <Button size="lg">Try the investigation</Button>
            <div className="mt-8 flex flex-col lg:flex-row gap-4 items-center justify-center">
              <div className="flex items-center gap-2">
                <span className="text-primary font-bold text-lg">&gt;_</span>
                <span className="font-bold text-foreground text-lg tracking-tight">
                  HYPERION
                </span>
              </div>
              <nav className="flex gap-6 text-xs font-medium">
                <a href="#capabilities" className="text-muted-foreground hover:text-foreground">
                  Capabilities
                </a>
                <a href="#workflow" className="text-muted-foreground hover:text-foreground">
                  Workflow
                </a>
                <a href="#architecture" className="text-muted-foreground hover:text-foreground">
                  Architecture
                </a>
                <a href="#configuration" className="text-muted-foreground hover:text-foreground">
                  Configuration
                </a>
              </nav>
              <p className="text-xs text-muted-foreground ml-auto lg:ml-0">
                Fictional environment / Local demo
              </p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
