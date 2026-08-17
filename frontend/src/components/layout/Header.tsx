'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Search,
  Plus,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Check,
} from 'lucide-react';

interface HeaderProps {
  title: string;
  breadcrumbs?: { name: string; href?: string }[];
  onOpenSearch?: () => void;
  onAddTask?: () => void;
  onAddProject?: () => void;
  activeView?: 'board' | 'list';
  onToggleView?: (view: 'board' | 'list') => void;
  visibleFields?: Record<string, boolean>;
  onToggleField?: (fieldKey: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  breadcrumbs = [],
  onOpenSearch,
  onAddTask,
  onAddProject,
  activeView = 'board',
  onToggleView,
  visibleFields = { Priority: true, Members: true, DueDate: true, Labels: true },
  onToggleField,
}) => {
  const [isFieldPopoverOpen, setIsFieldPopoverOpen] = useState(false);

  const FIELD_OPTIONS = [
    { key: 'Priority', label: 'Priority' },
    { key: 'Members', label: 'Members' },
    { key: 'DueDate', label: 'Due Date' },
    { key: 'Labels', label: 'Labels' },
    { key: 'Status', label: 'Status' },
    { key: 'Reporter', label: 'Reporter' },
  ];

  return (
    <header className="h-16 border-b border-[var(--border-color)] bg-[var(--bg-main)] px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left side: Breadcrumbs + Title */}
      <div className="flex items-center gap-3">
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            {breadcrumbs.map((b, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />}
                {b.href ? (
                  <Link href={b.href} className="hover:text-[var(--text-primary)] transition-colors">
                    {b.name}
                  </Link>
                ) : (
                  <span>{b.name}</span>
                )}
              </React.Fragment>
            ))}
            <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          </nav>
        )}

        <h1 className="text-lg font-bold text-[var(--text-primary)] tracking-tight">
          {title}
        </h1>
      </div>

      {/* Right side: Controls matching Figma screenshots 2 & 3 */}
      <div className="flex items-center gap-3">
        {/* Quick Search Button (⌘F) */}
        {onOpenSearch && (
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl hover:bg-[var(--bg-hover)] transition-all"
          >
            <Search className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>Search...</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-[var(--bg-hover)] text-[var(--text-muted)] rounded border border-[var(--border-color)] ml-1">
              ⌘F
            </kbd>
          </button>
        )}

        {/* View Switcher (Board vs List) matching Figma screenshot 2 & 3 */}
        {onToggleView && (
          <div className="flex items-center bg-[var(--bg-hover)] p-0.5 rounded-xl border border-[var(--border-color)]">
            <button
              onClick={() => onToggleView('board')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                activeView === 'board'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Board</span>
            </button>

            <button
              onClick={() => onToggleView('list')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${
                activeView === 'list'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
          </div>
        )}

        {/* Fields toggle popover matching Figma screenshot 3 */}
        {onToggleField && (
          <div className="relative">
            <button
              onClick={() => setIsFieldPopoverOpen(!isFieldPopoverOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border rounded-xl transition-all ${
                isFieldPopoverOpen
                  ? 'bg-[var(--bg-hover)] border-accent-500 text-[var(--text-primary)] ring-2 ring-accent-500/20'
                  : 'bg-[var(--bg-card)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Fields</span>
            </button>

            {isFieldPopoverOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider px-2 py-1">
                  Show/Hide Columns
                </div>
                <div className="space-y-0.5">
                  {FIELD_OPTIONS.map((opt) => {
                    const isChecked = visibleFields[opt.key] ?? true;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => onToggleField(opt.key)}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-colors"
                      >
                        <span>{opt.label}</span>
                        {isChecked && <Check className="w-3.5 h-3.5 text-accent-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Primary Action Button (+ Add Task or + Add Project) matching Figma */}
        {onAddTask && (
          <button
            onClick={onAddTask}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-xl shadow-sm transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        )}

        {onAddProject && !onAddTask && (
          <button
            onClick={onAddProject}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-accent-500 hover:bg-accent-600 rounded-xl shadow-sm transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        )}
      </div>
    </header>
  );
};
