import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Logo from '@/components/Logo';
import { BRAND } from '@/lib/brand';

interface TopNavProps {
  className?: string;
}

const navLinks = [
  { href: '#/', label: 'Home' },
  { href: '#/browse', label: 'Explore' },
  { href: '#/saved', label: 'Saved' },
  { href: '#/trips', label: 'Trips' },
  { href: '#/info', label: 'Info' },
];

export default function TopNav({ className }: TopNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-ink-100 ${
        className ?? ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '#/';
            }}
            className="flex items-center gap-2"
          >
            <Logo size={36} showText={true} light={false} />
          </a>

          {/* Desktop navigation links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  window.location.hash = link.href;
                }}
                className="text-sm font-medium text-ink-600 hover:text-primary-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-ink-900 text-white text-sm font-medium hover:bg-ink-800 transition-colors"
            >
              <Phone className="w-4 h-4" /> Contact
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ink-600 hover:text-primary-600"
              aria-label="Open menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-ink-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.hash = link.href;
                    setIsOpen(false);
                  }}
                  className="block px-4 py-3 text-base font-medium text-ink-700 hover:bg-ink-50 hover:text-primary-600 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-ink-100">
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-full bg-ink-900 text-white text-base font-medium hover:bg-ink-800 transition-colors w-full justify-center"
                >
                  <Phone className="w-5 h-5" /> Contact via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}