// Server Component — Header renders static UI, Clock & NavTabs are Client Component islands
import Clock from './Clock';
import NavTabs from './NavTabs';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <div className="logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <rect width="40" height="40" rx="12" fill="url(#logoGrad)" />
              <path d="M10 20 L20 10 L30 20 L20 30 Z" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
              <circle cx="20" cy="20" r="4" fill="white" />
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-brand">Ersurer</span>
            <span className="logo-sub">Hub</span>
          </div>
        </div>

        {/* Navigation tabs */}
        <NavTabs />

        {/* Right side: Clock + Active badge */}
        <div className="header-right">
          <Clock />
          <div className="header-badge">
            <span className="badge-dot" />
            Aktif
          </div>
        </div>
      </div>
    </header>
  );
}
