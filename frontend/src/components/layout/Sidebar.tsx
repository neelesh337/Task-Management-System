'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutGrid,
  FolderKanban,
  ChevronsUpDown,
  Sun,
  Palette,
  Settings,
  LogOut,
  Check,
  ChevronRight,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme, Theme, ColorMode } from '@/context/ThemeContext';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { theme, colorMode, setTheme, setColorMode } = useTheme();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<'none' | 'theme' | 'color'>('none');
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
        setActiveSubmenu('none');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const colorOptions: { name: ColorMode; bg: string }[] = [
    { name: 'Amber', bg: '#f59e0b' },
    { name: 'Blue', bg: '#3b82f6' },
    { name: 'Pink', bg: '#ec4899' },
    { name: 'Rose', bg: '#f43f5e' },
    { name: 'Emerald', bg: '#10b981' },
    { name: 'Black', bg: '#18181b' },
  ];

  return (
    <aside className="w-64 h-screen border-r border-[var(--border-color)] bg-[var(--bg-sidebar)] flex flex-col justify-between select-none relative z-40">
      <div className="p-3">
        {/* User Profile Header Dropdown */}
        <div className="relative" ref={profileMenuRef}>
          <button
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <img
                src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter'}
                alt={user?.name || 'Dexter'}
                className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 object-cover"
              />
              <span className="font-semibold text-sm truncate text-[var(--text-primary)]">
                {user?.name || 'Dexter'}
              </span>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-[var(--text-secondary)] flex-shrink-0" />
          </button>

          {/* Profile Dropdown Popover */}
          {isProfileMenuOpen && (
            <div className="absolute top-12 left-0 w-64 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
              {/* User Header */}
              <div className="flex items-center gap-3 p-2.5 border-b border-[var(--border-color)] mb-1">
                <img
                  src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter'}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full bg-slate-200 object-cover"
                />
                <div className="overflow-hidden">
                  <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{user?.name || 'Dexter'}</p>
                  <p className="text-xs text-[var(--text-secondary)] truncate">{user?.email || 'dexter@gmail.com'}</p>
                </div>
              </div>

              {/* Menu items */}
              <div className="space-y-0.5 relative">
                {/* Change Theme trigger */}
                <div className="relative">
                  <button
                    onClick={() => setActiveSubmenu(activeSubmenu === 'theme' ? 'none' : 'theme')}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Sun className="w-4 h-4 text-[var(--text-secondary)]" />
                      Change Theme
                    </span>
                    <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
                  </button>

                  {/* Submenu: Theme */}
                  {activeSubmenu === 'theme' && (
                    <div className="absolute left-full top-0 ml-1 w-44 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl p-1.5 z-50">
                      <p className="px-2 py-1 text-[11px] font-medium text-[var(--text-muted)] uppercase tracking-wider">
                        Theme
                      </p>
                      <button
                        onClick={() => setTheme('light')}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 text-sm rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
                      >
                        <span className="flex items-center gap-2">
                          <Sun className="w-4 h-4" /> Light
                        </span>
                        {theme === 'light' && <Check className="w-4 h-4 text-accent-500" />}
                      </button>
                      <button
                        onClick={() => setTheme('dark')}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 text-sm rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
                      >
                        <span className="flex items-center gap-2">
                          <Sun className="w-4 h-4 rotate-180" /> Dark
                        </span>
                        {theme === 'dark' && <Check className="w-4 h-4 text-accent-500" />}
                      </button>
                    </div>
                  )}
                </div>

                {/* Color Mode trigger */}
                <div className="relative">
                  <button
                    onClick={() => setActiveSubmenu(activeSubmenu === 'color' ? 'none' : 'color')}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Palette className="w-4 h-4 text-[var(--text-secondary)]" />
                      Color Mode
                    </span>
                    <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
                  </button>

                  {/* Submenu: Color Mode */}
                  {activeSubmenu === 'color' && (
                    <div className="absolute left-full top-0 ml-1 w-44 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl p-1.5 z-50">
                      <p className="px-2 py-1 text-[11px] font-medium text-[var(--text-muted)] uppercase tracking-wider">
                        Color Mode
                      </p>
                      {colorOptions.map((option) => (
                        <button
                          key={option.name}
                          onClick={() => setColorMode(option.name)}
                          className="w-full flex items-center justify-between px-2.5 py-1.5 text-sm rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className="w-3.5 h-3.5 rounded-sm inline-block"
                              style={{ backgroundColor: option.bg }}
                            />
                            {option.name}
                          </span>
                          {colorMode === option.name && <Check className="w-4 h-4 text-accent-500" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Settings Link */}
                <button
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    router.push('/settings');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
                >
                  <Settings className="w-4 h-4 text-[var(--text-secondary)]" />
                  Settings
                </button>

                <div className="border-t border-[var(--border-color)] my-1"></div>

                {/* Logout */}
                <button
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    logout();
                    router.push('/login');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Section Header */}
        <div className="mt-6 mb-2 px-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
            Workspace
          </span>
          <ChevronsUpDown className="w-3.5 h-3.5 text-[var(--text-muted)] cursor-pointer" />
        </div>

        {/* Links */}
        <nav className="space-y-1">
          <Link
            href="/tasks"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === '/tasks' || pathname === '/'
                ? 'bg-[var(--bg-hover)] text-[var(--text-primary)] font-semibold'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <LayoutGrid className="w-4 h-4 text-[var(--text-secondary)]" />
            Tasks
          </Link>

          <Link
            href="/projects"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname.startsWith('/projects')
                ? 'bg-[var(--bg-hover)] text-[var(--text-primary)] font-semibold'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <FolderKanban className="w-4 h-4 text-[var(--text-secondary)]" />
            Projects
          </Link>
        </nav>
      </div>

      {/* Footer info */}
      <div className="p-3 border-t border-[var(--border-color)] text-xs text-[var(--text-muted)] flex items-center justify-between">
        <span>Pyramid Workspace v1.0</span>
      </div>
    </aside>
  );
};
