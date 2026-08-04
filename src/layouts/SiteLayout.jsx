import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { routeTitles } from '@/data/navigation';

export function SiteLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = routeTitles[pathname] ?? routeTitles.notFound;
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1" tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
