import { useState } from 'react';
import { LogOut, Menu, User, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { RoutePath, UserAccount } from '../types';

interface HeaderProps {
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
  currentUser: UserAccount | null;
  bookingsCount: number;
  unreadMessages: number;
  onOpenBookings: () => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  isDarkHero: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Header({
  route,
  onNavigate,
  currentUser,
  bookingsCount,
  unreadMessages,
  onOpenBookings,
  onOpenProfile,
  onOpenAuth,
  onLogout,
  isDarkHero,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const publicNavItems: Array<{ path: RoutePath; label: string }> = [
    { path: '/tutors', label: t.header.findBuddy },
    { path: '/groups', label: t.header.groups },
    { path: '/become-a-buddy', label: t.header.becomeBuddy },
    { path: '/messages', label: t.header.messages },
  ];

  const navItems =
    currentUser?.role === 'admin'
      ? [...publicNavItems, { path: '/admin' as RoutePath, label: t.header.admin }]
      : publicNavItems;

  const handleNav = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        isDarkHero
          ? 'bg-[#0A0D12]/95 border-white/10 text-white backdrop-blur-md'
          : 'bg-white/95 border-slate-200 text-slate-900 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="text-lg font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6] rounded"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          StudyBuddy
        </button>

        <nav
          aria-label={t.header.navAria}
          className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active = route === item.path;
            const showCount = item.path === '/messages' && unreadMessages > 0;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? isDarkHero
                      ? 'border-white text-white'
                      : 'border-slate-900 text-slate-900'
                    : isDarkHero
                      ? 'border-transparent text-slate-300 hover:text-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {showCount && (
                  <>
                    {' '}
                    <span className="font-mono text-xs tabular-nums text-[#0B63F6]">
                      ({unreadMessages})
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={onOpenProfile}
                aria-current={route === '/profile' ? 'page' : undefined}
                className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  route === '/profile'
                    ? isDarkHero
                      ? 'border-white/40 bg-white/15 text-white'
                      : 'border-slate-900 bg-slate-100 text-slate-900'
                    : isDarkHero
                      ? 'border-white/15 text-slate-100 hover:bg-white/10 hover:text-white'
                      : 'border-slate-300 text-slate-800 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="w-6 h-6 rounded-md bg-[#0B63F6] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {getInitials(currentUser.fullName)}
                </span>
                {t.header.profile}
              </button>
              <button
                type="button"
                onClick={onOpenBookings}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
              >
                {t.header.myLessons} ({bookingsCount})
              </button>
              <button
                type="button"
                onClick={onLogout}
                title={t.bookingsDrawer.logout}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isDarkHero
                    ? 'border-white/15 text-slate-200 hover:bg-white/10 hover:text-white'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.bookingsDrawer.logout}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B63F6] hover:bg-[#0952CC] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.header.signIn}
            </button>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden p-2 rounded-lg shrink-0 ${
            isDarkHero ? 'text-white hover:bg-white/10' : 'text-slate-900 hover:bg-slate-100'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={`md:hidden border-t px-4 py-4 space-y-2 ${
            isDarkHero ? 'bg-[#0A0D12] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleNav(item.path)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                route === item.path
                  ? isDarkHero
                    ? 'bg-white/10 text-white'
                    : 'bg-slate-100 text-slate-900'
                  : isDarkHero
                    ? 'text-slate-300'
                    : 'text-slate-700'
              }`}
            >
              {item.label}
              {item.path === '/messages' && unreadMessages > 0 ? ` (${unreadMessages})` : ''}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200/20 space-y-2">
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenProfile();
                  }}
                  className={`w-full py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 ${
                    isDarkHero
                      ? 'border-white/20 text-white hover:bg-white/10'
                      : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t.header.profile}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBookings();
                  }}
                  className="w-full py-2.5 rounded-lg bg-[#0B63F6] text-white text-sm font-semibold tabular-nums"
                >
                  {t.header.myLessons} ({bookingsCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className={`w-full py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 ${
                    isDarkHero
                      ? 'border-white/15 text-slate-200 hover:bg-white/10'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <LogOut className="w-4 h-4" />
                  {t.bookingsDrawer.logout}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 rounded-lg bg-[#0B63F6] text-white text-sm font-semibold"
              >
                {t.header.signInRegister}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
