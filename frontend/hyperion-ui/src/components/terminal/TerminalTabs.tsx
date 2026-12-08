import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

type TerminalTab = 'investigate' | 'evidence' | 'configuration';

const tabLabels: Record<TerminalTab, string> = {
  investigate: 'Investigate',
  evidence: 'Evidence',
  configuration: 'Configuration',
};

export default function TerminalTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: TerminalTab;
  onTabChange: (tab: TerminalTab) => void;
}) {
  const tabs: TerminalTab[] = ['investigate', 'evidence', 'configuration'];

  return (
    <Tabs
      defaultValue={activeTab}
      onValueChange={(value) => onTabChange(value as TerminalTab)}
      className="flex border-b border-border mb-6"
    >
      <TabsList className="flex w-full items-center justify-center gap-1">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className={`flex flex-col items-center justify-center gap-0.5 px-3 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring data-[state=active]:bg-raised data-[state=active]:text-primary data-[state=active]:shadow-sm`}
          >
            {tabLabels[tab]}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="investigate" className="pt-0">
        <div className="sr-only">Investigate tab: enter an incident description to start a simulated investigation.</div>
      </TabsContent>
      <TabsContent value="evidence" className="pt-0">
        <div className="sr-only">Evidence tab: structured list of collected diagnostic evidence with expandable details.</div>
      </TabsContent>
      <TabsContent value="configuration" className="pt-0">
        <div className="sr-only">Configuration tab: illustrative local demo configuration.</div>
      </TabsContent>
    </Tabs>
  );
}
