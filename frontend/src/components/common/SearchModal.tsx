'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, FolderKanban, LayoutGrid } from 'lucide-react';
import { Task, Project } from '@/lib/api';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  projects: Project[];
  onSelectTask: (task: Task) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  tasks,
  projects,
  onSelectTask,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open signal handled at parent
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-20 p-4">
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
        {/* Search input header matching Figma screenshot 5 */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-color)]">
          <Search className="w-5 h-5 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks, projects, documentation..."
            className="flex-1 bg-transparent text-sm text-[var(--text-primary)] focus:outline-none"
            autoFocus
          />
          <kbd className="px-1.5 py-0.5 text-[10px] bg-[var(--bg-hover)] border border-[var(--border-color)] rounded text-[var(--text-muted)]">
            ⌘F
          </kbd>
          <button onClick={onClose} className="p-1 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-3">
          {query && (
            <div>
              <p className="px-3 py-1 text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                Tasks ({filteredTasks.length})
              </p>
              {filteredTasks.length === 0 ? (
                <p className="px-3 py-2 text-xs text-[var(--text-secondary)]">No matching tasks found.</p>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => {
                      onSelectTask(task);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--bg-hover)] cursor-pointer text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-[var(--text-secondary)]" />
                      <span className="font-medium text-[var(--text-primary)]">{task.title}</span>
                    </div>
                    <span className="text-[11px] text-[var(--text-secondary)] bg-[var(--bg-hover)] px-2 py-0.5 rounded border border-[var(--border-color)]">
                      {task.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {query && (
            <div>
              <p className="px-3 py-1 text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                Projects ({filteredProjects.length})
              </p>
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-[var(--bg-hover)] cursor-pointer text-xs"
                >
                  <FolderKanban className="w-4 h-4 text-[var(--text-secondary)]" />
                  <span className="font-medium text-[var(--text-primary)]">{project.name}</span>
                </div>
              ))}
            </div>
          )}

          {!query && (
            <div className="p-4 text-center text-xs text-[var(--text-secondary)] space-y-1">
              <p className="font-medium text-[var(--text-primary)]">Quick Search</p>
              <p>Type any keyword to instantly filter tasks, subtasks, and projects.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
