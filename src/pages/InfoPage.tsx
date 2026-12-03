import AppHeader from '@/components/AppHeader';
import { BRAND, whatsappLink } from '@/lib/brand';
import { MapPin, Phone, Mail, ShieldCheck, Users, Headphones, BadgeDollarSign, Facebook, Instagram, Music2, ExternalLink, CheckCircle2, MessageCircle } from 'lucide-react';

interface InfoPageProps {
  onExplore?: () => void;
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

export default function InfoPage({}: InfoPageProps) {
  return (
    <div className="min-h-screen pb-tabbar desktop-container">
      <AppHeader title="About TOS Travel" />

      <div className="px-5 pt-4">
        {/* Brand */}
        <div className="text-center mb-6">
          <img src="/logo-full.png" alt="TOS Travel Agency" className="w-44 h-auto mx-auto mb-2" />
          <p className="text-sm text-secondary-700 font-medium">{BRAND.tagline}</p>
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

          <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-ink-100">
            <a href={whatsappLink("Hello TOS Travel, I have a question.")} target="_blank" rel="noreferrer" title="WhatsApp" className="flex-1 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center active:scale-95 transition-transform">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href={BRAND.facebook} target="_blank" rel="noreferrer" title="Facebook" className="flex-1 h-11 rounded-xl bg-[#0866ff] text-white flex items-center justify-center active:scale-95 transition-transform">
              <Facebook className="w-5 h-5" />
            </a>
            <a href={BRAND.instagram} target="_blank" rel="noreferrer" title="Instagram" className="flex-1 h-11 rounded-xl bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white flex items-center justify-center active:scale-95 transition-transform">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={BRAND.tiktok} target="_blank" rel="noreferrer" title="TikTok" className="flex-1 h-11 rounded-xl bg-black text-white flex items-center justify-center active:scale-95 transition-transform">
              <Music2 className="w-5 h-5" />
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-ink-400 pt-4 pb-2">
          © 2026 {BRAND.name} · Siem Reap, Cambodia
        </p>
      </div>
    </div>
  );
}
