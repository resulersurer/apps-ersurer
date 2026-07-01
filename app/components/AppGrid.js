'use client';

import { useState, useCallback, useEffect } from 'react';
import { getIconPath } from '@/lib/icons';

// Section icon map
const SECTION_ICON_MAP = {
  websites: 'globe',
  social: 'users',
  tools: 'tool',
};

// Build a flat searchable string for each link
function buildSearchIndex(link) {
  return [link.title, link.urlLabel, link.desc, link.id].join(' ').toLowerCase();
}

export default function AppGrid({ groups }) {
  const [query, setQuery] = useState('');

  // Keyboard shortcut: "/" to focus search
  useEffect(() => {
    function onKey(e) {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const handleChange = useCallback((e) => {
    setQuery(e.target.value);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      setQuery('');
      e.target.blur();
    }
  }, []);

  const lowerQuery = query.trim().toLowerCase();

  // Filter groups/links based on query
  const filteredGroups = groups.map((group) => ({
    ...group,
    links: group.links.filter((link) =>
      lowerQuery ? buildSearchIndex(link).includes(lowerQuery) : true
    ),
  })).filter((group) => group.links.length > 0);

  const totalResults = filteredGroups.reduce((acc, g) => acc + g.links.length, 0);

  return (
    <>
      {/* Search */}
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">Ersurer Yazılım &amp; Teknoloji</p>
          <h1 className="hero-title">
            Uygulama <span className="gradient-text">Merkeziniz</span>
          </h1>
          <p className="hero-desc">
            Tüm projelerinize, platformlarınıza ve sosyal medya hesaplarınıza tek yerden anında erişin.
          </p>
          <div className="search-wrapper">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="searchInput"
              type="text"
              className="search-input"
              placeholder="Uygulama veya platform ara..."
              autoComplete="off"
              value={query}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
      </section>

      {/* App Sections */}
      <main className="main-content">
        {filteredGroups.map((group) => (
          <section key={group.id} className="section">
            <div className="section-header">
              <div className={`section-icon ${group.iconType}`}>
                {getIconPath(SECTION_ICON_MAP[group.iconType] ?? 'globe')}
              </div>
              <div>
                <h2 className="section-title">{group.title}</h2>
                <p className="section-desc">{group.desc}</p>
              </div>
            </div>
            <div className="cards-grid">
              {group.links.map((link) => (
                <AppCard key={link.id} link={link} />
              ))}
            </div>
          </section>
        ))}

        {/* No results */}
        {lowerQuery && totalResults === 0 && (
          <div className="no-results visible">
            🔍 &ldquo;{query}&rdquo; için sonuç bulunamadı.
          </div>
        )}
      </main>
    </>
  );
}

function AppCard({ link }) {
  function handleClick(e) {
    // Ripple effect
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.5;
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      left:${e.clientX - rect.left - size / 2}px;
      top:${e.clientY - rect.top - size / 2}px;
      background:radial-gradient(circle,rgba(255,255,255,0.12) 0%,transparent 70%);
      border-radius:50%;transform:scale(0);
      animation:rippleAnim 0.6s ease-out forwards;
      pointer-events:none;z-index:0;
    `;
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  const iconBg = `color-mix(in srgb, ${link.color} 15%, transparent)`;
  const iconBorder = `color-mix(in srgb, ${link.color} 30%, transparent)`;

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card"
      id={`card-${link.id}`}
      onClick={handleClick}
    >
      {/* Card icon */}
      <div
        className="card-icon-wrap"
        style={{
          background: iconBg,
          border: `1px solid ${iconBorder}`,
          color: link.color,
        }}
      >
        {getIconPath(link.icon)}
      </div>

      {/* Card body */}
      <div className="card-body">
        <h3 className="card-title">{link.title}</h3>
        <p className="card-url">{link.urlLabel}</p>
        <p className="card-desc">{link.desc}</p>
      </div>

      {/* Arrow */}
      <div className="card-arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
    </a>
  );
}
