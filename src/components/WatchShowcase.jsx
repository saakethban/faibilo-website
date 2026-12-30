import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Layers,
  Search,
  Shield,
  Sparkles,
} from 'lucide-react';
import { THEME_LIST } from '../data/faibiloData';

export default function WatchShowcase({ theme, onSelectTheme }) {
  return (
    <section id="themes" className="scroll-mt-16 space-y-8">
      {/* Apple-Style Centered Section Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p
          className="text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: theme.accent }}
        >
          Live Theme Experience
        </p>
        <h2
          className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight"
          style={{ color: theme.text }}
        >
          Six finishes. Synced everywhere.
        </h2>
        <p
          className="text-base sm:text-lg leading-relaxed"
          style={{ color: theme.muted }}
        >
          Select a palette below to see how Faibilo Browser adapts its backdrop, surface tones, accent color, and app icon in real time.
        </p>
      </div>

      {/* Apple-Style Circular Color Finish Swatches */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {THEME_LIST.map((t) => {
          const active = t.key === theme.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => onSelectTheme(t.key)}
              className="group flex flex-col items-center gap-2 cursor-pointer"
            >
              <span
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center f-transition"
                style={{
                  backgroundColor: t.accent,
                  transform: active ? 'scale(1.16)' : 'scale(1)',
                  boxShadow: active ? `0 0 0 3px ${theme.bg}, 0 0 0 5px ${t.accent}` : 'none',
                }}
              />
              <span
                className="text-xs font-medium f-transition"
                style={{ color: active ? theme.text : theme.muted }}
              >
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Borderless Interactive Faibilo Browser Preview Canvas */}
      <div
        className="max-w-[1040px] mx-auto aspect-[16/10] sm:aspect-video rounded-3xl overflow-hidden relative flex flex-col justify-between p-4 sm:p-8 select-none f-transition"
        style={{ backgroundColor: theme.surface }}
      >
        {/* Pure Solid Multi-Layer Alpine Silhouette SVG (Zero Gradients) */}
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-[56%] pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0,190 Q180,95 360,170 T760,145 T1200,185 L1200,420 L0,420 Z"
            fill={theme.ridge1}
            className="f-transition"
          />
          <path
            d="M0,245 Q240,165 480,240 T940,210 T1200,250 L1200,420 L0,420 Z"
            fill={theme.ridge2}
            className="f-transition"
          />
          <path
            d="M0,305 Q300,255 610,305 T1200,295 L1200,420 L0,420 Z"
            fill={theme.ridge3}
            className="f-transition"
          />
        </svg>

        {/* Minimal Borderless Floating Top Chrome */}
        <div
          className="relative z-10 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl f-transition"
          style={{ backgroundColor: theme.card }}
        >
          <div className="flex items-center gap-2.5" style={{ color: theme.muted }}>
            <ArrowLeft className="w-3.5 h-3.5" />
            <ArrowRight className="w-3.5 h-3.5 opacity-45" />
            <Home className="w-3.5 h-3.5 ml-1" style={{ color: theme.accent }} />
          </div>

          <div
            className="flex-1 max-w-md mx-auto px-4 py-1.5 rounded-full text-xs flex items-center justify-between f-transition"
            style={{ backgroundColor: theme.bg, color: theme.muted }}
          >
            <span className="truncate">faibilo://start &middot; {theme.label}</span>
            <Shield className="w-3.5 h-3.5 shrink-0" style={{ color: theme.accent }} />
          </div>

          <div className="flex items-center gap-2">
            <span
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              <Sparkles className="w-3 h-3" />
              Companion
            </span>
            <Layers className="w-4 h-4" style={{ color: theme.text }} />
          </div>
        </div>

        {/* Center Brand Identity + Omnibox */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center gap-4 my-auto">
          <img
            src={theme.icon}
            alt={`${theme.label} icon`}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl f-transition"
          />

          <div className="space-y-1">
            <h3
              className="text-xl sm:text-3xl font-bold tracking-tight"
              style={{ color: theme.text }}
            >
              Faibilo Browser
            </h3>
            <p className="text-xs sm:text-sm" style={{ color: theme.muted }}>
              {theme.label} &middot; {theme.subtitle} &middot; Private &amp; Ad-Free
            </p>
          </div>

          <div
            className="w-full max-w-md px-4 py-2.5 rounded-full flex items-center justify-between gap-2 f-transition"
            style={{ backgroundColor: theme.card }}
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm" style={{ color: theme.muted }}>
              <Search className="w-4 h-4" style={{ color: theme.accent }} />
              <span>Search the web privately...</span>
            </div>
            <span
              className="text-[11px] font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: theme.accent, color: theme.accentText }}
            >
              Ask AI
            </span>
          </div>
        </div>

        {/* Bottom Floating Pill */}
        <div className="relative z-10 flex justify-center">
          <div
            className="inline-flex items-center gap-4 px-5 py-1.5 rounded-full text-[11px] font-medium f-transition"
            style={{ backgroundColor: theme.card, color: theme.muted }}
          >
            <span style={{ color: theme.text }}>Ad Shield Active</span>
            <span>&bull;</span>
            <span>On-Device AI Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}
