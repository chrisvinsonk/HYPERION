import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/llm-connections', label: 'LLM Connections' },
  { to: '/mcp-connections', label: 'MCP Connections' },
  { to: '/incidents', label: 'Incidents' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <span className="rounded-md bg-slate-900 px-2 py-1 text-xs font-mono text-white">HYPERION</span>
          <span className="text-sm tracking-tight">IT Operations</span>
        </Link>
        <div className="flex gap-2">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-3 py-2 text-sm font-medium rounded-md transition ${
                location.pathname === item.to
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
