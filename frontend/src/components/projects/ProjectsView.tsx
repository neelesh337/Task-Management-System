'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, MoreHorizontal, FolderKanban } from 'lucide-react';
import { Project } from '@/lib/api';
import { PriorityBadge } from '../common/PriorityBadge';

interface ProjectsViewProps {
  projects: Project[];
  onAddProject: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ projects, onAddProject }) => {
  const router = useRouter();

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">Projects</h1>
          <p className="text-xs text-[var(--text-secondary)]">Manage active team projects and workstreams</p>
        </div>
        <button
          onClick={onAddProject}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-black rounded-lg text-xs font-medium shadow-sm transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-color)] bg-[var(--bg-hover)] text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
              <th className="py-3 px-4">Projects</th>
              <th className="py-3 px-4 w-40">Priority</th>
              <th className="py-3 px-4 w-40">Lead</th>
              <th className="py-3 px-4 w-44">Due Date</th>
              <th className="py-3 px-4 w-20 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {projects.map((project) => (
              <tr
                key={project.id}
                onClick={() => router.push(`/projects/${project.id}`)}
                className="hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group"
              >
                {/* Project Name */}
                <td className="py-3.5 px-4 font-medium text-accent-600 dark:text-accent-400 group-hover:underline">
                  <div className="flex items-center gap-2">
                    <FolderKanban className="w-4 h-4 text-[var(--text-secondary)]" />
                    <span>{project.name}</span>
                  </div>
                </td>

                {/* Priority */}
                <td className="py-3.5 px-4">
                  <PriorityBadge priority={project.priority} />
                </td>

                {/* Lead */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${project.leadName || 'Dexter'}`}
                      alt={project.leadName}
                      className="w-6 h-6 rounded-full object-cover border border-[var(--border-color)]"
                    />
                    <span className="text-xs text-[var(--text-primary)] font-medium">
                      {project.leadName || 'Dexter'}
                    </span>
                  </div>
                </td>

                {/* Due Date */}
                <td className="py-3.5 px-4 text-xs text-[var(--text-secondary)]">
                  {project.dueDate || '12 Sep 2026'}
                </td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-1 rounded hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {/* Add Projects Row matching Figma screenshot 9 */}
            <tr>
              <td colSpan={5} className="py-3 px-4">
                <button
                  onClick={onAddProject}
                  className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Projects
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
