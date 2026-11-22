import AppHeader from '@/components/AppHeader';
import ContactLinks from '@/components/ContactLinks';
import { BRAND } from '@/lib/brand';
import { Compass, MapPin, Phone, Mail, ShieldCheck, Users, Heart, CalendarDays, Headphones, BadgeDollarSign, Facebook, Instagram, Music2, ExternalLink } from 'lucide-react';

interface InfoPageProps {
  onExplore: () => void;
}

const why = [
  { icon: Users, title: 'Curated small groups', desc: 'Signature Siem Reap tours with no more than 10 guests', color: 'primary' },
  { icon: ShieldCheck, title: 'Local, licensed guides', desc: 'Experts who know the temples beyond the guidebook', color: 'success' },
  { icon: BadgeDollarSign, title: 'Competitive prices', desc: 'Angkor Wat and other popular destinations in the area', color: 'accent' },
  { icon: Headphones, title: 'Support 24/7', desc: 'We take care of the details so you can enjoy the trip', color: 'secondary' },
];

export default function InfoPage({ onExplore }: InfoPageProps) {
  return (
    <div className="min-h-screen pb-tabbar">
      <AppHeader title="About TOS Travel" />

      <div className="px-5 pt-4">
        {/* Brand */}
        <div className="text-center mb-6">
          <img src="/logo-full.png" alt="TOS Travel Agency" className="w-44 h-auto mx-auto mb-2" />
          <p className="text-sm text-secondary-700 font-medium">{BRAND.tagline}</p>
        </div>

        <div className="mb-4">
          <ContactLinks message="Hello TOS Travel, I have a question." />
        </div>

        {/* About text */}
        <div className="bg-white rounded-2xl p-5 border border-ink-100 mb-4">
          <h2 className="font-display font-semibold text-base text-ink-900 mb-2">Your local team for a more meaningful Cambodia</h2>
          <p className="text-sm text-ink-600 leading-relaxed mb-3">
            System Tos Travel Agency was created to make exploring Siem Reap feel personal, simple, and full of discovery. We connect curious travelers with trusted local guides, comfortable stays, and the right way to move around.
          </p>
          <p className="text-sm text-ink-600 leading-relaxed">
            From your first sunrise at Angkor Wat to a quiet countryside road, we take care of the details so you can stay present for the journey.
          </p>
        </div>

        {/* Why us */}
        <div className="bg-white rounded-2xl p-5 border border-ink-100 mb-4">
          <h2 className="font-display font-semibold text-base text-ink-900 mb-3">Why choose us</h2>
          <div className="space-y-3">
            {why.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-${item.color}-50 flex items-center justify-center shrink-0`}>
                    <Icon className={`w-5 h-5 text-${item.color}-600`} />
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
