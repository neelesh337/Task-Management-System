'use client';

import React, { useState } from 'react';
import { Plus, MoreHorizontal, GripVertical } from 'lucide-react';
import { Task } from '@/lib/api';
import { TaskCard } from './TaskCard';

interface TaskBoardViewProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  onUpdateStatus: (taskId: string, newStatus: string) => void;
  onAddNewTask: (status: string) => void;
  visibleFields?: Record<string, boolean>;
}

const COLUMNS = ['To Do', 'Doing', 'Completed', 'On Hold'];

export const TaskBoardView: React.FC<TaskBoardViewProps> = ({
  tasks,
  onSelectTask,
  onUpdateStatus,
  onAddNewTask,
  visibleFields,
}) => {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);

  const getTasksByStatus = (status: string) => {
    return tasks.filter((t) => t.status?.toLowerCase() === status.toLowerCase());
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
    setDraggedTaskId(taskId);
  };

  const handleDragOver = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverCol(status);
  };

  const handleDragLeave = () => {
    setDragOverCol(null);
  };

  const handleDrop = (e: React.DragEvent, status: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      onUpdateStatus(taskId, status);
    }
    setDraggedTaskId(null);
    setDragOverCol(null);
  };

  return (
    <div className="flex gap-4 overflow-x-auto p-4 min-h-[calc(100vh-4rem)] items-start">
      {COLUMNS.map((colStatus) => {
        const colTasks = getTasksByStatus(colStatus);
        const isTargetCol = dragOverCol === colStatus;

        return (
          <div
            key={colStatus}
            onDragOver={(e) => handleDragOver(e, colStatus)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, colStatus)}
            className={`w-80 flex-shrink-0 bg-[var(--bg-sidebar)] border rounded-2xl p-3 flex flex-col max-h-[calc(100vh-6rem)] transition-all ${
              isTargetCol
                ? 'border-accent-500 bg-accent-50/30 dark:bg-accent-950/20 ring-2 ring-accent-500/20'
                : 'border-[var(--border-color)]'
            }`}
          >
            {/* Column Header matching Figma screenshot 2 & 3 */}
            <div className="flex items-center justify-between pb-3 px-1 border-b border-[var(--border-color)] mb-3">
              <div className="flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-[var(--text-muted)] cursor-grab" />
                <h2 className="font-semibold text-sm text-[var(--text-primary)]">
                  {colStatus}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                  {colTasks.length}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => onAddNewTask(colStatus)}
                  className="p-1 rounded-md hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] transition-colors"
                  title="Add task"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button className="p-1 rounded-md hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Task List container */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-0.5 min-h-[140px]">
              {colTasks.map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className={`transition-opacity ${
                    draggedTaskId === task.id ? 'opacity-40 cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  <TaskCard
                    task={task}
                    onSelect={onSelectTask}
                    visibleFields={visibleFields}
                  />
                </div>
              ))}
            </div>

            {/* Bottom "+ Add Task" button matching Figma screenshot 2 */}
            <button
              onClick={() => onAddNewTask(colStatus)}
              className="mt-3 w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl border border-dashed border-[var(--border-color)] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Task
            </button>
          </div>
        );
      })}
    </div>
  );
};
