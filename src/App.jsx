import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Clock, Download, Mail, ShieldCheck } from 'lucide-react';
import TopNav from './components/TopNav';
import WatchShowcase from './components/WatchShowcase';
import LightboxModal from './components/LightboxModal';
import AboutSaakethPage from './components/AboutSaakethPage';
import {
  COMPANY,
  DOWNLOADS,
  FAIBILO_THEMES,
  SCREENSHOTS,
} from './data/faibiloData';

export default function App() {
  const [themeKey, setThemeKey] = useState('midnight');
  const [shotFilter, setShotFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [page, setPage] = useState(() =>
    window.location.hash === '#/saaketh' ? 'saaketh' : 'home'
  );

  const theme = FAIBILO_THEMES[themeKey] || FAIBILO_THEMES.midnight;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--f-bg', theme.bg);
    root.style.setProperty('--f-text', theme.text);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash === '#/saaketh' ? 'saaketh' : 'home');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openSaakethPage = () => {
    window.location.hash = '#/saaketh';
    setPage('saaketh');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openHomePage = () => {
    window.location.hash = '';
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const filteredScreenshots = useMemo(() => {
    if (shotFilter === 'All') return SCREENSHOTS;
    return SCREENSHOTS.filter((s) => s.platform === shotFilter);
  }, [shotFilter]);

  const scrollToId = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (page === 'saaketh') {
    return <AboutSaakethPage theme={theme} onBack={openHomePage} />;
  }

  return (
    <div
      className="min-h-screen f-transition"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      <TopNav theme={theme} onNavigateSection={scrollToId} />

      <main className="space-y-20 sm:space-y-28 pb-20">
        {/* 1. Apple-Style Sculptural Hero */}
        <section className="pt-14 sm:pt-20 px-5 text-center">
          <div className="max-w-4xl mx-auto space-y-5">
            <img
              src={theme.icon}
              alt="Faibilo emblem"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl mx-auto f-transition"
            />
            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
              style={{ color: theme.text }}
            >
              Faibilo Browser.
            </h1>
            <p
              className="text-lg sm:text-2xl font-normal max-w-2xl mx-auto leading-relaxed"
              style={{ color: theme.muted }}
            >
              Private by design. Built for Android and Windows PC with 100% on-device AI.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToId('themes')}
                className="px-6 py-3 rounded-full text-sm font-semibold cursor-pointer f-transition"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                Try Themes Live
              </button>
              <button
                type="button"
                onClick={() => scrollToId('downloads')}
                className="px-6 py-3 rounded-full text-sm font-medium flex items-center gap-1 cursor-pointer f-transition"
                style={{ backgroundColor: theme.surface, color: theme.text }}
              >
                <span>Downloads</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-w-[1080px] mx-auto mt-12 rounded-3xl overflow-hidden" style={{ backgroundColor: theme.surface }}>
            <img
              src="./media/android-feature.jpg"
              alt="Faibilo Browser Overview"
              className="w-full h-auto object-cover cursor-pointer"
              onClick={() =>
                setLightboxItem({
                  title: 'Faibilo Browser Overview',
                  subtitle: 'Minimal glass browser with floating navigation and live themes',
                  src: './media/android-feature.jpg',
                })
              }
            />
          </div>
        </section>

        {/* 2. Featured Apps â€” Apple 2-Up Borderless Product Tiles */}
        <section id="featured" className="max-w-[1200px] mx-auto px-5 scroll-mt-16 space-y-6">
          <div className="text-center space-y-2 mb-10">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: theme.accent }}
            >
              Featured Apps
            </p>
            <h2
              className="text-3xl sm:text-5xl font-bold tracking-tight"
              style={{ color: theme.text }}
            >
              Crafted for phone and desktop.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Android Tile */}
            <article
              className="rounded-3xl overflow-hidden flex flex-col pt-10 pb-8 px-6 sm:px-10 text-center f-transition"
              style={{ backgroundColor: theme.surface }}
            >
              <div className="space-y-3 max-w-md mx-auto">
                <span
                  className="inline-block text-[11px] font-semibold uppercase tracking-widest"
                  style={{ color: theme.accent }}
                >
                  Android &middot; Google Play Coming Soon
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight" style={{ color: theme.text }}>
                  Faibilo for Android
                </h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                  Auto-hiding glass dock, drag-to-switch quick tabs, built-in ad shield, and Private Tabs isolated from local logs.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToId('downloads')}
                    className="text-sm font-medium inline-flex items-center gap-1 hover:underline cursor-pointer"
                    style={{ color: theme.accent }}
                  >
                    <span>Google Play â€” Coming Soon</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center mt-8">
                <div className="max-w-[280px] mx-auto rounded-3xl overflow-hidden">
                  <img
                    src="./media/android-home.jpg"
                    alt="Faibilo Android Start Page"
                    className="w-full h-auto object-cover cursor-pointer"
                    onClick={() =>
                      setLightboxItem({
                        title: 'Faibilo for Android â€” Home Screen',
                        subtitle: 'Minimal start screen with floating gesture dock',
                        src: './media/android-home.jpg',
                      })
                    }
                  />
                </div>
              </div>
            </article>

            {/* Windows PC Tile */}
            <article
              className="rounded-3xl overflow-hidden flex flex-col pt-10 pb-8 px-6 sm:px-10 text-center f-transition"
              style={{ backgroundColor: theme.surface }}
            >
              <div className="space-y-3 max-w-md mx-auto">
                <span
                  className="inline-block text-[11px] font-semibold uppercase tracking-widest"
                  style={{ color: theme.accent }}
                >
                  Windows PC &middot; Available on Microsoft Store
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight" style={{ color: theme.text }}>
                  Faibilo for Windows
                </h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                  Powered by Chromium 149 with Floating and Standard layouts, Quick Side Apps, fullscreen video, and native save dialogs.
                </p>
                <div className="pt-2">
                  <a
                    href="https://apps.microsoft.com/detail/9N385NHN9DBS?hl=en-us&gl=IN&ocid=pdpshare"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium inline-flex items-center gap-1 hover:underline"
                    style={{ color: theme.accent }}
                  >
                    <span>Download on Microsoft Store</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center mt-8">
                <div className="w-full rounded-2xl overflow-hidden">
                  <img
                    src="./media/pc-floating.jpg"
                    alt="Faibilo for Windows PC"
                    className="w-full h-auto object-cover cursor-pointer"
                    onClick={() =>
                      setLightboxItem({
                        title: 'Faibilo for Windows PC',
                        subtitle: 'Floating Glass layout powered by Chromium 149',
                        src: './media/pc-floating.jpg',
                      })
                    }
                  />
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 3. Faibilo Companion â€” Centered Spotlight Band */}
        <section id="companion" className="max-w-[1200px] mx-auto px-5 scroll-mt-16">
          <div
            className="rounded-3xl p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center f-transition"
            style={{ backgroundColor: theme.surface }}
          >
            <div className="lg:col-span-7 space-y-5">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: theme.accent }}
              >
                Faibilo Companion AI
              </p>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight"
                style={{ color: theme.text }}
              >
                Intelligence that stays on your device.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: theme.muted }}>
                Optionally download open-weight GGUF modelsâ€”Google Gemma 3 1B Instruct or HuggingFaceTB SmolLM2 360M Instructâ€”and run AI chat and summaries locally through llama.cpp. No prompts leave your device.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <span
                  className="px-4 py-2 rounded-full text-xs font-semibold f-transition"
                  style={{ backgroundColor: theme.card, color: theme.text }}
                >
                  Gemma 3 1B Instruct
                </span>
                <span
                  className="px-4 py-2 rounded-full text-xs font-semibold f-transition"
                  style={{ backgroundColor: theme.card, color: theme.text }}
                >
                  SmolLM2 360M Instruct
                </span>
                <span
                  className="px-4 py-2 rounded-full text-xs font-semibold f-transition"
                  style={{ backgroundColor: theme.card, color: theme.accent }}
                >
                  100% Local llama.cpp
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 items-center">
              <img
                src="./media/pc-companion.jpg"
                alt="Faibilo Companion on Windows PC"
                className="w-full rounded-2xl object-cover cursor-pointer"
                onClick={() =>
                  setLightboxItem({
                    title: 'Faibilo Companion â€” Windows PC',
                    subtitle: 'Download Gemma 3 1B or SmolLM2 360M for 100% offline local AI',
                    src: './media/pc-companion.jpg',
                  })
                }
              />
              <img
                src="./media/android-companion.jpg"
                alt="Faibilo Companion on Android"
                className="max-h-[340px] w-auto rounded-3xl object-cover cursor-pointer"
                onClick={() =>
                  setLightboxItem({
                    title: 'Faibilo Companion â€” Android',
                    subtitle: 'Local Gemma 3 1B inference with zero cloud servers',
                    src: './media/android-companion.jpg',
                  })
                }
              />
            </div>
          </div>
        </section>

        {/* 4. Interactive Live Browser Theme Switcher Showcase */}
        <div className="max-w-[1200px] mx-auto px-5">
          <WatchShowcase theme={theme} onSelectTheme={setThemeKey} />
        </div>

        {/* 5. Aesthetic Borderless Screenshots Gallery */}
        <section id="screenshots" className="max-w-[1200px] mx-auto px-5 scroll-mt-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: theme.accent }}
              >
                Gallery
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: theme.text }}>
                Closer look.
              </h2>
            </div>

            <div
              className="inline-flex p-1 rounded-full self-start f-transition"
              style={{ backgroundColor: theme.surface }}
            >
              {['All', 'Android', 'Windows PC'].map((tab) => {
                const active = shotFilter === tab;
                if (page === 'saaketh') {
    return <AboutSaakethPage theme={theme} onBack={openHomePage} />;
  }

  return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setShotFilter(tab)}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer f-transition"
                    style={{
                      backgroundColor: active ? theme.accent : 'transparent',
                      color: active ? theme.accentText : theme.muted,
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredScreenshots.map((shot) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setLightboxItem(shot)}
                className="group text-left rounded-3xl overflow-hidden cursor-pointer f-transition flex flex-col"
                style={{ backgroundColor: theme.surface }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[11px] font-semibold" style={{ color: theme.accent }}>
                    {shot.platform}
                  </span>
                  <h3 className="text-sm font-semibold line-clamp-1" style={{ color: theme.text }}>
                    {shot.title}
                  </h3>
                  <p className="text-xs line-clamp-1" style={{ color: theme.muted }}>
                    {shot.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 6. Downloads */}
        <section id="downloads" className="max-w-[1000px] mx-auto px-5 scroll-mt-16 space-y-8 text-center">
          <div className="space-y-3">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: theme.accent }}
            >
              Downloads
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: theme.text }}>
              Get Faibilo on your devices.
            </h2>
            <p className="text-base sm:text-lg max-w-xl mx-auto" style={{ color: theme.muted }}>
              Available now on Microsoft Store for Windows PC. Google Play for Android is coming soon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            {DOWNLOADS.map((dl) => (
              <div
                key={dl.id}
                className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 f-transition"
                style={{ backgroundColor: theme.surface }}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={dl.icon}
                    alt={dl.productName}
                    className="w-14 h-14 rounded-2xl shrink-0"
                  />
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: theme.text }}>
                      {dl.productName}
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: theme.muted }}>
                      {dl.storeName} &middot; {dl.version} &middot; {dl.requirements}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  {dl.url ? (
                    <a
                      href={dl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 f-transition"
                      style={{ backgroundColor: theme.accent, color: theme.accentText }}
                    >
                      <Download className="w-4 h-4" />
                      <span>Download on {dl.storeName}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-not-allowed f-transition"
                      style={{ backgroundColor: theme.card, color: theme.accent }}
                    >
                      <Clock className="w-4 h-4" />
                      <span>{dl.storeName} &mdash; Coming Soon</span>
                    </button>
                  )}

                  <a
                    href={COMPANY.legalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium inline-flex items-center gap-1 hover:underline"
                    style={{ color: theme.muted }}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Privacy</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. About Faibilo & Saaketh */}
        <section id="about" className="max-w-[1000px] mx-auto px-5 scroll-mt-16 space-y-8">
          <div className="text-center space-y-3">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: theme.accent }}
            >
              About
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{ color: theme.text }}>
              Built independently, privacy-first.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article
              className="rounded-3xl p-7 sm:p-8 space-y-3 f-transition"
              style={{ backgroundColor: theme.surface }}
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: theme.accent }}
              >
                The Browser
              </p>
              <h3 className="text-2xl font-bold tracking-tight" style={{ color: theme.text }}>
                About Faibilo
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                Faibilo is a privacy-focused web browser crafted for Android and Windows PC. It brings together an adaptive glassmorphism interface, automatic Ad &amp; Tracker Shields, strict Private Tabs, live customizable themes, and optional 100% local AI through Faibilo Companion&mdash;with zero analytics, zero accounts, and zero cloud prompt tracking.
              </p>
            </article>

            <article
              className="rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-5 f-transition"
              style={{ backgroundColor: theme.surface }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={COMPANY.photo}
                    alt="Bhimanojula Saaketh"
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                  />
                  <div>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: theme.accent }}
                    >
                      The Creator &middot; {COMPANY.location}
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight" style={{ color: theme.text }}>
                      About Saaketh
                    </h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: theme.muted }}>
                  Hi, I&apos;m <span style={{ color: theme.text, fontWeight: 600 }}>Bhimanojula Saaketh</span>{' '}
                  (also called <span style={{ color: theme.text, fontWeight: 600 }}>Raghavendra</span>), an indie
                  developer from Kothagudem, Telangana, India. Tired of routine, look-alike browser UIs, I built
                  Faibilo to make browsing expressive, private, and powered by local AI.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={openSaakethPage}
                  className="px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer f-transition"
                  style={{ backgroundColor: theme.accent, color: theme.accentText }}
                >
                  <span>Wanna know more</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={COMPANY.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 f-transition"
                  style={{ backgroundColor: theme.card, color: theme.text }}
                >
                  <span>Instagram</span>
                </a>
                <a
                  href={COMPANY.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 f-transition"
                  style={{ backgroundColor: theme.card, color: theme.text }}
                >
                  <span>X ({COMPANY.xHandle})</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="px-3.5 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 f-transition"
                  style={{ backgroundColor: theme.card, color: theme.text }}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact</span>
                </a>
                <a
                  href={COMPANY.legalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium inline-flex items-center gap-1 hover:underline"
                  style={{ color: theme.accent }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Privacy &amp; Terms</span>
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Clean Borderless Apple-Style Footer */}
      <footer
        className="py-10 px-5 text-xs f-transition"
        style={{ backgroundColor: theme.surface, color: theme.muted }}
      >
        <div className="max-w-[1120px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src={theme.icon} alt="Faibilo" className="w-5 h-5 rounded-md" />
            <span>
              &copy; 2026 {COMPANY.developer} &middot; {COMPANY.name} &middot; {COMPANY.license}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={COMPANY.legalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline inline-flex items-center gap-1"
              style={{ color: theme.accent }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy &amp; Terms</span>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hover:underline inline-flex items-center gap-1"
              style={{ color: theme.text }}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        theme={theme}
        item={lightboxItem}
        items={filteredScreenshots}
        onClose={() => setLightboxItem(null)}
        onSelect={(item) => setLightboxItem(item)}
      />
    </div>
  );
}
