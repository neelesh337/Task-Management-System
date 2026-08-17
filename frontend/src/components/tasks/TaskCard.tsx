'use client';

import React from 'react';
import { Calendar, GripVertical, MoreHorizontal, Tag } from 'lucide-react';
import { Task } from '@/lib/api';

interface TaskCardProps {
  task: Task;
  onSelect: (task: Task) => void;
  visibleFields?: Record<string, boolean>;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onSelect,
  visibleFields = { Priority: true, Members: true, DueDate: true, Labels: true },
}) => {
  return (
    <div
      onClick={() => onSelect(task)}
      className="group bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-3.5 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3 hover:border-[var(--text-muted)] relative"
    >
      {/* Top row: Drag handle & Title & Actions */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 flex-1">
          <GripVertical className="w-4 h-4 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
          <h3 className="font-semibold text-sm text-[var(--text-primary)] group-hover:text-accent-600 transition-colors line-clamp-2">
            {task.title}
          </h3>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="p-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] transition-opacity"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Description preview if present */}
      {task.description && (
        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 pl-5">
          {task.description}
        </p>
      )}

      {/* Reporter / Assignee row & Due Date */}
      <div className="flex items-center justify-between pt-1 pl-5 text-xs text-[var(--text-secondary)]">
        {/* Assignees */}
        <div className="flex items-center gap-1.5">
          {task.members && task.members.length > 0 ? (
            <div className="flex items-center gap-1.5">
              <img
                src={task.members[0].memberAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'}
                alt={task.members[0].memberName}
                className="w-5 h-5 rounded-full object-cover border border-[var(--border-color)]"
              />
              <span className="text-xs font-medium text-[var(--text-primary)]">
                {task.members[0].memberName}
              </span>
            </div>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">
              {task.reporterName || 'Admin'}
            </span>
          )}
        </div>

        {/* Due Date Badge matching Figma screenshot 2 (pink/red calendar badge) */}
        {task.dueDate && visibleFields.DueDate !== false && (
          <div className="flex items-center gap-1 text-[11px] font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-md border border-rose-100 dark:border-rose-900/50">
            <Calendar className="w-3 h-3" />
            <span>{task.dueDate}</span>
          </div>
        )}
      </div>

      {/* Labels / Tags Pills matching Figma screenshot 2 */}
      {task.labels && task.labels.length > 0 && visibleFields.Labels !== false && (
        <div className="flex flex-wrap gap-1.5 pl-5 pt-0.5">
          {task.labels.map((lbl) => (
            <span
              key={lbl.id || lbl.labelName}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border-color)]"
            >
              <Tag className="w-2.5 h-2.5" />
              {lbl.labelName}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
