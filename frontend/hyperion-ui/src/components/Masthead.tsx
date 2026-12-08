import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const navItems = [
  { to: '#capabilities', label: 'Capabilities' },
  { to: '#workflow', label: 'Workflow' },
  { to: '#architecture', label: 'Architecture' },
  { to: '#configuration', label: 'Configuration' },
];

export default function Masthead() {
  const location = useLocation();

  return (
    <header className="border-b border-border bg-canvas sticky top-0 z-20">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 px-4 lg:px-6 py-4">
        <div className="flex items-center gap-4 min-w-0">
          <span
            className="flex items-center gap-1 text-accent font-bold text-lg shrink-0"
            aria-label="HYPERION brand mark"
          >
            &gt;_
          </span>
          <div className="min-w-0">
            <div className="font-bold text-text text-lg tracking-tight truncate">HYPERION</div>
            <div className="text-xs font-medium text-muted uppercase tracking-wider">
              Intelligence for Operations
            </div>
          </div>
        </div>

        <nav className="hidden lg:flex flex-1 lg:flex-nowrap gap-8 text-xs font-medium">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-muted hover:text-text transition-colors ${
                location.hash === item.to || location.pathname === item.to
                  ? 'text-accent'
                  : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex lg:ml-auto items-center gap-3">
          <Button variant="secondary" asChild>
            <Link to="/incidents/create">Open workspace</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
