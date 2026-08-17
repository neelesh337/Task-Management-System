'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { TaskBoardView } from '@/components/tasks/TaskBoardView';
import { TaskListView } from '@/components/tasks/TaskListView';
import { TaskDetailModal } from '@/components/tasks/TaskDetailModal';
import { SearchModal } from '@/components/common/SearchModal';
import { api, Task, Project } from '@/lib/api';

const MOCK_SEED_TASKS: Task[] = [
  {
    id: '1',
    title: 'Write API Documentation',
    description: 'Create clear and detailed API documentation to guide developers in using the inventory and sales metrics features effectively.',
    priority: 'High',
    status: 'To Do',
    dueDate: '29 Jul',
    reporterName: 'Designer',
    labels: [
      { id: 'l1', labelName: 'Research' },
      { id: 'l2', labelName: 'Design' },
      { id: 'l3', labelName: 'Development' },
      { id: 'l4', labelName: 'Testing' },
      { id: 'l5', labelName: 'Deployment' },
    ],
    members: [{ id: 'm1', memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
    subtasks: [
      { id: 'st1', title: 'Subtask 1', priority: 'High', dueDate: '12 Sep 2026', status: 'To Do', assignee: 'Dexter' },
      { id: 'st2', title: 'Subtask 2', priority: 'Low', dueDate: '15 Sep 2026', status: 'Doing', assignee: 'CN' },
      { id: 'st3', title: 'Subtask 3', priority: 'Medium', dueDate: '18 Sep 2026', status: 'Completed', assignee: 'Admin' },
    ],
    comments: [
      { id: 'c1', content: 'dsds', userName: 'Ankit Dutta', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ankit', createdAt: 'just now' },
    ],
  },
  {
    id: '2',
    title: 'Implement Search Function',
    description: 'Add search functionality to filter tasks by name, labels and priority',
    priority: 'Medium',
    status: 'To Do',
    dueDate: '29 Jul',
    reporterName: 'Admin',
    labels: [{ id: 'l6', labelName: 'Deployment' }],
    members: [{ id: 'm2', memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
  },
  {
    id: '3',
    title: 'Deploy to Production',
    description: 'Setup production environment and CI/CD pipelines',
    priority: 'High',
    status: 'To Do',
    dueDate: '29 Jul',
    reporterName: 'Admin',
    labels: [{ id: 'l7', labelName: 'Deployment' }],
    members: [{ id: 'm3', memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
  },
  {
    id: '4',
    title: 'Code Review Completed',
    description: 'Review backend REST API pull requests',
    priority: 'High',
    status: 'Doing',
    dueDate: '29 Jul',
    reporterName: 'Admin',
    labels: [{ id: 'l8', labelName: 'Deployment' }],
    members: [{ id: 'm4', memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
  },
  {
    id: '5',
    title: 'Design Mockups Finalized',
    description: 'Finalize Figma design tokens and component specs',
    priority: 'Medium',
    status: 'Doing',
    dueDate: '29 Jul',
    reporterName: 'Admin',
    labels: [{ id: 'l9', labelName: 'Deployment' }],
    members: [{ id: 'm5', memberName: 'Admin', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' }],
  },
  {
    id: '6',
    title: 'Feature Testing Passed',
    description: 'E2E automated testing suites passed',
    priority: 'High',
    status: 'Completed',
    dueDate: '30 Jul',
    reporterName: 'QA Team',
    labels: [{ id: 'l10', labelName: 'Testing' }, { id: 'l11', labelName: 'Passed' }],
    members: [{ id: 'm6', memberName: 'QA Team', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=QA' }],
  },
  {
    id: '7',
    title: 'UI Design Updated',
    description: 'Theme switcher and color mode popover updated',
    priority: 'Medium',
    status: 'Completed',
    dueDate: '31 Jul',
    reporterName: 'Designer',
    labels: [{ id: 'l12', labelName: 'Design' }, { id: 'l13', labelName: 'Updated' }],
    members: [{ id: 'm7', memberName: 'Designer', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter' }],
  },
  {
    id: '8',
    title: 'Security Audit Scheduled',
    description: 'Schedule third party penetration test and audit',
    priority: 'Urgent',
    status: 'Completed',
    dueDate: '01 Aug',
    reporterName: 'Security',
    labels: [{ id: 'l14', labelName: 'Audit' }, { id: 'l15', labelName: 'Scheduled' }],
    members: [{ id: 'm8', memberName: 'Security', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Security' }],
  },
  {
    id: '9',
    title: 'UI Review & Feedback',
    description: 'Gather feedback on user interaction design',
    priority: 'Low',
    status: 'On Hold',
    dueDate: '05 Aug',
    reporterName: 'Designer',
    labels: [{ id: 'l16', labelName: 'Review' }],
    members: [{ id: 'm9', memberName: 'Design Team', memberAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Design' }],
  },
];

export default function TasksPage() {
  const [mounted, setMounted] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(MOCK_SEED_TASKS);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeView, setActiveView] = useState<'board' | 'list'>('board');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [visibleFields, setVisibleFields] = useState<Record<string, boolean>>({
    Priority: true,
    Members: true,
    DueDate: true,
    Labels: true,
    Status: true,
    Reporter: false,
  });

  useEffect(() => {
    setMounted(true);
    const loadData = async () => {
      try {
        const fetchedTasks = await api.getTasks();
        if (fetchedTasks && fetchedTasks.length > 0) {
          setTasks(fetchedTasks);
        }
        const fetchedProjects = await api.getProjects();
        if (fetchedProjects) {
          setProjects(fetchedProjects);
        }
      } catch {
        // Use fallback seed data if backend is offline
      }
    };
    loadData();
  }, []);

  if (!mounted) {
    return <div className="h-screen bg-[var(--bg-main)] flex items-center justify-center" />;
  }

  const handleToggleField = (fieldKey: string) => {
    setVisibleFields((prev) => ({ ...prev, [fieldKey]: !prev[fieldKey] }));
  };

  const handleUpdateStatus = async (taskId: string, newStatus: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    try {
      await api.updateTask(taskId, { status: newStatus });
    } catch {
      // Local state fallback
    }
  };

  const handleAddNewTask = async (status: string) => {
    const title = prompt('Enter new task title:');
    if (!title) return;

    const newTaskData: Partial<Task> = {
      title,
      status,
      priority: 'Medium',
      dueDate: '29 Jul',
      reporterName: 'Designer',
    };

    try {
      const created = await api.createTask(newTaskData);
      setTasks((prev) => [...prev, created]);
    } catch {
      const localNewTask: Task = {
        id: String(Date.now()),
        title,
        status,
        priority: 'Medium',
        dueDate: '29 Jul',
        reporterName: 'Designer',
        subtasks: [],
        comments: [],
      };
      setTasks((prev) => [...prev, localNewTask]);
    }
  };

  const handleUpdateTask = async (updated: Partial<Task>) => {
    if (!updated.id) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === updated.id ? { ...t, ...updated } : t))
    );
    if (selectedTask && selectedTask.id === updated.id) {
      setSelectedTask((prev) => (prev ? { ...prev, ...updated } : null));
    }
    try {
      await api.updateTask(updated.id, updated);
    } catch {
      // Local fallback
    }
  };

  const handleAddSubtask = async (taskId: string, title: string) => {
    try {
      const created = await api.createSubtask(taskId, { title, priority: 'Medium' });
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, subtasks: [...(t.subtasks || []), created] } : t
        )
      );
      if (selectedTask?.id === taskId) {
        setSelectedTask((prev) =>
          prev ? { ...prev, subtasks: [...(prev.subtasks || []), created] } : null
        );
      }
    } catch {
      const newSub: any = {
        id: String(Date.now()),
        title,
        priority: 'Medium',
        dueDate: '12 Sep 2026',
        status: 'To Do',
      };
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, subtasks: [...(t.subtasks || []), newSub] } : t
        )
      );
      if (selectedTask?.id === taskId) {
        setSelectedTask((prev) =>
          prev ? { ...prev, subtasks: [...(prev.subtasks || []), newSub] } : null
        );
      }
    }
  };

  const handleAddComment = async (taskId: string, content: string) => {
    try {
      const newComment = await api.addComment(taskId, content);
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, comments: [newComment, ...(t.comments || [])] } : t
        )
      );
      if (selectedTask?.id === taskId) {
        setSelectedTask((prev) =>
          prev ? { ...prev, comments: [newComment, ...(prev.comments || [])] } : null
        );
      }
    } catch {
      const mockComment: any = {
        id: String(Date.now()),
        content,
        userName: 'Dexter',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter',
        createdAt: 'just now',
      };
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, comments: [mockComment, ...(t.comments || [])] } : t
        )
      );
      if (selectedTask?.id === taskId) {
        setSelectedTask((prev) =>
          prev ? { ...prev, comments: [mockComment, ...(prev.comments || [])] } : null
        );
      }
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-main)]">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Header
          title="Tasks"
          onOpenSearch={() => setIsSearchOpen(true)}
          onAddTask={() => handleAddNewTask('To Do')}
          activeView={activeView}
          onToggleView={(view) => setActiveView(view)}
          visibleFields={visibleFields}
          onToggleField={handleToggleField}
        />

        <div className="flex-1 overflow-y-auto">
          {activeView === 'board' ? (
            <TaskBoardView
              tasks={tasks}
              onSelectTask={(task) => setSelectedTask(task)}
              onUpdateStatus={handleUpdateStatus}
              onAddNewTask={handleAddNewTask}
              visibleFields={visibleFields}
            />
          ) : (
            <TaskListView
              tasks={tasks}
              onSelectTask={(task) => setSelectedTask(task)}
              onAddNewTask={handleAddNewTask}
              visibleFields={visibleFields}
            />
          )}
        </div>
      </main>

      {/* Task Detail Modal Drawer */}
      <TaskDetailModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdateTask={handleUpdateTask}
        onAddSubtask={handleAddSubtask}
        onAddComment={handleAddComment}
      />

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        tasks={tasks}
        projects={projects}
        onSelectTask={(task) => setSelectedTask(task)}
      />
    </div>
  );
}
