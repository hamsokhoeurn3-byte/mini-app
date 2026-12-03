import Logo from '@/components/Logo';
import { BRAND, whatsappLink } from '@/lib/brand';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Send,
  Clock,
} from 'lucide-react';

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Tours', href: '#/browse?category=tours' },
      { label: 'Accommodation', href: '#/browse?category=accommodation' },
      { label: 'Experiences', href: '#/browse?category=experiences' },
      { label: 'Transport', href: '#/browse?category=transport' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Saved', href: '#/saved' },
      { label: 'My Trips', href: '#/trips' },
      { label: 'About Us', href: '#/info' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'WhatsApp', href: BRAND.whatsapp },
      { label: 'Telegram', href: BRAND.telegram },
      { label: 'Email', href: `mailto:${BRAND.email}` },
      { label: 'Call', href: BRAND.phoneTel },
    ],
  },
];

const socialLinks = [
  { label: 'Facebook', href: BRAND.facebook, icon: <Facebook className="w-5 h-5" /> },
  { label: 'Instagram', href: BRAND.instagram, icon: <Instagram className="w-5 h-5" /> },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-200 border-t border-ink-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Logo size={32} showText={true} light={true} />
            </div>
            <p className="text-sm text-ink-400 max-w-xs mb-6">
              TOS Travel Agency offers curated Siem Reap tours, small-group Angkor trips,
              hotels and transport with a local team.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-ink-800 flex items-center justify-center text-ink-300 hover:text-white hover:bg-primary-600 transition-colors"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-white tracking-tight uppercase mb-4">
                {column.title}
              </h3>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                      onClick={
                        link.href.startsWith('#') || link.href.startsWith('mailto')
                          ? undefined
                          : undefined
                      }
                      className="text-sm text-ink-400 hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-ink-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ink-500">
            <p>
              © {new Date().getFullYear()} {BRAND.name} · Siem Reap, Cambodia
            </p>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{BRAND.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{BRAND.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}