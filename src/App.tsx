import { useState, useEffect, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { Network } from '@capacitor/network';
import type { PluginListenerHandle } from '@capacitor/core';
import type { Page, Tab } from '@/types';
import TabBar from '@/components/TabBar';
import TopNav from '@/components/TopNav';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import WelcomeModal from '@/components/WelcomeModal';
import MobileHome from '@/pages/MobileHome';
import MobileExplore from '@/pages/MobileExplore';
import MobileListing from '@/pages/MobileListing';
import MobileConfirmation from '@/pages/MobileConfirmation';
import SavedPage from '@/pages/SavedPage';
import TripsPage from '@/pages/TripsPage';
import InfoPage from '@/pages/InfoPage';
import { getSavedIds, subscribeSaved } from '@/lib/saved';
import { getMyBookingIds } from '@/lib/bookings';

function parseHash(): Page {
  // Routes are written as "#/saved" etc.; normalize the leading slash before matching.
  const hash = window.location.hash.slice(1).replace(/^\//, '');
  if (!hash || hash === '/' || hash === 'home') return { page: 'home' };
  if (hash === 'saved') return { page: 'saved' };
  if (hash === 'trips') return { page: 'trips' };
  if (hash === 'info') return { page: 'info' };
  if (hash.startsWith('browse')) {
    const params = new URLSearchParams(hash.split('?')[1] || '');
    return { page: 'browse', categorySlug: params.get('category') || undefined, search: params.get('q') || undefined };
  }
  if (hash.startsWith('listing/')) return { page: 'listing', slug: hash.slice('listing/'.length) };
  if (hash.startsWith('confirmation/')) return { page: 'confirmation', bookingId: hash.slice('confirmation/'.length) };
  return { page: 'home' };
}

function toHash(page: Page): string {
  switch (page.page) {
    case 'home': return '#/';
    case 'saved': return '#/saved';
    case 'trips': return '#/trips';
    case 'info': return '#/info';
    case 'browse': {
      const params = new URLSearchParams();
      if (page.categorySlug) params.set('category', page.categorySlug);
      if (page.search) params.set('q', page.search);
      const qs = params.toString();
      return qs ? `#/browse?${qs}` : '#/browse';
    }
    case 'listing': return `#/listing/${page.slug}`;
    case 'confirmation': return `#/confirmation/${page.bookingId}`;
  }
}

function pageToTab(page: Page): Tab {
  switch (page.page) {
    case 'home': return 'home';
    case 'browse': return 'explore';
    case 'saved': return 'saved';
    case 'trips': return 'trips';
    case 'info': return 'info';
    default: return 'home';
  }
}

export default function App() {
  const [page, setPage] = useState<Page>(parseHash());
  const [savedCount, setSavedCount] = useState(getSavedIds().length);
  const [tripsCount, setTripsCount] = useState(0);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showWelcome, setShowWelcome] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const handler = () => {
      setTransitioning(true);
      setTimeout(() => {
        setPage(parseHash());
        setTransitioning(false);
      }, 300);
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  useEffect(() => {
    const unsub = subscribeSaved(() => setSavedCount(getSavedIds().length));
    return unsub;
  }, []);

  useEffect(() => {
    setTripsCount(getMyBookingIds().length);
  }, [page]);

  const navigate = useCallback((p: Page) => {
    window.location.hash = toHash(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    let networkListener: PluginListenerHandle | undefined;
    let disposed = false;
    const setConnection = (connected: boolean) => setIsOnline(connected);
    const onBrowserOnline = () => setConnection(true);
    const onBrowserOffline = () => setConnection(false);

    window.addEventListener('online', onBrowserOnline);
    window.addEventListener('offline', onBrowserOffline);
    Network.getStatus().then(({ connected }) => setConnection(connected)).catch(() => setConnection(navigator.onLine));
    Network.addListener('networkStatusChange', ({ connected }) => setConnection(connected))
      .then((listener) => {
        if (disposed) void listener.remove();
        else networkListener = listener;
      })
      .catch(() => undefined);

    return () => {
      disposed = true;
      window.removeEventListener('online', onBrowserOnline);
      window.removeEventListener('offline', onBrowserOffline);
      if (networkListener) void networkListener.remove();
    };
  }, []);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let disposed = false;
    let backListener: PluginListenerHandle | undefined;

    CapacitorApp.addListener('backButton', async () => {
      const backEvent = new CustomEvent<{ handled: boolean }>('mini-app-back', { detail: { handled: false } });
      window.dispatchEvent(backEvent);
      if (backEvent.detail.handled) return;

      if (page.page === 'listing') navigate({ page: 'browse' });
      else if (page.page === 'confirmation') navigate({ page: 'home' });
      else if (page.page !== 'home') navigate({ page: 'home' });
      else await CapacitorApp.exitApp();
    }).then((listener) => {
      if (disposed) void listener.remove();
      else backListener = listener;
    }).catch(() => undefined);

    return () => {
      disposed = true;
      if (backListener) void backListener.remove();
    };
  }, [page, navigate]);

  const handleTabChange = useCallback((tab: Tab) => {
    const tabPage: Record<Tab, Page> = {
      home: { page: 'home' },
      explore: { page: 'browse' },
      saved: { page: 'saved' },
      trips: { page: 'trips' },
      info: { page: 'info' },
    };
    navigate(tabPage[tab]);
  }, [navigate]);

  const activeTab = pageToTab(page);
  const showTabBar = ['home', 'browse', 'saved', 'trips', 'info'].includes(page.page);
  const isFullscreen = page.page === 'listing' || page.page === 'confirmation';

  return (
    <div className="flex flex-col min-h-screen w-full bg-ink-50 relative">
      <TopNav />

      {!isOnline && (
        <div role="status" className="px-4 py-2 text-center text-xs font-medium bg-amber-100 text-amber-900">
          You’re offline. Saved listings remain available; booking requests and live updates need an internet connection.
        </div>
      )}

      {showWelcome && (
        <WelcomeModal onClose={() => setShowWelcome(false)} />
      )}

      <main className={`flex-1 ${page.page === 'home' ? '' : 'pt-4'}`}>
        {page.page === 'home' && (
          <MobileHome
            onListingClick={(slug) => navigate({ page: 'listing', slug })}
            onExplore={(categorySlug, search) => navigate({ page: 'browse', categorySlug, search })}
          />
        )}

        {page.page === 'browse' && (
          <MobileExplore
            categorySlug={page.categorySlug}
            search={page.search}
            onListingClick={(slug) => navigate({ page: 'listing', slug })}
            onCategoryChange={(slug) => navigate({ page: 'browse', categorySlug: slug, search: page.search })}
            onSearchChange={(search) => navigate({ page: 'browse', categorySlug: page.categorySlug, search })}
          />
        )}

        {page.page === 'listing' && (
          <MobileListing
            slug={page.slug}
            onBack={() => navigate({ page: 'browse' })}
            onBookingConfirmed={(bookingId) => navigate({ page: 'confirmation', bookingId })}
          />
        )}

        {page.page === 'confirmation' && (
          <MobileConfirmation
            bookingId={page.bookingId}
            onExplore={() => navigate({ page: 'browse' })}
          />
        )}

        {page.page === 'saved' && (
          <SavedPage
            onListingClick={(slug) => navigate({ page: 'listing', slug })}
            onExplore={() => navigate({ page: 'browse' })}
          />
        )}

        {page.page === 'trips' && (
          <TripsPage
            onListingClick={(slug) => navigate({ page: 'listing', slug })}
            onExplore={() => navigate({ page: 'browse' })}
          />
        )}

        {page.page === 'info' && (
          <InfoPage onExplore={() => navigate({ page: 'browse' })} />
        )}
      </main>

      {showTabBar && (
        <TabBar
          active={activeTab}
          onTabChange={handleTabChange}
          savedCount={savedCount}
          tripsCount={tripsCount}
        />
      )}

      <PageTransition visible={transitioning} onComplete={() => setTransitioning(false)} />

      <Footer />
    </div>
  );
}
