// Server Component — root page
// Passes serializable link data to the Client Component AppGrid
import Header from './components/Header';
import AppGrid from './components/AppGrid';
import { linkGroups } from '@/lib/links';

export default function Page() {
  return (
    <>
      {/* Ambient background orbs */}
      <div className="bg-orb orb-1" aria-hidden="true" />
      <div className="bg-orb orb-2" aria-hidden="true" />
      <div className="bg-orb orb-3" aria-hidden="true" />

      <Header />

      {/* AppGrid is a Client Component; linkGroups is serializable plain data */}
      <AppGrid groups={linkGroups} />

      <footer className="footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()}{' '}
            <strong>Ersurer Yazılım &amp; Teknoloji</strong> — Tüm hakları saklıdır.
          </p>
          <p className="footer-sub">ersurer.com</p>
        </div>
      </footer>

      {/* Ripple animation keyframe — injected globally */}
      <style>{`
        @keyframes rippleAnim {
          to { transform: scale(1); opacity: 0; }
        }
      `}</style>
    </>
  );
}
