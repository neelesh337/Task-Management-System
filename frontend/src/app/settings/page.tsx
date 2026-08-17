'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/context/AuthContext';
import { useTheme, Theme, ColorMode } from '@/context/ThemeContext';
import { Check, User, Palette, Moon, Sun } from 'lucide-react';

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);
  const { user, updateUser } = useAuth();
  const { theme, colorMode, setTheme, setColorMode } = useTheme();

  const [activeTab, setActiveTab] = useState<'profile' | 'theme' | 'color'>('profile');
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (user) {
      setName(user.name || '');
      setTitle(user.title || '');
      setUsername(user.username || '');
    }
  }, [user]);

  if (!mounted) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateUser({ name, title, username });
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  const COLOR_OPTIONS: { name: ColorMode; bgClass: string }[] = [
    { name: 'Amber', bgClass: 'bg-amber-500' },
    { name: 'Blue', bgClass: 'bg-blue-600' },
    { name: 'Pink', bgClass: 'bg-pink-500' },
    { name: 'Rose', bgClass: 'bg-rose-500' },
    { name: 'Emerald', bgClass: 'bg-emerald-500' },
    { name: 'Black', bgClass: 'bg-zinc-900 dark:bg-zinc-100' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-main)]">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Header title="Settings" breadcrumbs={[{ name: 'Settings' }]} />

        <div className="p-6 max-w-4xl mx-auto w-full space-y-6">
          {/* Settings Tabs Header matching Figma screenshot 11 */}
          <div className="flex border-b border-[var(--border-color)] space-x-6 text-sm font-medium">
            <button
              onClick={() => setActiveTab('profile')}
              className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === 'profile'
                  ? 'border-accent-500 text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <User className="w-4 h-4" />
              Profile Settings
            </button>

            <button
              onClick={() => setActiveTab('theme')}
              className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === 'theme'
                  ? 'border-accent-500 text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Moon className="w-4 h-4" />
              Theme Mode
            </button>

            <button
              onClick={() => setActiveTab('color')}
              className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === 'color'
                  ? 'border-accent-500 text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Palette className="w-4 h-4" />
              Color Accent Mode
            </button>
          </div>

          {/* Tab 1: Profile Settings matching Figma screenshot 11 */}
          {activeTab === 'profile' && (
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm space-y-6">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">User Profile</h2>
              {savedMsg && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium rounded-xl">
                  Profile information updated successfully!
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-accent-500/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Job Title / Role
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-accent-500/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-accent-500/30"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white font-medium text-xs rounded-xl shadow-sm transition-all"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Tab 2: Theme Switcher matching Figma screenshot 12 */}
          {activeTab === 'theme' && (
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm space-y-6">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">Theme Preference</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Select your preferred theme mode for Pyramid platform UI.
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-lg">
                <button
                  onClick={() => setTheme('light')}
                  className={`p-4 border rounded-2xl flex flex-col items-center gap-3 transition-all ${
                    theme === 'light'
                      ? 'border-accent-500 bg-accent-50/20 dark:bg-accent-950/20 ring-2 ring-accent-500/20'
                      : 'border-[var(--border-color)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <Sun className="w-8 h-8 text-amber-500" />
                  <div className="text-center">
                    <span className="text-sm font-semibold text-[var(--text-primary)] block">Light Mode</span>
                    <span className="text-xs text-[var(--text-secondary)]">Clean bright interface</span>
                  </div>
                </button>

                <button
                  onClick={() => setTheme('dark')}
                  className={`p-4 border rounded-2xl flex flex-col items-center gap-3 transition-all ${
                    theme === 'dark'
                      ? 'border-accent-500 bg-accent-50/20 dark:bg-accent-950/20 ring-2 ring-accent-500/20'
                      : 'border-[var(--border-color)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <Moon className="w-8 h-8 text-blue-400" />
                  <div className="text-center">
                    <span className="text-sm font-semibold text-[var(--text-primary)] block">Dark Mode</span>
                    <span className="text-xs text-[var(--text-secondary)]">Sleek dark theme</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Tab 3: Color Mode Accent Switcher matching Figma screenshot 13 */}
          {activeTab === 'color' && (
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm space-y-6">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">Color Accent Mode</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Choose an accent color mode as requested in Figma specs (Amber, Blue, Pink, Rose, Emerald, Black).
              </p>

              <div className="grid grid-cols-3 gap-4 max-w-xl">
                {COLOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.name}
                    onClick={() => setColorMode(opt.name)}
                    className={`p-4 border rounded-2xl flex items-center justify-between transition-all ${
                      colorMode === opt.name
                        ? 'border-accent-500 bg-accent-50/20 dark:bg-accent-950/20 ring-2 ring-accent-500/20'
                        : 'border-[var(--border-color)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full ${opt.bgClass} shadow-sm border border-black/10`} />
                      <span className="text-xs font-semibold text-[var(--text-primary)]">{opt.name}</span>
                    </div>
                    {colorMode === opt.name && <Check className="w-4 h-4 text-accent-500" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
