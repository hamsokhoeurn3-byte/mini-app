import { Home, Compass, Heart, CalendarDays, Info, type LucideIcon } from 'lucide-react';
import type { Tab } from '@/types';

interface TabBarProps {
  active: Tab;
  onTabChange: (tab: Tab) => void;
  savedCount: number;
  tripsCount: number;
}

const tabs: {
  key: Tab;
  label: string;
  icon: LucideIcon;
  badge?: 'savedCount' | 'tripsCount';
  activeColor: string; // icon + label color when active
  badgeColor: string;  // count badge background
  pillColor: string;   // soft pill behind the active item
}[] = [
  { key: 'home',    label: 'Home',    icon: Home,        activeColor: 'text-primary-600', badgeColor: 'bg-primary-500', pillColor: 'bg-primary-50' },
  { key: 'explore', label: 'Explore', icon: Compass,     activeColor: 'text-secondary-600', badgeColor: 'bg-secondary-500', pillColor: 'bg-secondary-50' },
  { key: 'saved',   label: 'Saved',   icon: Heart, badge: 'savedCount', activeColor: 'text-error-500', badgeColor: 'bg-error-500', pillColor: 'bg-error-50' },
  { key: 'trips',   label: 'Trips',   icon: CalendarDays, badge: 'tripsCount', activeColor: 'text-success-600', badgeColor: 'bg-success-500', pillColor: 'bg-success-50' },
  { key: 'info',    label: 'Info',    icon: Info,        activeColor: 'text-accent-600', badgeColor: 'bg-accent-500', pillColor: 'bg-accent-50' },
];

export default function TabBar({ active, onTabChange, savedCount, tripsCount }: TabBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-secondary-50/95 backdrop-blur-lg border-t border-secondary-100 safe-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto px-2 py-2 md:justify-center md:gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.key;
          const badgeCount = tab.badge === 'savedCount' ? savedCount : tab.badge === 'tripsCount' ? tripsCount : 0;

          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[56px] md:flex-row md:gap-2 md:px-5 md:py-2.5 md:min-w-[110px] ${
                isActive ? `${tab.pillColor} scale-105` : 'hover:bg-ink-50'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-6 h-6 transition-all duration-200 ${
                    isActive
                      ? `${tab.activeColor} scale-110`
                      : 'text-ink-400'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                  fill={isActive && tab.key === 'saved' ? 'currentColor' : 'none'}
                />
                {badgeCount > 0 && (
                  <span className={`absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 ${tab.badgeColor} text-white text-[10px] font-bold rounded-full flex items-center justify-center`}>
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] md:text-sm font-medium transition-colors duration-200 ${
                  isActive ? tab.activeColor : 'text-ink-400'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className={`absolute -top-px h-0.5 w-8 rounded-full ${tab.badgeColor}`} />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
