import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header } from '../components/navigation/Header';
import { Footer } from '../components/navigation/Footer';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>
      <Header />
      <main id="main-content" className={`flex-1 ${isHome ? '' : 'pt-16 lg:pt-[72px]'}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
