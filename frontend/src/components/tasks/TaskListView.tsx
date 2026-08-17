'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, MoreHorizontal } from 'lucide-react';
import { Task } from '@/lib/api';
import { PriorityBadge } from '../common/PriorityBadge';

interface TaskListViewProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  onAddNewTask: (status: string) => void;
  visibleFields?: Record<string, boolean>;
}

const GROUPS = ['To Do', 'Doing', 'Completed', 'On Hold'];

export const TaskListView: React.FC<TaskListViewProps> = ({
  tasks,
  onSelectTask,
  onAddNewTask,
  visibleFields = { Priority: true, Members: true, DueDate: true },
}) => {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (group: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter((t) => t.status?.toLowerCase() === status.toLowerCase());
  };

  return (
    <div className="p-4 space-y-6 max-w-7xl mx-auto">
      {GROUPS.map((groupName) => {
        const groupTasks = getTasksByStatus(groupName);
        const isCollapsed = !!collapsedGroups[groupName];

        return (
          <div
            key={groupName}
            className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-sm"
          >
            {/* Collapsible Group Header matching Figma screenshot 4 */}
            <div
              onClick={() => toggleGroup(groupName)}
              className="flex items-center justify-between px-4 py-3 bg-[var(--bg-sidebar)] border-b border-[var(--border-color)] cursor-pointer select-none"
            >
              <div className="flex items-center gap-2">
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-secondary)]" />
                )}
                <h2 className="font-semibold text-sm text-[var(--text-primary)]">
                  {groupName}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                  {groupTasks.length}
                </span>
              </div>
            </div>

            {/* Table Content */}
            {!isCollapsed && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--bg-hover)]/50 text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                      <th className="py-2.5 px-4 font-medium">Task</th>
                      {visibleFields.Priority !== false && <th className="py-2.5 px-4 font-medium w-36">Priority</th>}
                      {visibleFields.Members !== false && <th className="py-2.5 px-4 font-medium w-36">Members</th>}
                      {visibleFields.DueDate !== false && <th className="py-2.5 px-4 font-medium w-40">Due Date</th>}
                      <th className="py-2.5 px-4 font-medium w-20 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {groupTasks.map((task) => (
                      <tr
                        key={task.id}
                        onClick={() => onSelectTask(task)}
                        className="hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group"
                      >
                        {/* Task Title */}
                        <td className="py-3 px-4 font-medium text-[var(--text-primary)] group-hover:text-accent-600">
                          {task.title}
                        </td>

                        {/* Priority */}
                        {visibleFields.Priority !== false && (
                          <td className="py-3 px-4">
                            <PriorityBadge priority={task.priority} />
                          </td>
                        )}

                        {/* Members */}
                        {visibleFields.Members !== false && (
                          <td className="py-3 px-4">
                            {task.members && task.members.length > 0 ? (
                              <div className="flex items-center gap-1.5">
                                <img
                                  src={task.members[0].memberAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'}
                                  alt={task.members[0].memberName}
                                  className="w-6 h-6 rounded-full object-cover border border-[var(--border-color)]"
                                />
                              </div>
                            ) : (
                              <span className="text-xs text-[var(--text-secondary)] font-medium">
                                CN
                              </span>
                            )}
                          </td>
                        )}

                        {/* Due Date */}
                        {visibleFields.DueDate !== false && (
                          <td className="py-3 px-4 text-xs text-[var(--text-secondary)]">
                            {task.dueDate || '12 Sep 2026'}
                          </td>
                        )}

                        {/* Actions */}
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] transition-opacity"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {/* Add Task Row */}
                    <tr>
                      <td colSpan={5} className="py-2.5 px-4">
                        <button
                          onClick={() => onAddNewTask(groupName)}
                          className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Task
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
