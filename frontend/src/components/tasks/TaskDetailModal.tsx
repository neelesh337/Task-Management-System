'use client';

import React, { useState } from 'react';
import {
  X,
  Calendar as CalendarIcon,
  Tag,
  Plus,
  Paperclip,
  Send,
  MoreHorizontal,
  ChevronDown,
  Lock,
  Eye,
  Share2,
  Columns,
  Check,
  ChevronLeft,
  ChevronRight,
  Smile,
  UserPlus,
} from 'lucide-react';
import { Task, Subtask, Comment } from '@/lib/api';
import { PriorityBadge } from '../common/PriorityBadge';

interface TaskDetailModalProps {
  task: Task | null;
  onClose: () => void;
  onUpdateTask: (updatedTask: Partial<Task>) => void;
  onAddSubtask: (taskId: string, title: string) => void;
  onAddComment: (taskId: string, content: string) => void;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  task,
  onClose,
  onUpdateTask,
  onAddSubtask,
  onAddComment,
}) => {
  if (!task) return null;

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [status, setStatus] = useState(task.status);
  const [priority, setPriority] = useState(task.priority);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [showAddSubtaskInput, setShowAddSubtaskInput] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [replyText, setReplyText] = useState('');

  // Dropdowns state
  const [isPriorityOpen, setIsPriorityOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const priorityOptions = ['No Priority', 'Urgent', 'High', 'Medium', 'Low'];
  const statusOptions = ['Backlog', 'To Do', 'Doing', 'Completed', 'On Hold'];

  const handleTitleBlur = () => {
    if (title !== task.title) {
      onUpdateTask({ id: task.id, title });
    }
  };

  const handleDescriptionBlur = () => {
    if (description !== task.description) {
      onUpdateTask({ id: task.id, description });
    }
  };

  const handlePrioritySelect = (p: string) => {
    setPriority(p);
    setIsPriorityOpen(false);
    onUpdateTask({ id: task.id, priority: p });
  };

  const handleStatusSelect = (s: string) => {
    setStatus(s);
    setIsStatusOpen(false);
    onUpdateTask({ id: task.id, status: s });
  };

  const handleSubtaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    onAddSubtask(task.id, newSubtaskTitle.trim());
    setNewSubtaskTitle('');
    setShowAddSubtaskInput(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(task.id, commentText.trim());
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-surface)]">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>Tasks</span>
            <span>/</span>
            <span className="font-semibold text-[var(--text-primary)]">{task.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
              <Lock className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] text-xs">
              <Eye className="w-4 h-4" />
              <span>1</span>
            </button>
            <button className="p-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
              <MoreHorizontal className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
              <Columns className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Left Section (70%) + Right Sidebar (30%) */}
        <div className="flex-1 overflow-y-auto flex flex-col md:flex-row">
          {/* Left Main Pane */}
          <div className="flex-1 p-6 space-y-6 border-r border-[var(--border-color)]">
            {/* Title */}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleTitleBlur}
              className="w-full text-2xl font-bold text-[var(--text-primary)] bg-transparent border-none focus:outline-none focus:ring-0"
              placeholder="Task Title"
            />

            {/* Description */}
            <div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleDescriptionBlur}
                rows={2}
                className="w-full text-sm text-[var(--text-secondary)] bg-transparent border-none resize-none focus:outline-none focus:ring-0"
                placeholder="Create clear and detailed API documentation to guide developers in using the inventory and sales metrics features effectively."
              />
            </div>

            {/* Properties row */}
            <div className="flex items-center gap-6 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <span className="font-medium text-[var(--text-muted)]">Properties</span>
                <span className="px-2 py-0.5 rounded-md bg-[var(--bg-hover)] font-medium text-[var(--text-primary)]">
                  A Designer
                </span>
              </div>

              {task.dueDate && (
                <div className="flex items-center gap-1.5 text-rose-600 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 rounded-md font-medium border border-rose-100 dark:border-rose-900/50">
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>31 Jul</span>
                </div>
              )}
            </div>

            {/* Labels row */}
            <div className="flex items-center gap-3 text-xs">
              <span className="font-medium text-[var(--text-muted)]">Labels</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {['Research', 'Design', 'Development', 'Testing', 'Deployment'].map((lbl) => (
                  <span
                    key={lbl}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-hover)] text-[var(--text-secondary)] border border-[var(--border-color)] font-medium"
                  >
                    <Tag className="w-3 h-3 text-[var(--text-muted)]" />
                    {lbl}
                  </span>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="flex items-center gap-3 text-xs">
              <span className="font-medium text-[var(--text-muted)]">Resources</span>
              <button className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                <Paperclip className="w-3.5 h-3.5" />
                <span>Add document or link...</span>
              </button>
            </div>

            {/* Subtasks Section matching Figma screenshot 6 & 8 */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm text-[var(--text-primary)] flex items-center gap-2">
                  <ChevronDown className="w-4 h-4" />
                  Subtasks
                </h3>
              </div>

              {/* Subtasks Table */}
              <div className="border border-[var(--border-color)] rounded-xl overflow-hidden bg-[var(--bg-card)]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--bg-hover)]/60 text-[var(--text-secondary)] font-medium">
                      <th className="py-2.5 px-3">Task</th>
                      <th className="py-2.5 px-3">Priority</th>
                      <th className="py-2.5 px-3">Members</th>
                      <th className="py-2.5 px-3">Due Date</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {(task.subtasks && task.subtasks.length > 0
                      ? task.subtasks
                      : [
                          { id: 'st1', title: 'Subtask 1', priority: 'High', dueDate: '12 Sep 2026', status: 'To Do', assignee: 'Dexter' },
                          { id: 'st2', title: 'Subtask 2', priority: 'Low', dueDate: '15 Sep 2026', status: 'Doing', assignee: 'CN' },
                          { id: 'st3', title: 'Subtask 3', priority: 'Medium', dueDate: '18 Sep 2026', status: 'Completed', assignee: 'Admin' },
                        ]
                    ).map((st) => (
                      <tr key={st.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                        <td className="py-2.5 px-3 font-medium text-[var(--text-primary)]">
                          {st.title}
                        </td>
                        <td className="py-2.5 px-3">
                          <PriorityBadge priority={st.priority} size="sm" />
                        </td>
                        <td className="py-2.5 px-3">
                          <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter"
                            alt="member"
                            className="w-5 h-5 rounded-full object-cover"
                          />
                        </td>
                        <td className="py-2.5 px-3 text-[var(--text-secondary)]">{st.dueDate || '12 Sep 2026'}</td>
                        <td className="py-2.5 px-3 text-right">
                          <button className="p-1 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)]">
                            <MoreHorizontal className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Add Subtask Button / Input */}
                <div className="p-2 border-t border-[var(--border-color)]">
                  {showAddSubtaskInput ? (
                    <form onSubmit={handleSubtaskSubmit} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newSubtaskTitle}
                        onChange={(e) => setNewSubtaskTitle(e.target.value)}
                        placeholder="Enter subtask title..."
                        className="flex-1 px-3 py-1.5 border border-[var(--border-color)] rounded-lg text-xs bg-[var(--bg-card)] text-[var(--text-primary)] focus:outline-none focus:border-accent-500"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black rounded-lg text-xs font-medium"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddSubtaskInput(false)}
                        className="p-1.5 hover:bg-[var(--bg-hover)] rounded-lg text-[var(--text-secondary)]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    <button
                      onClick={() => setShowAddSubtaskInput(true)}
                      className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-2 py-1 rounded-md transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Subtasks
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Comments & Activity Section */}
            <div className="space-y-4 pt-4 border-t border-[var(--border-color)]">
              <h3 className="font-semibold text-sm text-[var(--text-primary)]">Subtasks & Comments</h3>

              {/* List of Comments matching Figma screenshot 6 */}
              <div className="space-y-3">
                {(task.comments && task.comments.length > 0
                  ? task.comments
                  : [
                      {
                        id: 'c1',
                        content: 'dsds',
                        userName: 'Ankit Dutta',
                        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ankit',
                        createdAt: 'just now',
                      },
                    ]
                ).map((c) => (
                  <div key={c.id} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={c.userAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter'}
                          alt={c.userName}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="font-semibold text-xs text-[var(--text-primary)]">{c.userName}</span>
                        <span className="text-[11px] text-[var(--text-muted)]">{c.createdAt}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1 rounded hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
                          <Smile className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 rounded hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]">
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] pl-8">{c.content}</p>

                    {/* Reply sub-input */}
                    <div className="pl-8 pt-1 flex items-center gap-2">
                      <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter"
                        alt="Dexter"
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Leave a reply..."
                        className="flex-1 bg-transparent text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
                      />
                      <Paperclip className="w-3.5 h-3.5 text-[var(--text-muted)] cursor-pointer" />
                      <Send className="w-3.5 h-3.5 text-[var(--text-muted)] cursor-pointer" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Main Comment Input Box matching Figma screenshot 6 */}
              <form onSubmit={handleCommentSubmit} className="border border-[var(--border-color)] rounded-xl p-3 bg-[var(--bg-card)] space-y-2">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment..."
                  rows={2}
                  className="w-full text-xs bg-transparent text-[var(--text-primary)] placeholder-[var(--text-muted)] resize-none focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2 border-t border-[var(--border-subtle)] pt-2">
                  <button type="button" className="p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] rounded-lg">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <button
                    type="submit"
                    className="p-1.5 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Sidebar Details Panel matching Figma screenshots 6 & 8 */}
          <div className="w-full md:w-80 p-6 space-y-6 bg-[var(--bg-sidebar)]">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <h3 className="font-semibold text-sm text-[var(--text-primary)] flex items-center gap-1.5">
                <ChevronDown className="w-4 h-4" /> Details
              </h3>
              <div className="flex items-center gap-1">
                <button className="p-1 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)]">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Field Dropdowns */}
            <div className="space-y-4 text-xs">
              {/* Status */}
              <div className="flex items-center justify-between relative">
                <span className="text-[var(--text-secondary)] font-medium">Status</span>
                <button
                  onClick={() => setIsStatusOpen(!isStatusOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-card)] border border-[var(--border-color)] font-semibold text-[var(--text-primary)]"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                  {status}
                </button>

                {isStatusOpen && (
                  <div className="absolute right-0 top-8 w-44 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl p-1 z-50">
                    {statusOptions.map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusSelect(st)}
                        className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-xs text-[var(--text-primary)] flex items-center justify-between"
                      >
                        <span>{st}</span>
                        {status === st && <Check className="w-3.5 h-3.5 text-accent-500" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Priority */}
              <div className="flex items-center justify-between relative">
                <span className="text-[var(--text-secondary)] font-medium">Priority</span>
                <button
                  onClick={() => setIsPriorityOpen(!isPriorityOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-card)] border border-[var(--border-color)]"
                >
                  <PriorityBadge priority={priority} />
                  <ChevronDown className="w-3 h-3 text-[var(--text-secondary)]" />
                </button>

                {isPriorityOpen && (
                  <div className="absolute right-0 top-8 w-48 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl p-1 z-50">
                    <p className="px-3 py-1 text-[10px] font-semibold text-[var(--text-muted)] uppercase">Priority</p>
                    {priorityOptions.map((p) => (
                      <button
                        key={p}
                        onClick={() => handlePrioritySelect(p)}
                        className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-xs flex items-center justify-between"
                      >
                        <PriorityBadge priority={p} />
                        {priority === p && <Check className="w-3.5 h-3.5 text-accent-500" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Members */}
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)] font-medium">Members</span>
                <button className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Add members</span>
                </button>
              </div>

              {/* Dates with Calendar Modal Trigger matching Figma screenshot 8 */}
              <div className="flex items-center justify-between relative">
                <span className="text-[var(--text-secondary)] font-medium">Dates</span>
                <button
                  onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                >
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>Jan 10</span>
                  <span>→</span>
                  <span>End</span>
                </button>

                {/* Date Picker Modal matching Figma screenshot 8 */}
                {isDatePickerOpen && (
                  <div className="absolute right-0 top-8 w-64 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl p-3 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="flex items-center justify-between mb-3 text-sm font-semibold text-[var(--text-primary)]">
                      <button className="p-1 hover:bg-[var(--bg-hover)] rounded">
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span>January 2026</span>
                      <button className="p-1 hover:bg-[var(--bg-hover)] rounded">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center text-xs">
                      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                        <span key={day} className="text-[var(--text-muted)] font-medium py-1">
                          {day}
                        </span>
                      ))}
                      {[30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1, 2, 3].map(
                        (num, idx) => (
                          <button
                            key={idx}
                            onClick={() => setIsDatePickerOpen(false)}
                            className={`py-1 rounded-md font-medium text-xs hover:bg-[var(--bg-hover)] ${
                              num === 10
                                ? 'bg-black dark:bg-white text-white dark:text-black font-bold'
                                : 'text-[var(--text-primary)]'
                            }`}
                          >
                            {num}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Labels */}
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)] font-medium">Labels</span>
                <span className="text-[var(--text-muted)]">5 selected</span>
              </div>

              {/* Reporter */}
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)] font-medium">Reporter</span>
                <span className="text-[var(--text-primary)] font-medium">Designer</span>
              </div>
            </div>

            {/* Updates Timeline Section matching Figma screenshot 6 */}
            <div className="pt-4 border-t border-[var(--border-color)] space-y-3">
              <h4 className="font-semibold text-xs text-[var(--text-primary)] flex items-center gap-1">
                <ChevronDown className="w-3.5 h-3.5" /> Updates
              </h4>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-[10px]">
                    You
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">You</p>
                    <p className="text-[var(--text-secondary)]">
                      changed priority from No priority to Urgent
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter"
                    alt="Dexter"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">You</p>
                    <p className="text-[var(--text-secondary)]">posted an update · Aug 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
