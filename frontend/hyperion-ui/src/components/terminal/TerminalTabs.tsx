import React from 'react';

type TerminalTab = 'investigate' | 'evidence' | 'configuration';

type TerminalTabsProps = {
  activeTab: TerminalTab;
  onTabChange: (tab: TerminalTab) => void;
};

const tabLabels: Record<TerminalTab, string> = {
  investigate: 'Investigate',
  evidence: 'Evidence',
  configuration: 'Configuration',
};

const tabValues: Record<TerminalTab, string> = {
  investigate: 'tab-investigate',
  evidence: 'tab-evidence',
  configuration: 'tab-configuration',
};

const tabPanels: Record<TerminalTab, string> = {
  investigate: 'panel-investigate',
  evidence: 'panel-evidence',
  configuration: 'panel-configuration',
};

export default function TerminalTabs({
  activeTab,
  onTabChange,
}: TerminalTabsProps) {
  const tabs: TerminalTab[] = ['investigate', 'evidence', 'configuration'];

  const handleKeyDown = (
    event: React.KeyboardEvent,
    currentIndex: number
  ) => {
    const lastIndex = tabs.length - 1;
    let nextIndex = currentIndex;

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        nextIndex = currentIndex < lastIndex ? currentIndex + 1 : 0;
        break;
      case 'ArrowLeft':
        event.preventDefault();
        nextIndex = currentIndex > 0 ? currentIndex - 1 : lastIndex;
        break;
      case 'Home':
        event.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    const nextTab = tabs[nextIndex];
    onTabChange(nextTab);
    const nextEl = document.getElementById(tabValues[nextTab]);
    if (nextEl) {
      nextEl.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Investigation terminal tabs"
      className="flex border-b border-border mb-4"
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            id={tabValues[tab]}
            role="tab"
            aria-selected={isActive}
            aria-controls={tabPanels[tab]}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabChange(tab)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`px-4 py-3 text-sm font-medium border-b-2 ${
              isActive
                ? 'border-accent text-accent bg-accent-tint/30'
                : 'border-transparent text-muted hover:text-text hover:bg-raised'
            }`}
          >
            {tabLabels[tab]}
          </button>
        );
      })}
    </div>
  );
}
