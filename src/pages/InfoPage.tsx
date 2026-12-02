import { useEffect, useState } from 'react';
import AppHeader from '@/components/AppHeader';
import ContactLinks from '@/components/ContactLinks';
import { BRAND } from '@/lib/brand';
import { Compass, MapPin, Phone, Mail, ShieldCheck, Users, Heart, CalendarDays, Headphones, BadgeDollarSign, Facebook, Instagram, Music2, ExternalLink, CheckCircle2, Download, Smartphone } from 'lucide-react';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface InfoPageProps {
  onExplore: () => void;
}

const why = [
  { icon: Users, title: 'Curated small groups', desc: 'Signature Siem Reap tours with no more than 10 guests', color: 'primary' },
  { icon: ShieldCheck, title: 'Local, licensed guides', desc: 'Experts who know the temples beyond the guidebook', color: 'success' },
  { icon: BadgeDollarSign, title: 'Competitive prices', desc: 'Angkor Wat and other popular destinations in the area', color: 'accent' },
  { icon: Headphones, title: 'Support 24/7', desc: 'We take care of the details so you can enjoy the trip', color: 'secondary' },
];

const whyColors = {
  primary: { bg: 'bg-primary-50', text: 'text-primary-600' },
  success: { bg: 'bg-success-50', text: 'text-success-600' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600' },
  secondary: { bg: 'bg-secondary-50', text: 'text-secondary-600' },
} as const;

const aboutHighlights = [
  'Local experts who know the temples beyond the guidebook',
  'Small groups with flexible, personal service',
  'One trusted team for tours, stays, and transport',
];

export default function InfoPage({ onExplore }: InfoPageProps) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const handleInstallAvailable = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleInstallAvailable);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallAvailable);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const installApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === 'accepted') setIsInstalled(true);
    setInstallPrompt(null);
  };

  return (
    <div className="min-h-screen pb-tabbar">
      <AppHeader title="About TOS Travel" />

      <div className="px-5 md:px-8 pt-4 max-w-3xl mx-auto">
        <div className="mb-5 rounded-2xl border border-primary-100 bg-white p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
              <Smartphone className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-sm font-semibold text-ink-900">Use TOS Travel as an app</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink-500">
                Add it to your home screen for a full-screen app view without browser tabs or DevTools.
              </p>
              {isInstalled ? (
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-success-700">
                  <CheckCircle2 className="h-4 w-4" /> App installed
                </span>
              ) : installPrompt ? (
                <button onClick={installApp} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white active:scale-95">
                  <Download className="h-4 w-4" /> Install app
                </button>
              ) : (
                <p className="mt-3 text-xs font-medium text-secondary-700">
                  In your browser menu, choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Brand */}
        <div className="text-center mb-6">
          <img src="/logo-full.png" alt="TOS Travel Agency" className="w-44 h-auto mx-auto mb-2" />
          <p className="text-sm text-secondary-700 font-medium">{BRAND.tagline}</p>
        </div>

        <div className="mb-4">
          <ContactLinks message="Hello TOS Travel, I have a question." />
        </div>
        {/* About story and photo from the agency's source materials */}
        <div className="bg-white rounded-2xl overflow-hidden border border-ink-100 mb-4">
          <div className="relative h-48">
            <img
              src="https://images.pexels.com/photos/19142402/pexels-photo-19142402.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Ancient Ta Prohm temple surrounded by trees in Cambodia"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3 py-2 text-center shadow-lg">
              <strong className="block font-display text-xl text-primary-700">10+</strong>
              <span className="text-[10px] font-semibold text-ink-600">Years in Siem Reap</span>
            </div>
          </div>
          <div className="p-5">
            <h2 className="font-display font-semibold text-base text-ink-900 mb-2">Your local team for a more meaningful Cambodia</h2>
            <p className="text-sm text-ink-600 leading-relaxed mb-3">
              System Tos Travel Agency makes exploring Siem Reap personal, simple, and full of discovery. The team connects travelers with trusted local guides, comfortable stays, and the right way to get around.
            </p>
            <p className="text-sm text-ink-600 leading-relaxed mb-4">
              From sunrise at Angkor Wat to a quiet countryside road, the team takes care of the details so you can stay present for the journey.
            </p>
            <ul className="space-y-2">
              {aboutHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-xs font-medium text-ink-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-primary-600 mt-0.5" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Why us */}
        <div className="bg-white rounded-2xl p-5 border border-ink-100 mb-4">
          <h2 className="font-display font-semibold text-base text-ink-900 mb-3">Why choose us</h2>
          <div className="space-y-3">
            {why.map((item) => {
              const Icon = item.icon;
              const colors = whyColors[item.color as keyof typeof whyColors];
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-ink-900">{item.title}</h3>
                    <p className="text-xs text-ink-500">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl p-5 border border-ink-100 mb-4">
          <h2 className="font-display font-semibold text-base text-ink-900 mb-3">Get in touch</h2>
          <div className="space-y-3">
            <a href={BRAND.map} target="_blank" rel="noreferrer" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-ink-50 flex items-center justify-center shrink-0"><MapPin className="w-4 h-4 text-primary-600" /></div>
              <span className="text-sm text-ink-700 flex-1">{BRAND.address}</span>
              <ExternalLink className="w-4 h-4 text-ink-300" />
            </a>
            <a href={BRAND.phoneTel} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-ink-50 flex items-center justify-center shrink-0"><Phone className="w-4 h-4 text-primary-600" /></div>
              <span className="text-sm text-ink-700">{BRAND.phoneDisplay} <span className="text-ink-400">(WhatsApp, Telegram, WeChat)</span></span>
            </a>
            <a href={BRAND.phoneAltTel} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-ink-50 flex items-center justify-center shrink-0"><Phone className="w-4 h-4 text-primary-600" /></div>
              <span className="text-sm text-ink-700">{BRAND.phoneAltDisplay}</span>
            </a>
            <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-ink-50 flex items-center justify-center shrink-0"><Mail className="w-4 h-4 text-primary-600" /></div>
              <span className="text-sm text-ink-700 break-all">{BRAND.email}</span>
            </a>
          </div>
          <div className="flex gap-2 mt-4 pt-4 border-t border-ink-100">
            <a href={BRAND.facebook} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#0866ff] text-white text-xs font-semibold"><Facebook className="w-4 h-4" /> Facebook</a>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-xs font-semibold"><Instagram className="w-4 h-4" /> Instagram</a>
            <a href={BRAND.tiktok} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-black text-white text-xs font-semibold"><Music2 className="w-4 h-4" /> TikTok</a>
          </div>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <button onClick={onExplore} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-ink-100 active:scale-95 transition-transform">
            <Compass className="w-6 h-6 text-primary-600" />
            <span className="text-xs font-medium text-ink-700">Explore</span>
          </button>
          <a href="#/saved" className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-ink-100 active:scale-95 transition-transform">
            <Heart className="w-6 h-6 text-error-500" />
            <span className="text-xs font-medium text-ink-700">Saved</span>
          </a>
          <a href="#/trips" className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-ink-100 active:scale-95 transition-transform">
            <CalendarDays className="w-6 h-6 text-secondary-600" />
            <span className="text-xs font-medium text-ink-700">Trips</span>
          </a>
        </div>

        <p className="text-center text-xs text-ink-400 pt-4 pb-2">
          © 2026 {BRAND.name} · Siem Reap, Cambodia
        </p>
      </div>
    </div>
  );
}
