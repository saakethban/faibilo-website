import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/faibiloData';

const LINKS = [
  { id: 'featured', label: 'Featured Apps' },
  { id: 'companion', label: 'Companion AI' },
  { id: 'themes', label: 'Themes' },
  { id: 'screenshots', label: 'Screenshots' },
  { id: 'downloads', label: 'Downloads' },
  { id: 'about', label: 'About' },
];

export default function TopNav({ theme, onNavigateSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (id) => {
    setMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className="sticky top-0 z-40 f-transition"
      style={{ backgroundColor: theme.bg }}
    >
      <div className="max-w-[1120px] mx-auto h-12 px-5 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleLink('top')}
          className="flex items-center gap-2 cursor-pointer shrink-0"
        >
          <img
            src={theme.icon}
            alt="Faibilo"
            className="w-5 h-5 rounded-md object-cover"
          />
          <span
            className="text-sm font-semibold tracking-tight"
            style={{ color: theme.text }}
          >
            Faibilo
          </span>
        </button>

        {/* Apple-Style Centered Minimal Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLink(link.id)}
              className="text-xs font-normal tracking-wide hover:opacity-100 opacity-80 transition-opacity cursor-pointer"
              style={{ color: theme.text }}
            >
              {link.label}
            </button>
          ))}
          <a
            href={COMPANY.legalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-normal tracking-wide hover:opacity-100 opacity-80 transition-opacity"
            style={{ color: theme.text }}
          >
            Privacy
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('downloads')}
            className="hidden sm:inline-flex text-[11px] font-medium px-3 py-1 rounded-full cursor-pointer f-transition"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
            }}
          >
            Download
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-1.5 rounded-lg cursor-pointer"
            style={{ color: theme.text }}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-3 f-transition"
          style={{ backgroundColor: theme.surface }}
        >
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLink(link.id)}
              className="text-left text-base font-medium py-1 cursor-pointer"
              style={{ color: theme.text }}
            >
              {link.label}
            </button>
          ))}
          <a
            href={COMPANY.legalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-medium py-1"
            style={{ color: theme.accent }}
          >
            Privacy &amp; Terms
          </a>
        </div>
      )}
    </header>
  );
}
