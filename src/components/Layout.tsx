import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useUIStore } from '@/stores/uiStore';
import { cn, getReputationTier } from '@/lib/utils';
import {
  LayoutDashboard, BookOpen, Plus, Brain, Swords, MessageCircle,
  Trophy, BarChart3, Menu, X, LogOut, Shield, Eye, EyeOff, Zap
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/rooms', label: 'Study Rooms', icon: BookOpen },
  { path: '/ai', label: 'AI Assistant', icon: Brain },
  { path: '/battles', label: 'Mind Battles', icon: Swords },
  { path: '/thoughts', label: 'Thought Drops', icon: MessageCircle },
  { path: '/daily', label: 'Daily Challenge', icon: Trophy },
  { path: '/progress', label: 'Growth', icon: BarChart3 },
];

export default function Layout() {
  const { user, toggleIdentity, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar, setSidebarOpen } = useUIStore();
  const navigate = useNavigate();
  const tier = user ? getReputationTier(user.reputation) : null;

  return (
    <div className="flex min-h-screen">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#0c0c0e]/95 backdrop-blur-xl z-50 flex flex-col transition-transform duration-300',
          'border-r border-white/[0.06]',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="p-5 border-b border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center font-mono font-bold text-sm text-white shadow-sm">
                Ø
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base font-semibold tracking-tight text-white">Onymr</h1>
                  <span className="text-[9px] font-mono text-zinc-500 border border-zinc-800 px-1 py-0.2 rounded">BETA</span>
                </div>
                <p className="text-[11px] text-zinc-500 font-mono">Private Study Net</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-zinc-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User Card */}
        {user && (
          <div className="p-3.5 mx-3 mt-3 rounded-xl border border-white/[0.06] bg-[#121215]/70">
            <div className="flex items-center gap-3 mb-2.5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-base border border-white/10"
                style={{ backgroundColor: (user.avatar.color || '#27272a') + '25' }}
              >
                {user.avatar.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-zinc-200 truncate">
                  {user.isAnonymous ? 'Anonymous Peer' : user.nickname}
                </p>
                {tier && (
                  <p className="text-[11px] font-mono text-zinc-400">
                    {tier.label} · {user.reputation} rep
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={toggleIdentity}
              className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 bg-zinc-900 hover:bg-zinc-850 border border-white/5 text-zinc-300 hover:text-white"
            >
              {user.isAnonymous ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Anonymous Mode</span>
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span>Nickname Mode</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150',
                  isActive
                    ? 'bg-zinc-800/80 text-white border border-white/10 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                )
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Zero Data Storage</span>
          </div>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
          >
            <LogOut className="w-3.5 h-3.5" />
            End Session
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 glass border-b border-white/[0.06] px-5 py-3.5 flex items-center justify-between lg:hidden">
          <button onClick={toggleSidebar} className="text-zinc-400 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-white">Onymr</span>
          </div>
          <div className="w-5" />
        </header>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
