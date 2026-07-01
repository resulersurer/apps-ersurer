// Server Component — Projects page
import Header from '../components/Header';
import ProjectsGrid from '../components/ProjectsGrid';
import { projects } from '@/lib/projects';

export const metadata = {
  title: 'Projelerim — Ersurer Hub',
  description: 'Ersurer Yazılım ve Teknoloji tarafından geliştirilen şirket ve müşteri projeleri.',
};

export default function ProjectsPage() {
  return (
    <>
      {/* Ambient background orbs */}
      <div className="bg-orb orb-1" aria-hidden="true" />
      <div className="bg-orb orb-2" aria-hidden="true" />
      <div className="bg-orb orb-3" aria-hidden="true" />

      <Header />

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">Portföyüm</p>
          <h1 className="hero-title">
            Geliştirdiğim <span className="gradient-text">Projeler</span>
          </h1>
          <p className="hero-desc">
            Şirketler ve bireysel müşteriler için hayata geçirdiğim web uygulamaları.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <main className="main-content">
        <ProjectsGrid projects={projects} />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()}{' '}
            <strong>Ersurer Yazılım &amp; Teknoloji</strong> — Tüm hakları saklıdır.
          </p>
          <p className="footer-sub">ersurer.com</p>
        </div>
      </footer>
    </>
  );
}
