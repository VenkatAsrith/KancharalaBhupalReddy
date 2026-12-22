import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, X } from 'lucide-react';

export function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isTe = i18n.language === 'te';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const toggleLanguage = () => {
    i18n.changeLanguage(isTe ? 'en' : 'te');
  };

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/political-journey', label: t('nav.journey') },
    { to: '/nalgonda', label: t('nav.nalgonda') },
    { to: '/development', label: t('nav.development') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/videos', label: t('nav.videos') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const desktopHidden = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white border-b border-border shadow-[0_0_6px_rgba(0,0,0,0.08)] transition-all duration-300 ${
        desktopHidden
          ? 'lg:-translate-y-full lg:opacity-0 lg:pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:h-[72px] lg:px-8">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-3"
          aria-label={t('brand.name')}
        >
          <img
            src="/favicon/android-chrome-192x192.png"
            alt={t('brand.name')}
            className="h-9 w-9 shrink-0 rounded-full object-cover border border-primary/40 sm:h-10 sm:w-10"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-xs font-bold tracking-wide text-ink sm:text-base">
              {t('brand.name')}
            </span>
            <span className="block truncate text-[10px] font-medium text-primary sm:text-[11px]">
              {t('brand.location')}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 xl:px-3 py-2 text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-ink/85 hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={isTe ? 'Switch language to English' : 'భాషను తెలుగులోకి మార్చండి'}
            className="ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/40 bg-white px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTe ? 'EN' : 'తెలుగు'}</span>
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={isTe ? 'Switch language to English' : 'భాషను తెలుగులోకి మార్చండి'}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-primary/40 bg-white px-2.5 py-1 text-[11px] font-bold text-primary sm:px-3 sm:text-xs"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTe ? 'EN' : 'తెలుగు'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-ink hover:bg-background"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[82vh] overflow-y-auto border-t border-border bg-white px-4 pb-6 pt-3 shadow-elevated lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-md px-3 py-2 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-ink hover:bg-background hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
