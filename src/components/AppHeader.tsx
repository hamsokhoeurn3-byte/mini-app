import { ChevronLeft } from 'lucide-react';
import Logo from '@/components/Logo';

interface AppHeaderProps {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  transparent?: boolean;
}

export default function AppHeader({ title, onBack, right, transparent }: AppHeaderProps) {
  return (
    <header
      className={`sticky top-0 z-40 safe-top ${
        transparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur-lg border-b border-ink-100'
      }`}
    >
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && (
            <button
              onClick={onBack}
              className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                transparent ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {!onBack && <Logo size={30} showText={false} />}
          {title && (
            <h1 className={`font-display font-semibold text-lg truncate ${transparent ? 'text-white' : 'text-ink-900'}`}>
              {title}
            </h1>
          )}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </header>
  );
}
