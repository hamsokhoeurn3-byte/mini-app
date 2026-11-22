import { Home, Compass, Heart, CalendarDays, Info, type LucideIcon } from 'lucide-react';
import type { Tab } from '@/types';

interface TabBarProps {
  active: Tab;
  onTabChange: (tab: Tab) => void;
  savedCount: number;
  tripsCount: number;
}

const tabs: { key: Tab; label: string; icon: LucideIcon; badge?: 'savedCount' | 'tripsCount' }[] = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'explore', label: 'Explore', icon: Compass },
  { key: 'saved', label: 'Saved', icon: Heart, badge: 'savedCount' },
  { key: 'trips', label: 'Trips', icon: CalendarDays, badge: 'tripsCount' },
  { key: 'info', label: 'Info', icon: Info },
];

export default function TabBar({ active, onTabChange, savedCount, tripsCount }: TabBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-ink-100 safe-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto px-2 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.key;
          const badgeCount = tab.badge === 'savedCount' ? savedCount : tab.badge === 'tripsCount' ? tripsCount : 0;

          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className="relative flex flex-col items-center justify-center gap-1 px-3 py-1.5 rounded-xl transition-colors min-w-[56px]"
            >
              <div className="relative">
                <Icon
                  className={`w-6 h-6 transition-all ${
                    isActive
                      ? 'text-primary-600 scale-110'
                      : 'text-ink-400'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                  fill={isActive && tab.key === 'saved' ? 'currentColor' : 'none'}
                />
                {badgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-medium transition-colors ${
                  isActive ? 'text-primary-600' : 'text-ink-400'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute -top-px h-0.5 w-8 rounded-full bg-primary-500" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
