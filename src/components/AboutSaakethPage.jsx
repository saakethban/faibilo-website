import React from 'react';
import { ArrowLeft, Cpu, Globe, Mail, MapPin, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { COMPANY } from '../data/faibiloData';

const FOCUS_PILLARS = [
  {
    icon: Sparkles,
    title: 'Breaking Out of Routine UIs',
    text: 'Most browsers follow the exact same rigid layout. Faibilo was built from frustration with routine browser interfaces—introducing auto-hiding glass docks, live themes, and Standard mode side by side.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy Without Compromise',
    text: 'Every product under Faibilo is engineered around zero telemetry, isolated Private Tabs, and keeping personal browsing data strictly on your own device.',
  },
  {
    icon: Cpu,
    title: '100% On-Device AI',
    text: 'Bringing open-weight models like Gemma 3 1B and SmolLM2 360M directly to phones and PCs through llama.cpp—no accounts, API keys, or cloud servers.',
  },
];

const PROJECTS = [
  {
    icon: Globe,
    tag: 'Windows 10 / 11 · Microsoft Store',
    name: 'Faibilo for Windows PC',
    description:
      'Desktop browser powered by Chromium 149 (CEF) with Floating Glass and Standard layouts, Quick Side Apps, fullscreen playback, and native save dialogs.',
  },
  {
    icon: Smartphone,
    tag: 'Android 8.0+ · Google Play Coming Soon',
    name: 'Faibilo for Android',
    description:
      'Mobile edition featuring an auto-hiding floating dock, Standard layout mode, built-in Ad & Tracker Shields, and strict Private Tabs.',
  },
  {
    icon: Cpu,
    tag: 'Android & Windows · Offline GGUF',
    name: 'Faibilo Companion AI',
    description:
      'Optional on-device assistant running quantized GGUF models locally on CPU so summaries and chats never leave your hardware.',
  },
];

const InstagramGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const XGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function AboutSaakethPage({ theme, onBack }) {
  return (
    <div
      className="min-h-screen f-transition flex flex-col"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Minimal Header */}
      <header
        className="sticky top-0 z-40 f-transition"
        style={{ backgroundColor: theme.bg }}
      >
        <div className="max-w-[960px] mx-auto h-14 px-5 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full cursor-pointer f-transition"
            style={{ backgroundColor: theme.surface, color: theme.text }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Faibilo</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img
              src={theme.icon}
              alt="Faibilo"
              className="w-5 h-5 rounded-md object-cover"
            />
            <span className="text-sm font-semibold tracking-tight" style={{ color: theme.text }}>
              Faibilo
            </span>
          </button>
        </div>
      </header>

      {/* Main About Me Content */}
      <main className="flex-1 max-w-[960px] w-full mx-auto px-5 py-10 sm:py-16 space-y-12">
        {/* Hero Card */}
        <section
          className="rounded-3xl p-7 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center f-transition"
          style={{ backgroundColor: theme.surface }}
        >
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div
              className="w-44 h-44 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shrink-0"
              style={{ backgroundColor: theme.card }}
            >
              <img
                src={COMPANY.photo}
                alt="Bhimanojula Saaketh"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: theme.accent }}
              >
                Indie Developer
              </span>
              <span style={{ color: theme.muted }}>&middot;</span>
              <span
                className="inline-flex items-center gap-1 text-xs font-medium"
                style={{ color: theme.muted }}
              >
                <MapPin className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                {COMPANY.location}
              </span>
            </div>

            <div>
              <h1
                className="text-3xl sm:text-5xl font-bold tracking-tight"
                style={{ color: theme.text }}
              >
                Bhimanojula Saaketh
              </h1>
              <p className="text-sm sm:text-base font-medium mt-1" style={{ color: theme.accent }}>
                Also known as {COMPANY.developerAlias}
              </p>
            </div>

            <p className="text-sm sm:text-lg leading-relaxed" style={{ color: theme.muted }}>
              I&apos;m an independent developer from Kothagudem, Telangana, India. I got tired of
              routine, look-alike browser UIs that never change&mdash;so I built my own browser,{' '}
              <span style={{ color: theme.text, fontWeight: 600 }}>Faibilo</span>, to make everyday
              browsing feel fresh, expressive, private, and powered by local on-device AI.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 f-transition"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                <InstagramGlyph />
                <span>{COMPANY.instagramHandle}</span>
              </a>
              <a
                href={COMPANY.x}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 f-transition"
                style={{ backgroundColor: theme.card, color: theme.text }}
              >
                <XGlyph />
                <span>{COMPANY.xHandle}</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 f-transition"
                style={{ backgroundColor: theme.card, color: theme.text }}
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
              <a
                href={COMPANY.legalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 f-transition"
                style={{ backgroundColor: theme.card, color: theme.muted }}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Privacy &amp; Terms</span>
              </a>
            </div>
          </div>
        </section>

        {/* How I Build */}
        <section className="space-y-5">
          <div className="space-y-1">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: theme.accent }}
            >
              Why Faibilo Exists
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: theme.text }}>
              What drives my work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FOCUS_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl p-6 space-y-3 f-transition"
                  style={{ backgroundColor: theme.surface }}
                >
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: theme.card, color: theme.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold" style={{ color: theme.text }}>
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: theme.muted }}>
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-5">
          <div className="space-y-1">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: theme.accent }}
            >
              Apps &amp; Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: theme.text }}>
              Built under Faibilo.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROJECTS.map((proj) => {
              const Icon = proj.icon;
              return (
                <div
                  key={proj.name}
                  className="rounded-3xl p-6 space-y-3 f-transition"
                  style={{ backgroundColor: theme.surface }}
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold" style={{ color: theme.accent }}>
                    <Icon className="w-4 h-4" />
                    <span>{proj.tag}</span>
                  </div>
                  <h3 className="text-base font-bold" style={{ color: theme.text }}>
                    {proj.name}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: theme.muted }}>
                    {proj.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer
        className="py-8 px-5 text-xs f-transition"
        style={{ backgroundColor: theme.surface, color: theme.muted }}
      >
        <div className="max-w-[960px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span>
            &copy; 2026 {COMPANY.developer} &middot; {COMPANY.name}
          </span>
          <button
            type="button"
            onClick={onBack}
            className="text-left sm:text-right font-medium hover:underline cursor-pointer"
            style={{ color: theme.accent }}
          >
            &larr; Return to Faibilo Home
          </button>
        </div>
      </footer>
    </div>
  );
}
